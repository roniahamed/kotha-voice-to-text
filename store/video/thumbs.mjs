// The pictures shown before a video plays. Run: node store/video/thumbs.mjs
import { createRequire } from 'node:module';
const here = new URL('.', import.meta.url).pathname;
const { default: puppeteer } = await import(createRequire(import.meta.url).resolve('puppeteer-core'));
const MIC = '<svg viewBox="0 0 16 16"><path d="M8 0a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0V3a3 3 0 0 1 3-3zM2.8 7h1.6a3.6 3.6 0 0 0 7.2 0h1.6a5.2 5.2 0 0 1-4.4 5.1V14h2.4v1.6H4.8V14h2.4v-1.9A5.2 5.2 0 0 1 2.8 7z"/></svg>';
const at = (x, y, w, h, turn = 0) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${turn}deg);`;
const wave = (n, tall) => Array.from({ length: n }, (_, i) => `<i style="height:${Math.round(tall * (.25 + .75 * Math.abs(Math.sin(i * 1.1) * Math.cos(i * .37))))}px"></i>`).join('');

const key = (x, y, size, turn, label, more = '') => `<div class="key ${more}" style="${at(x, y, size, size, turn)}font-size:${size * .42}px"><span>${label}</span></div>`;
const keyboard = (a) => key(1010, 90, 230, -14, a[0]) + key(1640, 60, 250, 12, a[1]) + key(1690, 640, 210, -10, a[2]) + key(1000, 800, 220, 13, a[3]) + key(1375, -110, 200, 5, a[4]) + key(1140, 250, 560, -7, MIC, 'main');
const stairs = (...names) => names.map((s, i) => `<div class="stair" style="${at(985 + i * 310, 700 - i * 215, 320, 1000)}"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('') + `<div class="disc" style="${at(1665, 40, 200, 200)}">${MIC}</div>`;
const chat = (ask, answer) => `<div class="bubble" style="left:1010px;top:150px;transform:rotate(-3deg)">${ask}</div>
  <div class="bubble mine" style="right:90px;top:440px;transform:rotate(2deg)"><div class="wave">${wave(17, 120)}</div>${answer}</div><div class="disc" style="${at(990, 560, 250, 250)}">${MIC}</div>`;
const pile = (count, ...asks) => asks.map((a, i) => `<div class="row" style="${at(1060 + [30, -30, 40, -10][i], 150 + i * 205, 760, 180, [-4, 3, -2, 4][i])}"><i style="background:${['#ffc94d', '#7fd8ff', '#ff9d8a', '#b9a6ff'][i]}"></i>${a}</div>`).join('') + `<div class="count" style="${at(1570, 40, 310, 310, 8)}">${count}</div>`;
const code = `<div class="term" style="${at(1030, 170, 1000, 690, -3)}"><small>english-words.js</small><p>office=অফিস</p><p class="new">newsletter=<br>&nbsp; নিউজলেটার</p><p>meeting=মিটিং</p></div><div class="ok" style="right:110px;top:790px">All checks passed</div>`;

const GREEN = 'radial-gradient(circle at 74% 48%,#18a77b,#0a5d4b 46%,#003d36 84%)', DARK = 'radial-gradient(circle at 76% 45%,#0f6b55,#06382f 50%,#04241e 85%)';
const PICTURES = {
  'kotha-en': [GREEN, 'Stop typing.<br>Just say it.', 'Free, in 39 languages', keyboard(['Q', 'W', 'E', 'R', 'T'])],
  'kotha-bn': [GREEN, 'টাইপ নয়,<br>মুখে বলুন', '৩৯ ভাষায়, একদম ফ্রি', keyboard(['ক', 'খ', 'গ', 'ত', 'ম'])],
  'guide-en': ['#c9f5df', 'Set it up<br>in 3 steps', 'Windows, Mac, Linux, Chrome', stairs(['1', 'Download'], ['2', 'Install'], ['3', 'Talk']), 'light'],
  'guide-bn': ['#c9f5df', 'চালু করুন<br>৩ ধাপে', 'Windows, Mac, Linux, Chrome', stairs(['১', 'ডাউনলোড'], ['২', 'ইনস্টল'], ['৩', 'বলুন']), 'light'],
  'business-en': ['#ffc94d', 'Customer<br>waiting?', 'For business owners', chat('Is it in stock?', 'Yes, it is!'), 'light'],
  'business-bn': ['#ffc94d', 'কাস্টমার<br>অপেক্ষায়?', 'ব্যবসায়ীদের জন্য', chat('এটা কি আছে?', 'জি, আছে!'), 'light'],
  'replies-en': [DARK, '50 chats?<br>Just talk.', 'For support and marketing', pile('50', 'Hello?', 'How much?', 'Any update?', 'Is it ready?')],
  'replies-bn': [DARK, '৫০টা চ্যাট?<br>মুখেই রিপ্লাই', 'সাপোর্ট ও মার্কেটিং টিমের জন্য', pile('৫০', 'হ্যালো?', 'দাম কত?', 'কবে পাব?', 'রেডি হয়েছে?')],
  'developers-en': ['#04130f', 'The code<br>is yours too', 'Open source, MIT', code],
  'developers-bn': ['#04130f', 'কোডটা<br>আপনারও', 'ওপেন সোর্স, MIT', code],
};
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--allow-file-access-from-files'], defaultViewport: { width: 1920, height: 1080, deviceScaleFactor: 2 / 3 } });
const page = await browser.newPage(); await page.goto(`file://${here}film.html`);
for (const [name, [ground, head, sub, art, tone = '']] of Object.entries(PICTURES)) {
  const bn = name.endsWith('bn');
  await page.evaluate((html) => { document.body.innerHTML = html; }, `<style>
.pic{position:absolute;inset:0;overflow:hidden;background:${ground}}.pic>*{position:absolute}.light{color:#04332a}
h1{left:90px;top:${bn ? 190 : 215}px;z-index:5;font-size:${bn ? 178 : 168}px;line-height:${bn ? 1.3 : 1.08};letter-spacing:${bn ? 0 : '-.04em'}}
.sub{left:98px;top:${bn ? 700 : 625}px;z-index:5;font-size:58px;font-weight:700;color:#a9f5d3;white-space:nowrap}.light .sub{color:#0a5d4b}.light:has(.bubble) .sub{color:#4a3700}
.name{left:92px;bottom:80px;display:flex;align-items:center;gap:26px;font-size:68px;font-weight:800;line-height:1}.name img{width:104px;height:104px}
.key{border-radius:22%;display:grid;place-items:center;font-weight:800;color:#8fc9b5;background:#0b4a3d;box-shadow:0 26px 0 #04271f,0 60px 70px #021a1688;opacity:.9}
.key.main{color:#04332a;background:linear-gradient(160deg,#c8ffe4,#7eebb9);box-shadow:0 62px 0 #2f9a72,0 130px 120px #021a16bb;opacity:1}.key.main svg{width:300px;height:300px;fill:currentColor;display:block}
.stair{border-radius:34px 34px 0 0;background:#0a7a5e;color:#eafff5;text-align:center;padding-top:26px}.stair:nth-of-type(2n){background:#086750}.stair b{display:block;font-size:150px;line-height:1.15;color:#9df6cc}.stair span{font-size:54px;font-weight:800;line-height:1.3}
.disc{border-radius:50%;background:#04332a;color:#9df6cc;display:grid;place-items:center;box-shadow:0 26px 60px #021a1666}.disc svg{width:52%;height:52%;fill:currentColor}
.bubble{padding:44px 64px;border-radius:64px 64px 64px 14px;background:#fff;color:#04332a;font-size:96px;font-weight:800;line-height:1.25;white-space:nowrap;box-shadow:0 30px 60px #6b4a0055}
.mine{border-radius:64px 64px 14px 64px;background:#086750;color:#fff;padding:50px 70px 46px 150px}.wave{display:flex;align-items:center;gap:13px;height:120px;margin-bottom:22px}.wave i{width:15px;border-radius:9px;background:#9df6cc}
.row{display:flex;align-items:center;gap:40px;padding:0 44px;border-radius:50px;background:#f4fff9;color:#04332a;font-size:76px;font-weight:800;white-space:nowrap;box-shadow:0 24px 50px #021a1699}.row i{flex:none;width:108px;height:108px;border-radius:50%}
.count{border-radius:50%;display:grid;place-items:center;background:#f2473a;color:#fff;font-size:180px;font-weight:800;line-height:1;box-shadow:0 30px 70px #021a16cc;border:14px solid #fff}
.term{padding:44px 60px;border-radius:44px;background:#0a2a23;border:4px solid #1f6b55;box-shadow:0 40px 110px #18a77b55;font:600 76px/1.45 Menlo,Bangla,monospace;color:#8fb8ab;white-space:nowrap}.term::before{display:none}.term small{display:block;font-size:42px;margin-bottom:18px;color:#5f8f80}
.term .new{margin:14px -60px;padding:10px 60px;background:#9df6cc;color:#04332a;font-weight:800}
.ok{padding:28px 48px;border-radius:30px;background:#ffc94d;color:#2b2000;font-size:56px;font-weight:800;line-height:1.2;transform:rotate(-3deg)}
</style><div class="pic ${tone}">${art}<h1>${head}</h1><div class="sub">${sub}</div><div class="name"><img src="../../site/public/brand/Kotha.svg">Kotha</div></div>`);
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); });
  await page.screenshot({ path: `${here}thumb-${name}.jpg`, type: 'jpeg', quality: 93 });
  await page.screenshot({ path: `${here}../../site/public/video/${name}.webp`, type: 'webp', quality: 82 });
}
await browser.close();
