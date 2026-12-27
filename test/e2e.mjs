// Drives the extension in real Chrome with a fake speech engine.
// The fake matters: Chrome's own engine listens to the real microphone even when
// --use-fake-device-for-media-stream is set, so never run these tests without it.
import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import puppeteer from 'puppeteer-core';

const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SHOTS = process.env.SHOTS; // Folder for screenshots, if wanted.

const FAKE_ENGINE = `
globalThis.webkitSpeechRecognition = class {
  constructor() { globalThis.engine = this; this.starts = 0; this.results = []; }
  start() { this.starts++; this.results = []; this.running = true; setTimeout(() => this.onstart()); }
  stop() { setTimeout(() => this.finish()); }
  abort() { this.running = false; }
  finish(error) { if (error) this.onerror({ error }); this.running = false; this.onend(); }
  hear(transcript, isFinal = true) {
    const result = Object.assign([{ transcript }], { isFinal });
    if (this.results.at(-1)?.isFinal === false) this.results.pop();
    this.results.push(result);
    this.onresult({ results: this.results, resultIndex: this.results.length - 1 });
  }
};`;

const PAGE = `<!doctype html><meta charset="utf-8"><title>Test</title>
<body style="font:16px sans-serif;padding:110px 40px">
<textarea id="area" rows="3" cols="60">Hi</textarea>
<div id="rich" contenteditable style="border:1px solid;margin:12px 0;padding:8px">Note:</div>
<div id="own" contenteditable style="border:1px solid;margin:12px 0;padding:8px"></div>
<input id="secret" type="password">
<textarea id="search" role="combobox"></textarea>
<iframe id="widget" style="display:block;margin:12px 0;width:360px;height:150px"></iframe>
<dialog id="dialog"><input id="inside" size="30"></dialog>
<script>
  // Behaves like Slate: cancels the browser's edit and writes the text itself.
  own.addEventListener('beforeinput', (e) => { 
    e.preventDefault();
    const text = own.dataset.text ?? '';
    own.dataset.text = e.inputType === 'deleteContentBackward' ? text.slice(0, -1) : text + e.data;
    own.textContent = own.dataset.text;
    getSelection().selectAllChildren(own);
    getSelection().collapseToEnd();
  });
  // A chat widget from another site.
  if (location.hostname === 'localhost') widget.src = location.href.replace('localhost', '127.0.0.1');
  area.addEventListener('input', () => { area.dataset.inputs = +(area.dataset.inputs ?? 0) + 1; });
</script>`;

const dir = await mkdtemp(join(tmpdir(), 'kotha-test-'));
await cp(new URL('../extension', import.meta.url), dir, { recursive: true });
await writeFile(join(dir, 'fake.js'), FAKE_ENGINE);
const patch = async (file, from, to) => {
  const source = await readFile(join(dir, file), 'utf8');
  assert.ok(source.includes(from), `${file} no longer contains ${from}`);
  await writeFile(join(dir, file), source.replace(from, to));
};
await patch('offscreen.html', '<script src="offscreen.js">', '<script src="fake.js"></script><script src="offscreen.js">');
await patch('content.js', "mode: 'closed'", "mode: 'open'");

const server = http.createServer((_request, response) => {
  response.writeHead(200, { 'content-type': 'text/html', 'content-security-policy': "style-src 'unsafe-inline'" });
  response.end(PAGE);
}).listen(0);
const url = `http://localhost:${server.address().port}/`;
const browser = await puppeteer.launch({
  executablePath: CHROME, pipe: true, enableExtensions: [dir], defaultViewport: { width: 960, height: 600 },
});

try {
  const worker = await (await browser.waitForTarget((t) => t.type() === 'service_worker')).worker();
  await worker.evaluate(() => chrome.storage.local.set({ lang: 'en-US' }));
  const [extension] = [...(await browser.extensions()).values()];
  const page = await browser.newPage();
  await page.goto(url);

  const bar = (p = page) => p.evaluate(() => {
    const root = document.querySelector('kotha-dictation')?.shadowRoot;
    return root && {
      text: root.querySelector('.text').textContent,
      buttons: [...root.querySelectorAll('button:not([hidden])')].map((b) => b.textContent),
    };
  });
  const until = async (check, what) => {
    for (let i = 0; i < 60; i++) {
      if (await check()) return;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    assert.fail(`Timed out: ${what}. Bar: ${JSON.stringify(await bar())}`);
  };
  const barSays = (text, p) => until(async () => (await bar(p))?.text.startsWith(text), `bar says "${text}"`);
  const barGone = (p) => until(async () => !(await bar(p)), 'bar closes');
  const press = (label) => page.evaluate((l) => {
    [...document.querySelector('kotha-dictation').shadowRoot.querySelectorAll('button')].find((b) => b.textContent === l).click();
  }, label);
  let engine;
  const begin = async (p = page) => {
    await extension.triggerAction(p);
    await barSays('Listening', p);
    const target = await browser.waitForTarget((t) => t.url().endsWith('/offscreen.html'));
    engine ??= await target.asPage();
  };
  const hear = (text, final) => engine.evaluate((t, f) => globalThis.engine.hear(t, f), text, final);
  const area = () => page.$eval('#area', (el) => el.value);
  const shot = async (p, name) => { if (SHOTS) await p.screenshot({ path: join(SHOTS, `${name}.png`) }); };

  // Types into a text box, with spaces between phrases, and fires input events.
  await page.focus('#area');
  await page.keyboard.press('End');
  await begin();
  await hear('there', false);
  await barSays('there');
  assert.equal(await area(), 'Hi', 'unfinished words are only previewed');
  await hear('there friend');
  await hear(' how are you');
  await until(async () => await area() === 'Hi there friend. How are you?', 'text box filled');
  assert.equal(await page.$eval('#area', (el) => el.dataset.inputs), '2');

  // Carrying on after a pause corrects the mark added before it.
  await hear('see you soon');
  await hear('but not today');
  await until(async () => (await area()).endsWith('? See you soon, but not today.'), 'full stop became a comma');

  // Search boxes get bare words.
  await page.focus('#search');
  await hear('weather today');
  await until(async () => await page.$eval('#search', (el) => el.value) === 'weather today', 'search filled');

  // Follows the focus to other kinds of editor.
  await page.focus('#rich');
  await page.evaluate(() => getSelection().selectAllChildren(document.querySelector('#rich')));
  await page.evaluate(() => getSelection().collapseToEnd());
  await hear('see you tomorrow');
  await until(async () => await page.$eval('#rich', (el) => el.textContent.replace(/\u00a0/g, ' ')) === 'Note: see you tomorrow.', 'rich editor filled');
  await shot(page, 'typing');
  await hear('or later');
  await until(async () => (await page.$eval('#rich', (el) => el.textContent.replace(/\u00a0/g, ' '))).endsWith('tomorrow, or later.'), 'rich editor corrected');
  await page.focus('#own');
  await hear('own editor');
  await hear('question mark');
  await until(async () => await page.$eval('#own', (el) => el.dataset.text) === 'Own editor?', 'self-managed editor filled and corrected');
  assert.deepEqual((await bar()).buttons, ['Stop'], 'nothing was reported as unsaved');

  // Never writes near a password, and keeps the words for copying.
  await page.focus('#secret');
  await hear('private words');
  await until(async () => (await bar()).buttons.includes('Copy'), 'copy offered');
  assert.equal(await page.$eval('#secret', (el) => el.value), '');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'secret');
  await shot(page, 'copy');

  // Silence ends the browser's session; dictation carries on.
  await engine.evaluate(() => globalThis.engine.finish('no-speech'));
  await until(() => engine.evaluate(() => globalThis.engine.starts === 2), 'recognition resumes');

  // Changing language restarts in that language and is remembered.
  await page.evaluate(() => {
    const select = document.querySelector('kotha-dictation').shadowRoot.querySelector('select');
    select.value = 'bn-BD';
    select.dispatchEvent(new Event('change'));
  });
  await until(() => engine.evaluate(() => globalThis.engine.starts === 3 && globalThis.engine.lang === 'bn-BD'), 'language changes');
  assert.equal((await worker.evaluate(() => chrome.storage.local.get('lang'))).lang, 'bn-BD');

  // Banglish listens for Bangla and types it in English letters.
  await page.evaluate(() => {
    const select = document.querySelector('kotha-dictation').shadowRoot.querySelector('select');
    select.value = 'bn-Latn';
    select.dispatchEvent(new Event('change'));
  });
  await until(() => engine.evaluate(() => globalThis.engine.starts === 4 && globalThis.engine.lang === 'bn-BD'), 'Banglish listens for Bangla');
  await page.$eval('#area', (el) => { el.value = ''; el.focus(); });
  await hear('তুমি কখন আসবে');
  await until(async () => await area() === 'Tumi kokhon asbe?', 'Banglish typed');

  // Bangla with the English words in English.
  await page.evaluate(() => {
    const select = document.querySelector('kotha-dictation').shadowRoot.querySelector('select');
    select.value = 'bn-Mix';
    select.dispatchEvent(new Event('change'));
  });
  await until(() => engine.evaluate(() => globalThis.engine.starts === 5 && globalThis.engine.lang === 'bn-BD'), 'mixed listens for Bangla');
  await page.$eval('#area', (el) => { el.value = ''; el.focus(); });
  await hear('কাল অফিসে মিটিং আছে');
  await until(async () => await area() === 'কাল office-এ meeting আছে।', 'mixed typed');
  await page.focus('#secret');

  // Esc stops the microphone. Unsaved words stay until closed.
  await page.keyboard.press('Escape');
  await until(async () => (await bar())?.buttons.includes('Close'), 'close offered');
  assert.equal(await engine.evaluate(() => globalThis.engine.running), false);
  await press('Close');
  await barGone();

  // The icon toggles.
  await page.focus('#area');
  await begin();
  await extension.triggerAction(page);
  await barGone();

  // The mic appears on the text box in use, but not on a password, and starts dictation.
  const hasMic = (frame = page) => frame.evaluate(() => !!document.querySelector('kotha-mic'));
  const clickMic = (frame = page) => frame.evaluate(() => document.querySelector('kotha-mic').shadowRoot.querySelector('button').click());
  await page.focus('#secret');
  assert.equal(await hasMic(), false);
  await page.focus('#rich');
  assert.equal(await hasMic(), true);
  await shot(page, 'mic');
  await clickMic();
  await barSays('Listening');
  assert.equal(await hasMic(), false, 'mic makes way for the bar');

  // An embedded chat from another site works too, and takes over from the page around it.
  await worker.evaluate(() => chrome.storage.local.set({ lang: 'en-US' }));
  const widget = page.frames().find((frame) => frame.url().includes('127.0.0.1'));
  await widget.focus('#area');
  await clickMic(widget);
  await barSays('Listening', widget);
  await barGone();
  await hear('from the widget');
  await until(async () => (await widget.$eval('#area', (el) => el.value)).includes('From the widget.'), 'widget filled');
  await shot(page, 'widget');
  await extension.triggerAction(page);
  await barGone(widget);
  await extension.triggerAction(page);
  await barSays('Listening', widget);
  await extension.triggerAction(page);
  await barGone(widget);

  // Inside a modal dialog, a real mouse click reaches the mic.
  await page.evaluate(() => { document.querySelector('#dialog').showModal(); document.querySelector('#inside').focus(); });
  const spot = await page.evaluate(() => {
    const { x, y, width, height } = document.querySelector('kotha-mic').shadowRoot.querySelector('button').getBoundingClientRect();
    return [x + width / 2, y + height / 2];
  });
  await page.mouse.click(...spot);
  await barSays('Listening');
  await hear('in the dialog');
  await until(async () => await page.$eval('#inside', (el) => el.value) === 'in the dialog', 'dialog field filled');
  await page.keyboard.press('Escape');
  await barGone();
  await page.evaluate(() => document.querySelector('#dialog').close());
  await page.focus('#area');

  // Starting in a second tab ends the first.
  await begin();
  const second = await browser.newPage();
  await second.goto(url);
  await begin(second);
  await barGone();
  await second.close();
  await until(() => engine.evaluate(() => globalThis.engine.running === false), 'closing the tab stops the microphone');

  // Ctrl pressed twice starts and stops. Ctrl+C twice does not, and a page cannot fake it.
  await page.bringToFront();
  await page.focus('#area');
  const ctrl = async () => { await page.keyboard.press('Control'); await page.keyboard.press('Control'); };
  await page.evaluate(() => {
    for (let i = 0; i < 2; i++) for (const type of ['keydown', 'keyup']) area.dispatchEvent(new KeyboardEvent(type, { key: 'Control', bubbles: true }));
  });
  for (let i = 0; i < 2; i++) { await page.keyboard.down('Control'); await page.keyboard.press('c'); await page.keyboard.up('Control'); }
  await new Promise((resolve) => setTimeout(resolve, 500));
  assert.ok(!await bar(), 'nothing starts by accident');
  await ctrl();
  await barSays('Listening');
  // Alt+Shift+L switches between the last two languages.
  await worker.evaluate(() => chrome.storage.local.set({ previous: 'hi-IN' }));
  const swap = async () => { await page.keyboard.down('Alt'); await page.keyboard.down('Shift'); await page.keyboard.press('KeyL'); await page.keyboard.up('Shift'); await page.keyboard.up('Alt'); };
  await swap();
  await until(() => engine.evaluate(() => globalThis.engine.lang === 'hi-IN'), 'swapped');
  await swap();
  await until(() => engine.evaluate(() => globalThis.engine.lang === 'en-US'), 'swapped back');
  await ctrl();
  await barGone();

  // A missing permission leads to the welcome page.
  await page.bringToFront();
  await begin();
  await engine.evaluate(() => globalThis.engine.finish('not-allowed'));
  await barSays('Kotha needs your microphone');
  await shot(page, 'permission');
  const opened = browser.waitForTarget((t) => t.url().endsWith('/welcome.html') && t.type() === 'page');
  await press('Allow microphone');
  await opened;
  await barGone();

  // The welcome page can dictate, by button and by icon.
  await worker.evaluate(() => chrome.storage.local.set({ lang: 'bn-BD' }));
  const welcome = await browser.newPage();
  await welcome.goto(`chrome-extension://${extension.id}/welcome.html`);
  await shot(welcome, 'welcome');
  await welcome.click('#try');
  await barSays('Listening', welcome);
  await hear('আমি আসছি');
  await until(async () => await welcome.$eval('#pad', (el) => el.value) === 'আমি আসছি।', 'pad filled');
  await extension.triggerAction(welcome);
  await barGone(welcome);

  // Before a choice, the language is the one of the country.
  await worker.evaluate(() => chrome.storage.local.remove('lang'));
  const abroad = await browser.newPage();
  await abroad.emulateTimezone('Asia/Tokyo');
  await abroad.goto(`chrome-extension://${extension.id}/welcome.html`);
  await abroad.click('#try');
  await barSays('Listening', abroad);
  assert.equal(await engine.evaluate(() => globalThis.engine.lang), 'ja-JP');

  console.log('All checks passed');
} finally {
  await browser.close();
  server.close();
  await rm(dir, { recursive: true, force: true });
}
