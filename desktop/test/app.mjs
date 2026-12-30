// Runs the real app with a fake speech engine, and lets it type into a window as it would into any other app.
// The fake matters: the browser's own engine would listen to the real microphone.
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { execFileSync } from 'node:child_process';
import { app, BrowserWindow, clipboard, globalShortcut, screen } from 'electron';
import { FAKE_ENGINE } from '../../test/fake-engine.mjs';

globalThis.kothaTestEngine = FAKE_ENGINE;
app.setPath('userData', mkdtempSync(join(tmpdir(), 'kotha-desktop-')));
writeFileSync(join(app.getPath('userData'), 'settings.json'), '{"lang":"bn-BD"}');
setTimeout(() => { console.error('Timed out'); app.exit(1); }, 220_000);

const until = async (check, what) => {
  for (let i = 0; i < 400; i++) { // The browser's first start on a new computer is slow.
    if (await check()) return;
    await wait(100);
  }
  throw new Error(`Waited too long: ${what}`);
};

// Presses Esc as a person would. A Mac does not let the test do that, so there it calls what Esc is set to.
const { register } = globalShortcut;
let onEscape;
globalShortcut.register = (keys, action) => { if (keys === 'Escape') onEscape = action; return register.call(globalShortcut, keys, action); };
const pressEscape = () => {
  assert.ok(globalShortcut.isRegistered('Escape'), 'Esc is Kotha’s while the bar shows');
  if (process.platform === 'darwin') onEscape();
  else if (process.platform === 'win32') execFileSync('powershell.exe', ['-NoProfile', '-Command', "(New-Object -ComObject WScript.Shell).SendKeys('{ESC}')"]);
  else execFileSync('xdotool', ['key', 'Escape']);
};

process.on('unhandledRejection', (error) => { console.error(error); app.exit(1); });

app.whenReady().then(async () => {
  await import('../app.js');
  const speech = await import('../speech.js');
  const { prepare } = await import('../type.js');
  const windowOf = (page) => BrowserWindow.getAllWindows().find((window) => window.webContents.getURL().includes(page));
  const bar = windowOf('bar.html');
  const inBar = (code) => bar.webContents.executeJavaScript(code);
  const text = () => inBar(`document.querySelector('#text').textContent`);
  const small = () => inBar(`document.querySelector('#bar').classList.contains('small')`);
  const click = (id) => inBar(`document.querySelector('#${id}').click()`);
  const hear = (said, final = true) => speech.page.evaluate((t, f) => globalThis.engine.hear(t, f), said, final);
  const shot = async (name, window = bar) => {
    if (!process.env.SHOTS) return;
    await wait(500);
    writeFileSync(join(process.env.SHOTS, `${name}.png`), (await window.capturePage()).toPNG());
  };

  // The first start shows what Kotha needs, and nothing else.
  await until(() => windowOf('setup.html')?.isVisible(), 'the setup window');
  const setup = windowOf('setup.html');
  const inSetup = (code) => setup.webContents.executeJavaScript(code);
  await until(() => inSetup(`document.querySelector('#done').textContent !== ''`), 'the setup window is filled in');
  const rows = await inSetup(`[...document.querySelectorAll('[data-need]')].filter((row) => !row.hidden).map((row) => row.dataset.need).join()`);
  assert.equal(rows, { darwin: 'browser,microphone,typing', win32: 'browser,microphone' }[process.platform] ?? 'browser');
  assert.equal(await inSetup(`document.querySelector('[data-need=browser]').className`), 'ok');
  assert.equal(await inSetup(`document.documentElement.scrollHeight <= innerHeight && document.querySelector('main').scrollHeight <= innerHeight`), true, 'everything fits');
  assert.equal(bar.isVisible(), false, 'no mic on screen');
  await shot('setup', setup);
  inSetup(`document.querySelector('#done').click()`).catch(() => {}); // The window may close before it answers.
  await until(() => !windowOf('setup.html'), 'setup closes');
  assert.equal(JSON.parse(readFileSync(join(app.getPath('userData'), 'settings.json'), 'utf8')).ready, true);

  // Dictates into the window in front.
  const other = new BrowserWindow({ width: 500, height: 300, x: 60, y: 60 });
  await other.loadURL('data:text/html,<textarea autofocus style="width:90%;height:200px"></textarea>');
  const area = () => other.webContents.executeJavaScript(`document.querySelector('textarea').value`);
  const canType = await prepare();
  other.focus();
  other.webContents.focus();
  await other.webContents.executeJavaScript(`document.querySelector('textarea').focus()`);
  await click('mic');
  await until(async () => (await text()).startsWith('Listening'), 'listening');
  assert.equal(await speech.page.evaluate(() => globalThis.engine.lang), 'bn-BD');
  const { workArea } = screen.getDisplayMatching(bar.getBounds());
  const { x, y, width } = bar.getBounds();
  assert.ok(bar.isVisible() && Math.abs(y - workArea.y) < 3 && Math.abs(x + width / 2 - workArea.x - workArea.width / 2) < 3, `at the top, in the middle: ${JSON.stringify([bar.getBounds(), workArea])}`);

  // Dragging moves it, does not stop it, and the place is kept.
  const mouse = (type, dx, dy) => bar.webContents.sendInputEvent({ type, x: 38 + dx, y: 40 + dy, globalX: x + 38 + dx, globalY: y + 40 + dy, button: 'left', clickCount: 1, modifiers: type === 'mouseMove' ? ['leftButtonDown'] : [] });
  mouse('mouseDown', 0, 0);
  mouse('mouseMove', -80, 60);
  mouse('mouseUp', -80, 60);
  await until(() => bar.getBounds().x !== x, 'the bar moves');
  await wait(200);
  assert.ok((await text()).startsWith('Listening'), 'a drag does not stop dictation');
  const moving = () => inBar(`document.querySelector('#bar').classList.contains('speaking')`); // The animation itself is off where the system's animations are.
  assert.equal(await moving(), false);
  await hear('কাল অফিসে', false);
  await until(async () => (await text()) === 'কাল office-এ', 'words so far');
  assert.equal(await moving(), true, 'the bars move with the voice');
  await shot('listening');
  await hear('কাল অফিসে মিটিং আছে');
  await hear('তুমি কখন আসবে');
  const expected = 'কাল office-এ meeting আছে। তুমি কখন আসবে?'.normalize('NFC');
  let written;
  await until(async () => (written = canType ? await area() : await clipboard.readText()) === expected, 'the words arrive').catch((error) => { throw new Error(`${error.message}, got: ${written}`); });
  console.log(canType ? 'Typed into another window' : 'Copied, because this computer does not let the app type');

  await until(async () => !(await moving()), 'the bars rest in a pause');
  pressEscape();
  await until(async () => (canType ? small() : (await text()).startsWith('Copied')), 'stops');
  assert.equal(await speech.page.evaluate(() => globalThis.engine.running), false, 'the microphone is off');
  if (!canType) pressEscape();
  await until(() => !bar.isVisible(), 'the bar leaves the screen');
  assert.equal(globalShortcut.isRegistered('Escape'), false, 'other apps have Esc back');

  // Stop before the browser is ready still stops.
  await speech.quit();
  await until(() => !speech.page, 'browser closed');
  await click('mic');
  await click('main');
  await until(small, 'an early stop is kept');

  // A failure explains itself.
  await click('mic');
  await until(async () => (await text()).startsWith('Listening'), 'listening again');
  const running = () => speech.page.evaluate(() => globalThis.engine.running);
  await speech.page.evaluate(() => globalThis.engine.finish('aborted'));
  await until(running, 'a short failure passes');
  assert.ok((await text()).startsWith('Listening'), 'and nobody sees it');

  // The browser hears speech but goes quiet without an error: the unfinished words are kept, listening starts again, and the user is told.
  const starts = () => speech.page.evaluate(() => globalThis.engine.starts);
  const goQuiet = async () => {
    const count = await starts();
    await speech.page.evaluate(() => globalThis.engine.onspeechstart());
    await until(async () => await starts() > count, 'listens again');
  };
  await hear('আমি যাব', false);
  await goQuiet();
  await until(async () => (canType ? await area() : await clipboard.readText()).includes('আমি যাব'), 'the unfinished words are kept');
  await goQuiet();
  await goQuiet();
  await until(async () => (await text()).startsWith('I hear you, but'), 'says that no words come');
  await shot('no-words');
  await hear('ঠিক আছে');
  await until(async () => !(await text()).startsWith('I hear you, but'), 'the words are back');
  await until(async () => (canType ? await area() : await clipboard.readText()).normalize('NFC').endsWith('ঠিক আছে।'.normalize('NFC')), 'the last words arrive');
  await wait(500); // On Linux the words are pasted with Ctrl+V, and Esc pressed meanwhile would be Ctrl+Esc.
  // A browser that does not answer to stop still stops.
  await speech.page.evaluate(() => { globalThis.engine.stop = () => {}; });
  pressEscape();
  await until(async () => (canType ? small() : (await text()).startsWith('Copied')), 'stops without an answer');
  await click('mic');
  await until(async () => (await text()).startsWith('Listening'), 'listening once more');

  // macOS or the user closes the hidden browser: the unfinished words are kept and dictation goes on.
  await wait(5000);
  await hear('সেফটি আগে', false);
  await until(async () => (await text()) === 'safety আগে', 'words before the browser closes');
  const first = speech.page;
  first.browser().process().kill('SIGTERM');
  await until(() => speech.page && speech.page !== first, 'a new browser');
  await until(async () => (await text()).startsWith('Listening'), 'listening in the new browser');
  await hear('আমি আসছি');
  const after = 'Safety আগে। আমি আসছি।'.normalize('NFC');
  await until(async () => (written = canType ? await area() : await clipboard.readText()).endsWith(after), 'the words from both').catch((error) => { throw new Error(`${error.message}, got: ${written}`); });

  // A failure that stays explains itself.
  for (let i = 0; i < 4; i++) {
    await until(running, 'tries again');
    await speech.page.evaluate(() => globalThis.engine.finish('network'));
  }
  await until(async () => (await text()).startsWith('Could not reach'), 'error shown');
  await shot('error');
  await click('main');

  // Opened again, the window has tabs.
  app.emit('activate');
  await until(() => windowOf('setup.html')?.isVisible(), 'the window');
  const own = windowOf('setup.html');
  const inWindow = (code) => own.webContents.executeJavaScript(code);
  await until(() => inWindow(`document.querySelector('#lang').value === 'bn-BD'`), 'the settings are filled in');
  assert.match(await inWindow(`document.querySelector('#version').textContent`), /^Version \d+\.\d+/);
  for (const tab of ['settings', 'permissions', 'help', 'about']) {
    await inWindow(`document.querySelector('[data-tab=${tab}]').click()`);
    assert.equal(await inWindow(`[...document.querySelectorAll('.panel')].filter((panel) => !panel.hidden).map((panel) => panel.id).join()`), tab);
    assert.equal(await inWindow(`(({ scrollHeight, clientHeight, scrollWidth, clientWidth }) => scrollHeight <= clientHeight && scrollWidth <= clientWidth)(document.querySelector('#${tab}'))`), true, `${tab} fits`);
    await shot(`tab-${tab}`, own);
  }
  assert.equal(await inWindow(`(() => { const row = document.querySelector('[data-need=background]'), panel = document.querySelector('#permissions'); document.querySelector('[data-tab=permissions]').click(); row.hidden = false; return panel.scrollHeight <= panel.clientHeight; })()`), true, 'the permissions fit with every row');
  const saved = () => JSON.parse(readFileSync(join(app.getPath('userData'), 'settings.json'), 'utf8'));
  await inWindow(`document.querySelector('#lang').value = 'bn-Latn'; document.querySelector('#lang').onchange({ target: document.querySelector('#lang') }); document.querySelector('#mic').click(); document.querySelector('#top').click()`);
  await until(() => saved().lang === 'bn-Latn' && saved().mic === true && !saved().spot, 'the settings are saved');
  await until(() => bar.isVisible(), 'the mic stays on screen');
  // Other keys for the shortcut.
  const press = (keyCode, ...held) => inWindow(`document.querySelector('#change').dispatchEvent(new KeyboardEvent('keydown', { keyCode: ${keyCode}, cancelable: true, ${held.map((name) => `${name}: true`).join()} }))`);
  const said = () => inWindow(`document.querySelector('#shortcut').textContent`);
  await inWindow(`document.querySelector('[data-tab=settings]').click(); document.querySelector('#change').focus(); document.querySelector('#change').click()`);
  await until(() => !globalShortcut.isRegistered('Alt+Shift+K'), 'the old keys rest');
  await shot('keys', own);
  await press(67, 'ctrlKey');
  assert.match(await said(), /^Other programs use that/);
  await press(68, 'ctrlKey', 'altKey');
  await until(() => globalShortcut.isRegistered('Control+Alt+D') && saved().shortcut === 'Control+Alt+D', 'the new keys work');
  assert.equal(globalShortcut.isRegistered('Alt+Shift+K'), false);
  await until(() => inWindow(`document.querySelectorAll('#keys kbd').length === 3 && document.querySelector('#change').textContent === 'Change'`), 'the new keys show');
  await shot('new-keys', own);
  await inWindow(`document.querySelector('#change').click(); document.querySelector('#change').click()`);
  await until(() => globalShortcut.isRegistered('Control+Alt+D'), 'cancel keeps the keys');
  await inWindow(`document.querySelector('#details').click()`);
  await until(async () => /^Kotha \d.*[\s\S]*Last problem: network$/.test(await clipboard.readText()), 'the details are copied');
  // Quitting closes the hidden browser too.
  const browser = speech.page.browser().process();
  app.on('quit', () => {
    assert.notEqual(browser.exitCode ?? browser.signalCode, null, 'the hidden browser is closed');
    console.log('Desktop app checks passed');
  });
  app.quit();
});
