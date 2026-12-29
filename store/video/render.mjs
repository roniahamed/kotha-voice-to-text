// Makes the film. Run: node store/video/render.mjs kotha-en   (add times, such as 3 12.5, to only save those frames)
// Needs voice-<film>.wav, a reading of words.json. After a new recording run: python3 align.py <film>
import { execFileSync } from 'node:child_process';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { LOCAL } from '../../site/languages.js';
const here = new URL('.', import.meta.url).pathname, out = process.env.OUT ?? `${here}frames/`, FPS = 30;
const { default: puppeteer } = await import(createRequire(import.meta.url).resolve('puppeteer-core'));
const run = (cmd, ...args) => execFileSync(cmd, args, { cwd: here, stdio: 'inherit' });
const film = process.argv[2], only = process.argv.slice(3).map(Number);
run('python3', 'sound.py', film);
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--allow-file-access-from-files', '--hide-scrollbars'], defaultViewport: { width: 1920, height: 1080 } });
const open = async () => {
  const page = await browser.newPage(); page.on('pageerror', (e) => console.log('ERR', e.message)); page.on('console', (m) => console.log(m.text()));
  await page.evaluateOnNewDocument((langs) => { window.LANGS = langs; }, [['bn', 'বাংলা'], ['en', 'English'], ...Object.entries(LOCAL).map(([code, { name }]) => [code, name])]);
  await page.goto(`file://${here}film.html`); await page.evaluate(async () => { await Promise.all([...document.fonts].map((f) => f.load())); render(0); }); return page;
};
const first = await open(), { length, events } = await first.evaluate(() => FILM);
await writeFile(`${here}events.json`, JSON.stringify(events)); run('python3', 'sound.py', film);
await rm(out, { recursive: true, force: true }); await mkdir(out, { recursive: true });
const shot = async (page, t, name) => { await page.evaluate((x) => render(x), t); await page.screenshot({ path: `${out}${name}.jpg`, type: 'jpeg', quality: 94, optimizeForSpeed: true }); };
if (only.length) for (const t of only) await shot(first, t, `t${t}`);
else {
  const frames = Math.floor(length * FPS), workers = 6;
  await Promise.all(Array.from({ length: workers }, async (_, w) => { const b = w ? await open() : first; for (let f = w; f < frames; f += workers) await shot(b, f / FPS, String(f).padStart(5, '0')); }));
  run('swift', 'join.swift', out, 'mix.wav', `${film}.mp4`, String(frames), String(FPS));
  for (const file of [out, `${here}mix.wav`, `${here}events.json`, `${here}timeline.js`]) await rm(file, { recursive: true, force: true });
}
await browser.close();
