// The pictures shown before a video plays. Run: node store/video/thumbs.mjs
import { createRequire } from 'node:module';
const here = new URL('.', import.meta.url).pathname;
const { default: puppeteer } = await import(createRequire(import.meta.url).resolve('puppeteer-core'));
const MIC = '<svg viewBox="0 0 16 16"><path d="M8 0a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0V3a3 3 0 0 1 3-3zM2.8 7h1.6a3.6 3.6 0 0 0 7.2 0h1.6a5.2 5.2 0 0 1-4.4 5.1V14h2.4v1.6H4.8V14h2.4v-1.9A5.2 5.2 0 0 1 2.8 7z"/></svg>';
const bars = Array.from({ length: 74 }, (_, i) => `<i style="height:${Math.round(14 + 120 * Math.abs(Math.sin(i * .9) * Math.sin(i * .17 + .5)))}px"></i>`).join('');
const at = (x, y, w, h) => `position:absolute;left:${x}px;top:${y}px;width:${w}px;${h ? `height:${h}px;` : ''}`;
const talk = (said, typed) => `<div class="mic" style="${at(1290, 250, 330, 330)}">${MIC}</div><i class="ring" style="${at(1240, 200, 430, 430)}"></i><i class="ring" style="${at(1185, 145, 540, 540)}opacity:.3"></i>
  <div class="card" style="${at(1050, 640, 780)}padding:44px 54px;font-size:62px;font-weight:800;line-height:1.35">${typed}<u></u></div>`;
const steps = (...list) => list.map((s, i) => `<div class="card" style="${at(1130, 240 + i * 215, 690, 175)}display:flex;align-items:center;gap:38px;padding:0 44px;font-size:62px;font-weight:800"><b class="n">${s[0]}</b>${s[1]}</div>`).join('');
const code = `<div class="term" style="${at(1000, 235, 830, 610)}"><pre><s>$</s> git clone kotha
<s>$</s> npm install
<s>$</s> npm test
<em>Writing checks passed
All checks passed</em>
<s>$</s> git push</pre></div>`;
const PICTURES = {
  'kotha-en': ['Stop typing.<br>Just say it.', 'Free voice typing in 39 languages', talk('', 'See you at five.')],
  'kotha-bn': ['টাইপ নয়,<br>মুখে বলুন', '৩৯ ভাষায় ফ্রি ভয়েস টাইপিং', talk('', 'বিকেল পাঁচটায় আসব।')],
  'guide-en': ['Set up Kotha,<br>step by step', 'Windows, Mac, Linux and Chrome', steps(['1', 'Download'], ['2', 'Install'], ['3', 'Start talking'])],
  'guide-bn': ['Kotha চালু<br>করবেন যেভাবে', 'Windows, Mac, Linux ও Chrome', steps(['১', 'ডাউনলোড'], ['২', 'ইনস্টল'], ['৩', 'কথা বলুন'])],
  'business-en': ['Answer faster.<br>Just say it.', 'For business owners. Free', talk('', 'Yes, it’s in stock.')],
  'business-bn': ['কাস্টমারের উত্তর<br>দিন মুখে বলে', 'ব্যবসায়ীদের জন্য, একদম ফ্রি', talk('', 'Delivery কালকে হবে।')],
  'replies-en': ['50 chats?<br>Just talk.', 'For support and marketing teams', talk('', 'What size are you?')],
  'replies-bn': ['৫০টা চ্যাট?<br>মুখেই রিপ্লাই', 'সাপোর্ট ও মার্কেটিং টিমের জন্য', talk('', 'আপনার ঠিকানাটা কী?')],
  'developers-en': ['Open source<br>voice typing', 'For developers. MIT licence', code],
  'developers-bn': ['ওপেন সোর্স<br>ভয়েস টাইপিং', 'ডেভেলপারদের জন্য, MIT লাইসেন্স', code],
};
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--allow-file-access-from-files'], defaultViewport: { width: 1920, height: 1080, deviceScaleFactor: 2 / 3 } });
const page = await browser.newPage(); await page.goto(`file://${here}film.html`);
for (const [name, [head, sub, art]] of Object.entries(PICTURES)) {
  const bn = name.endsWith('bn');
  await page.evaluate((html) => { document.body.innerHTML = html; }, `<style>
.top{position:absolute;inset:0 0 auto;height:18px;background:#92efc6}.hang{position:absolute;left:0;top:17px;display:flex;gap:12px}.hang i{width:14px;background:#92efc6;border-radius:0 0 8px 8px;opacity:.55}
h1{position:absolute;left:110px;top:${bn ? 300 : 290}px;font-size:${bn ? 142 : 134}px;line-height:${bn ? 1.28 : 1.1}}
.sub{position:absolute;left:116px;top:${bn ? 712 : 625}px;font-size:50px;font-weight:700;color:#d7f3e7}
.name{position:absolute;left:112px;bottom:92px;display:flex;align-items:center;gap:26px;font-size:62px;font-weight:800}.name img{width:92px;height:92px}
.card u{display:inline-block;width:6px;height:1em;background:#08674f;vertical-align:-.12em;margin-left:10px}
.mic{z-index:2}.n{flex:none;width:98px;height:98px;border-radius:28px;background:#9df6cc;color:#073328;display:grid;place-items:center;line-height:1}
.term{background:#041f1a;border-radius:34px;box-shadow:0 40px 100px #021a1699;border:3px solid #1c5043}
pre{padding:34px 46px;font:600 47px/1.62 Menlo,monospace;color:#f4fff9}s{text-decoration:none;color:#92efc6}em{font-style:normal;color:#92efc6;font-size:40px}
</style><div style="position:absolute;inset:0;background:linear-gradient(112deg,#12946c,#0a5d4b 42%,#003d36 80%)"></div><div class="top"></div><div class="hang">${bars}</div>
<h1>${head}</h1><div class="sub">${sub}</div><div class="name"><img src="../../site/public/brand/Kotha.svg">Kotha</div>${art}`);
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); });
  await page.screenshot({ path: `${here}thumb-${name}.jpg`, type: 'jpeg', quality: 93 });
  await page.screenshot({ path: `${here}../../site/public/video/${name}.webp`, type: 'webp', quality: 82 });
}
await browser.close();
