// Draws every picture of Kotha: README, website and store. Run: npm run images
// Needs cwebp and img2webp (brew install webp). The app windows are the real extension, dictating with the fake speech engine from the tests.
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { launch } from '../test/launch.mjs';

const file = (path) => new URL(path, import.meta.url).pathname;
const data = async (path, type) => `data:${type};base64,${await readFile(file(path), 'base64')}`;
const BOLD = await data('../site/public/fonts/noto-bengali-bold.woff2', 'font/woff2');
const FONTS = `
@font-face{font-family:Manrope;src:url(${await data('../site/public/fonts/manrope.woff2', 'font/woff2')});font-weight:200 800}
@font-face{font-family:Bangla;src:url(${await data('../site/public/fonts/noto-bengali-regular.woff2', 'font/woff2')});font-weight:400 500;unicode-range:U+0964-0965,U+0980-09FF}
@font-face{font-family:Bangla;src:url(${BOLD});font-weight:600 800;unicode-range:U+0964-0965,U+0980-09FF}
@font-face{font-family:Word;src:url(${BOLD});font-weight:800}`;

const CHAT = `<!doctype html><meta charset="utf-8"><style>${FONTS}
*{box-sizing:border-box}body{margin:0;height:100vh;display:grid;grid-template-columns:250px 1fr;font:500 16px/1.5 Manrope,Bangla;color:#0c3029;background:#f3f8f5}
aside{background:#fff;border-right:1px solid #dae6e1;padding:84px 0 0}aside div{padding:13px 24px}aside .on{background:#def4e9}aside b{display:block}aside span{color:#49635c;font-size:14px}
main{display:flex;flex-direction:column;gap:10px;padding:84px 36px 28px}.m{align-self:flex-start;padding:11px 18px;border-radius:16px;background:#fff;border:1px solid #dae6e1}.me{align-self:flex-end;background:#def4e9;border-color:#def4e9}
textarea{margin-top:auto;height:118px;font:inherit;font-size:21px;color:inherit;padding:15px 18px;border-radius:16px;border:2px solid #086b53;resize:none;outline:0;background:#fff}</style>
<aside><div class="on"><b>Roni Ahamed</b><span>কয়টায় আসবে?</span></div><div><b>Design team</b><span>New drafts are up</span></div><div><b>মা</b><span>বাসায় কখন আসবে?</span></div></aside>
<main><div class="m">Hi! কাল কি দেখা হচ্ছে?</div><div class="m me">হ্যাঁ, আগের মতোই আছে।</div><div class="m">কয়টায় আসবে?</div><textarea id="area"></textarea></main>`;

// The logo's idea at full size: the headline of the Bangla letters runs on, and the voice hangs from it.
const bars = (count, height) => Array.from({ length: count }, (_, i) => `<i style="height:${Math.round(14 + height * Math.abs(Math.sin(i * 0.9 + 0.7) * Math.sin(i * 0.19 + 0.6)))}px"></i>`).join('');
const BASE = `<!doctype html><meta charset="utf-8"><style>${FONTS}
*{box-sizing:border-box;margin:0}body{position:relative;height:100vh;overflow:hidden;font:500 22px/1.5 Manrope,Bangla;color:#f4fff9;background:linear-gradient(118deg,#0f7d5f,#003d36 68%)}
h1{font-weight:800;letter-spacing:-.045em;line-height:1.08}.maker{color:#c0d9d1}
.line{position:absolute;left:0;right:0;background:#92efc6}.hang{position:absolute;display:flex}.hang i{flex:none;background:#92efc6}`;

// Where the headline sits in this font, as a share of the letter size. থ has none, so the line stops at the word.
const HEADLINE = { top: 0.132, thick: 0.111, right: 1.88 };
const poster = ({ word, line, left, gap, bar, size, tagline, sub }) => {
  const thick = word * HEADLINE.thick, end = left + word * HEADLINE.right;
  return `${BASE}
.word{position:absolute;left:${left}px;top:${line - word * HEADLINE.top}px;font:800 ${word}px/1 Word;color:#92efc6;white-space:nowrap}
.line{top:${line}px;height:${thick}px}.hang{top:${line + thick - 1}px;left:${end + gap}px;gap:${gap}px}.hang i{width:${bar}px;border-radius:0 0 ${bar}px ${bar}px}
.say{position:absolute;left:${left}px;bottom:${left * 0.8}px;right:${left}px}.say h1{font-size:${size}px}.say p{font-size:${size * 0.42}px;margin-top:.5em;color:#c0d9d1}</style>
<div class="line" style="right:auto;width:${left + 1}px"></div><div class="line" style="left:${end - 1}px"></div><div class="word">কথা</div><div class="hang">${bars(40, word * 0.6)}</div>
<div class="say"><h1>${tagline}</h1>${sub ? `<p>${sub}</p>` : ''}</div>`;
};

const framed = (title, text, picture) => `${BASE}
.line{top:0;height:12px}.hang{top:12px;right:0;left:900px;gap:12px}.hang i{width:14px;border-radius:0 0 8px 8px}
header{position:absolute;left:90px;top:62px;width:790px}h1{font-size:58px}header p{font-size:23px;margin-top:14px;color:#c0d9d1}
figure{position:absolute;left:90px;top:262px;width:1100px;height:640px;border-radius:22px 22px 0 0;overflow:hidden;box-shadow:0 24px 80px #021a16aa;background:#fff}
.tabs{display:flex;gap:9px;align-items:center;height:44px;padding:0 18px;background:#dae6e1}.tabs b{width:12px;height:12px;border-radius:50%;background:#a9beb6}figure img{display:block;width:100%}
.keys{position:absolute;left:90px;right:90px;top:300px;display:grid;gap:26px}.keys div{display:flex;align-items:center;gap:16px;font-size:28px;font-weight:600}
.keys span{display:flex;gap:12px;width:470px}kbd{font:800 27px/1 Manrope;color:#073328;background:#9df6cc;border-radius:16px;padding:22px 26px;box-shadow:0 7px 0 #3f9d78}</style>
<div class="line"></div><div class="hang">${bars(16, 130)}</div><header><h1>${title}</h1><p>${text}</p></header>${picture}`;
const windowOf = (png) => `<figure><div class="tabs"><b></b><b></b><b></b></div><img src="data:image/png;base64,${png}"></figure>`;

// The desktop app's own bar at the top of the screen, over a writing program.
const LETTER = `<!doctype html><meta charset="utf-8"><style>${FONTS}
*{box-sizing:border-box;margin:0}body{height:100vh;overflow:hidden;font:500 21px/1.75 Manrope,Bangla;color:#0c3029;background:linear-gradient(118deg,#bfe6d3,#5fa88d)}
.menu{display:flex;align-items:center;justify-content:flex-end;gap:14px;height:30px;padding:0 18px;background:#ffffffb8;font-size:13px;font-weight:700}.menu img{width:26px;height:26px}
.app{position:absolute;inset:124px 70px -30px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 24px 70px #06332a66}
.top{display:flex;gap:9px;align-items:center;height:46px;padding:0 18px;background:#e6f0eb;font-size:15px;font-weight:700}.top b{width:12px;height:12px;border-radius:50%;background:#a9beb6}.top span{margin:auto;padding-right:60px}
article{padding:38px 90px}h1{font-size:30px;margin-bottom:18px}p{margin-bottom:12px}i{display:inline-block;width:2px;height:1.1em;background:#08674f;vertical-align:-.2em;margin-left:3px}
iframe{position:absolute;left:172px;top:30px;width:616px;height:78px;border:0}</style>
<div class="menu"><img src="/shared/icons/128.png"><span>বাং</span><span>10:24</span></div>
<div class="app"><div class="top"><b></b><b></b><b></b><span>চিঠি</span></div><article><h1>প্রিয় Roni Ahamed,</h1><p>অনেক দিন পর লিখছি। এখানে সবাই ভালো আছে।</p><p>আগামী মাসে office থেকে ছুটি পাব।<i></i></p></article></div><iframe src="/bar.html"></iframe>`;

// The app's window: the first time, when it asks for the permissions, and its settings later.
const windowPage = (query) => `<!doctype html><style>body{margin:0;height:100vh;display:grid;place-items:center;overflow:hidden;background:linear-gradient(118deg,#bfe6d3,#5fa88d)}
iframe{width:980px;height:690px;border:0;border-radius:14px;zoom:.72;box-shadow:0 24px 70px #06332a66}</style><iframe src="/setup.html?shared=/shared/&os=darwin&login=true&${query}"></iframe>`;

const { browser, url, close } = await launch(CHAT, { width: 1100, height: 494, deviceScaleFactor: 2 });
const frames = await mkdtemp(join(tmpdir(), 'kotha-frames-'));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
try {
  const worker = await (await browser.waitForTarget((t) => t.type() === 'service_worker')).worker();
  const [extension] = [...(await browser.extensions()).values()];
  // The welcome page opens on install. Dictation stops in a hidden tab, so let it open first.
  await browser.waitForTarget((t) => t.url().endsWith('/welcome.html'));
  const page = await browser.newPage();
  await page.goto(url);
  await page.bringToFront();
  await page.evaluate(() => document.fonts.ready);

  let engine;
  const start = async (lang) => {
    await worker.evaluate((value) => chrome.storage.local.set({ lang: value }), lang);
    await page.$eval('#area', (area) => { area.value = ''; area.focus(); });
    await extension.triggerAction(page);
    await page.waitForFunction(() => document.querySelector('kotha-dictation')?.shadowRoot.querySelector('.text').textContent.startsWith('Listening'), { polling: 50 });
    engine ??= await (await browser.waitForTarget((t) => t.url().endsWith('/offscreen.html'))).asPage();
    await engine.evaluate(() => globalThis.engine.onspeechstart());
  };
  const hear = (text, final) => engine.evaluate((t, f) => globalThis.engine.hear(t, f), text, final);
  const stop = async () => {
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('kotha-dictation'), { polling: 50 });
  };
  const picture = () => page.screenshot({ encoding: 'base64' });
  const dictate = async (lang, said, saying) => {
    await start(lang);
    for (const phrase of said) await hear(phrase, true);
    await hear(saying, false);
    await wait(450);
    const png = await picture();
    await stop();
    return png;
  };

  await page.focus('#area');
  await wait(300);
  const mic = await picture();
  const mixed = await dictate('bn-BD', ['কাল অফিসে মিটিং আছে', 'রিপোর্টটা ইমেইল করে দিও'], 'আমি সকাল দশটায় আসব');
  const banglish = await dictate('bn-Latn', ['আমি এখনো অফিসে আছি', 'আজকের কাজটা শেষ করে ফোন দিব'], 'তুমি কখন ফ্রি হবে');
  const english = await dictate('en-US', ['yes I will be there at ten', 'are you bringing the report'], 'see you tomorrow');

  // The moving picture: every frame is the real extension.
  const clip = [];
  const frame = async (ms) => {
    const path = join(frames, `${clip.length}.png`);
    await page.screenshot({ path });
    clip.push(['-d', String(ms), path]);
  };
  await page.setViewport({ width: 960, height: 494, deviceScaleFactor: 1.5 });
  await page.$eval('#area', (area) => { area.value = ''; area.blur(); area.focus(); });
  await wait(300);
  await frame(1300);
  await start('bn-BD');
  await wait(300);
  await frame(500);
  for (const phrase of ['কাল অফিসে মিটিং আছে', 'রিপোর্টটা ইমেইল করে দিও', 'তুমি কখন আসবে']) {
    const words = phrase.split(' ');
    for (let i = 1; i <= words.length; i++) {
      await hear(words.slice(0, i).join(' '), false);
      for (let j = 0; j < 3; j++) { await wait(70); await frame(110); }
    }
    await hear(phrase, true);
    await wait(120);
    await frame(900);
  }
  execFileSync('cwebp', ['-quiet', '-q', '86', clip.at(-1).at(-1), '-o', file('../site/public/img/demo-still.webp')]);
  await stop();
  await frame(2200);
  execFileSync('img2webp', ['-loop', '0', '-lossy', '-q', '82', '-m', '6', ...clip.flat(), '-o', file('../site/public/img/demo.webp')], { stdio: 'ignore' });

  const desktop = await browser.newPage();
  await desktop.setViewport({ width: 960, height: 547, deviceScaleFactor: 1.5 });
  await desktop.evaluateOnNewDocument(() => { globalThis.kotha = { send() {}, onState(show) { globalThis.show = show; }, onTab() {} }; });
  await desktop.setRequestInterception(true);
  desktop.on('request', async (request) => {
    const name = new URL(request.url()).pathname.slice(1);
    if (name.startsWith('shared/')) return request.respond({ body: await readFile(file(`../extension/${name.slice(7)}`)) });
    if (!/^(bar|setup)/.test(name)) return request.respond({ contentType: 'text/html', body: name ? windowPage(name) : LETTER });
    const body = await readFile(file(`../desktop/${name}`), 'utf8');
    request.respond({ contentType: name.endsWith('js') ? 'text/javascript' : 'text/html', body: body.replace(/<meta http-equiv.*/, '') });
  });
  await desktop.goto('https://desktop.internal/');
  await desktop.evaluate(() => document.fonts.ready);
  const bar = desktop.frames().find((frame) => frame.url().endsWith('/bar.html'));
  // Four turns of the moving bars, with a word more in each.
  const turns = [];
  for (let i = 0; i < 64; i++) {
    await bar.evaluate((text, time) => {
      globalThis.show({ text, speaking: true, lang: 'বাংলা + English', button: 'Stop' });
      for (const animation of document.getAnimations()) { animation.pause(); animation.currentTime = animation.animationName === 'speak' ? time : 1000; }
    }, 'তখন তোমাদের সাথে দেখা'.split(' ').slice(0, Math.floor(i / 16) + 1).join(' '), i * 62.5);
    const path = join(frames, `bar-${i}.png`);
    await desktop.screenshot({ path });
    turns.push('-d', i % 2 ? '62' : '63', path);
  }
  execFileSync('img2webp', ['-loop', '0', '-lossy', '-q', '82', '-m', '6', ...turns, '-o', file('../site/public/img/desktop-live.webp')], { stdio: 'ignore' });
  execFileSync('cwebp', ['-quiet', '-q', '88', turns.at(-1), '-o', file('../site/public/img/desktop.webp')]);
  const { version } = JSON.parse(await readFile(file('../desktop/package.json'), 'utf8'));
  for (const [name, query] of [['setup', 'first=true'], ['settings', `tab=settings&version=${version}`]]) {
    await desktop.goto(`https://desktop.internal/${query}`);
    const page = desktop.frames().find((frame) => frame.url().includes('/setup.html'));
    await page.evaluate((allowed) => globalThis.show({ keys: ['⌥', '⇧', 'K'], refused: '', wayland: false, needs: { browser: true, microphone: true, typing: allowed }, asked: [], languages: { 'bn-BD': 'বাংলা + English' }, lang: 'bn-BD', mic: false, moved: false, login: true, update: { state: 'latest' } }), name === 'settings');
    await wait(500);
    await desktop.screenshot({ path: join(frames, `${name}.png`) });
    execFileSync('cwebp', ['-quiet', '-q', '88', join(frames, `${name}.png`), '-o', file(`../site/public/img/${name}.webp`)]);
  }
  await desktop.close();

  const draw = async (name, width, height, scale, html) => {
    const canvas = await browser.newPage();
    await canvas.setViewport({ width, height, deviceScaleFactor: scale });
    await canvas.setContent(html);
    await canvas.evaluate(() => document.fonts.ready);
    await canvas.screenshot({ path: file(name) });
    await canvas.close();
  };
  const wide = { word: 350, line: 92, left: 84, gap: 17, bar: 19, size: 64, tagline: 'Say it, and it’s written.' };
  await draw('banner.png', 1280, 640, 2, poster({ ...wide, sub: 'Voice typing for every text box, in Bangla, Banglish, English and 37 more languages' }));
  await draw('../site/public/img/og.png', 1200, 630, 1, poster({ ...wide, sub: 'Free voice typing for Chrome, Mac, Windows and Linux' }));
  await draw('promo-440x280.png', 440, 280, 1, poster({ word: 136, line: 34, left: 32, gap: 7, bar: 8, size: 32, tagline: 'Say it, and<br>it’s written.' }));
  await draw('screenshot-1-mixed.png', 1280, 800, 1, framed('English words stay English', 'Speak Bangla the way you do every day.', windowOf(mixed)));
  await draw('screenshot-2-mic.png', 1280, 800, 1, framed('A mic on every text box', 'Chats, emails, comments and forms.', windowOf(mic)));
  await draw('screenshot-3-banglish.png', 1280, 800, 1, framed('Banglish, spelled like yours', 'Speak Bangla and get it in English letters.', windowOf(banglish)));
  await draw('screenshot-4-english.png', 1280, 800, 1, framed('It adds the punctuation', 'Pause, and the right mark appears.', windowOf(english)));
  await draw('screenshot-5-shortcuts.png', 1280, 800, 1, framed('No mouse needed', 'Start, stop and switch from the keyboard.', `<div class="keys">
    <div><span><kbd>Ctrl</kbd><kbd>Ctrl</kbd></span>Start or stop in a text box</div><div><span><kbd>Alt</kbd><kbd>Shift</kbd><kbd>V</kbd></span>Start or stop anywhere in Chrome</div>
    <div><span><kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd></span>Switch between two languages</div><div><span><kbd>Esc</kbd></span>Stop</div></div>`));
} catch (error) {
  console.error(error); // Closing the browser can hide it.
  process.exitCode = 1;
} finally {
  await close();
  await rm(frames, { recursive: true, force: true });
}
