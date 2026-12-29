// The main film. Times written as v(…) are seconds in the first Bangla narration;
// FIRST holds when each phrase was spoken there, and v moves them to when the same phrase is spoken in this film.
const FIRST = [[0, 1.29], [1.78, 3.85], [3.85, 5.99], [6.66, 7.73], [8.16, 9.5], [10.6, 13.08], [13.58, 14.24], [14.5, 16.7], [17.38, 18.62], [19.17, 21.46], [21.93, 23.51], [24.11, 26.63], [26.84, 29.79], [30.63, 32.65], [32.83, 34.81], [35.3, 37.98], [38.18, 40.77], [41.35, 43.59], [44.06, 45.6],
  [46.24, 49.41], [50.08, 52.28], [52.76, 53.83], [54.55, 57.23], [58.02, 60.63], [61.34, 64.39], [65.19, 67.93], [68.53, 69.15], [69.41, 70.04], [70.26, 71.12], [71.72, 72], [72.64, 73.28], [73.56, 74.3]].flat();
const NOW = spoken.flat();
const v = (t) => {
  if (t >= FIRST.at(-1)) return NOW.at(-1) + t - FIRST.at(-1);
  const i = Math.max(0, FIRST.findLastIndex((x) => x <= t)), a = FIRST[i], b = FIRST[i + 1];
  return b === a ? NOW[i] : NOW[i] + (t - a) / (b - a) * (NOW[i + 1] - NOW[i]);
};
const LINE = L('We are all going out for lunch tomorrow. Can you make it?', 'কাল দুপুরে সবাই মিলে বাইরে খেতে যাব। তুমি কি আসতে পারবে?');

/* 1. Typing is slow, speaking is quick */
{
  const s = scene(`<h1 style="font-size:112px;top:150px">${L('Tired of typing?', 'টাইপ করতে করতে ক্লান্ত?')}</h1>
  <div class="card r1" style="${at(420, 370, 1350, 170)}padding:0 50px;display:flex;align-items:center;font-size:42px;font-weight:700"><span class="a"></span><i class="caret"></i></div>
  <div class="r1l chip" style="${at(120, 407)}padding:0">${ICON.mic.replace('<svg', '<svg style="width:54px;height:54px;fill:#92efc6"')}<b>${L('Speaking', 'মুখে বলা')}</b></div>
  <div class="mic ok" style="${at(1700, 330, 100, 100)}">${ICON.check.replace('class="ic"', 'class="ic" style="fill:none;width:58%;height:58%;stroke-width:3"')}</div>
  <div class="card r2" style="${at(420, 600, 1350, 170)}padding:0 50px;display:flex;align-items:center;font-size:42px;font-weight:700"><span class="b"></span><i class="caret"></i></div>
  <div class="r2l chip" style="${at(120, 637)}padding:0"><svg class="ic" style="width:54px;height:54px" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 15.5h8"/></svg><b>${L('Typing', 'টাইপ করা')}</b></div>
  <div class="keys abs" style="${at(420, 818)}display:flex;gap:16px">${L('Q W E R T Y U I O P A S D', 'ট া ই প ক র ত ে ক ্ ল া ন').split(' ').slice(0, 13).map((k) => `<kbd style="padding:22px 0;width:86px;text-align:center;font:800 34px/1.1 Manrope,Bangla;background:#1c5043;color:#cfeee0;box-shadow:0 8px 0 #0a2f28">${k.replace(/^[ািে্]$/, '◌$&')}</kbd>`).join('')}</div>`);
  rise(s.querySelector('h1'), .15);
  pop(s.querySelector('.r2'), .45, 1); pop(s.querySelector('.r2l'), .45, 1);
  type(s.querySelector('.b'), LINE.slice(0, 27), .9, v(5.99) - .9);
  s.querySelectorAll('kbd').forEach((k, i) => { move(k, 0, 1e9, (_, __, now) => { const beat = Math.floor(now / .17), on = now > .9 && now < v(6.1) && (beat * 7) % 13 === i; k.style.translate = on ? '0 7px' : '0 0'; k.style.background = on ? '#9df6cc' : '#1c5043'; k.style.color = on ? '#073328' : '#cfeee0'; }); });
  for (let t = .95; t < v(1.6); t += .17) sound('click', t);
  pop(s.querySelector('.r1'), v(1.7)); pop(s.querySelector('.r1l'), v(1.7), 1);
  type(s.querySelector('.a'), LINE, v(2.0), 1.9);
  pop(s.querySelector('.ok'), v(3.95));
}

/* 2. The name */
{
  const s = scene(`<h1 class="say" style="font-size:96px;left:190px;top:690px">${L('<span class="mint">Kotha.</span> Say it, and it’s written.', 'মুখে বলুন, লেখা হয়ে যাবে।')}</h1>`);
  logo(s, v(6.45), 440, 180, 250, 1);
  rise(s.querySelector('.say'), v(8.2));
}

/* 3. What it is */
{
  const s = scene(`<h1>${L('Free voice typing', 'একটা ফ্রি ভয়েস টাইপিং টুল')}</h1>${mic(430, 560, 140)}
  <div class="m1" style="${at(230, 750, 400)}text-align:center;font-weight:700;font-size:42px">${L('You talk', 'আপনি বলেন')}</div>
  <div class="card doc" style="${at(1060, 350, 700, 400)}padding:60px;font-size:50px;font-weight:700;line-height:1.5"><span class="a"></span><i class="caret"></i></div>
  <div class="m2" style="${at(1060, 785, 700)}text-align:center;font-weight:700;font-size:42px">${L('It gets written', 'লেখা হয়ে যায়')}</div>`);
  rise(s.querySelector('h1'), v(10.4)); pop(s.querySelector('.mic'), v(11.2)); rings(s, 430, 560, 140, v(12.4));
  pop(s.querySelector('.doc'), v(11.8), 1); rise(s.querySelector('.m1'), v(13.55));
  arrow(s, 'M640 560C760 480 900 480 1025 545', v(14.1)); type(s.querySelector('.a'), LINE, v(14.6), 2.2); rise(s.querySelector('.m2'), v(15.6));
}

/* 4. How it works */
{
  const s = scene(`<h1>${L('How it works', 'কাজ করে তিন ধাপে')}</h1>
  <div class="card box" style="${at(150, 370, 540, 330)}padding:34px 44px"><div style="font-size:28px;color:#49635c;font-weight:600">${L('Where you write', 'যেখানে লিখবেন')}</div><div class="field" style="margin-top:14px;height:210px;border:4px solid #dae6e1;border-radius:20px;padding:20px 24px;font-size:36px;font-weight:700;line-height:1.45"><span class="a"></span><i class="caret"></i></div></div>
  ${mic(1000, 460, 115)}<div class="t2" style="${at(800, 600, 400)}text-align:center;font-size:38px;font-weight:700">${L('Hit the mic and talk', 'মাইক চেপে বলুন')}</div>
  <div class="dark svc" style="${at(1340, 380, 430, 310)}padding:40px;text-align:center;font-size:36px;font-weight:700;line-height:1.4"><div class="bars sv" style="justify-content:center;gap:9px;height:104px"></div>${L('Your browser’s<br>speech service', 'ব্রাউজারের<br>স্পিচ সার্ভিস')}</div>
  <div class="step n1" style="${at(118, 338)}">${L('1', '১')}</div><div class="step n2" style="${at(866, 338)}">${L('2', '২')}</div><div class="step n3" style="${at(1308, 348)}">${L('3', '৩')}</div>
  <div class="t3" style="${at(760, 760, 520)}text-align:center;font-size:36px;font-weight:700">${L('Text lands at your cursor', 'লেখা বসে কার্সরের জায়গায়')}</div>${CURSOR}`);
  const q = (c) => s.querySelector(c);
  rise(q('h1'), v(17.3)); pop(q('.box'), v(18.2)); pop(q('.n1'), v(19.1));
  move(q('#cursor'), v(19.6), .9, (e, p) => { e.style.left = `${780 - 380 * swing(p)}px`; e.style.top = `${880 - 330 * swing(p)}px`; e.style.opacity = clamp(p * 6); });
  press(q('#cursor'), v(20.6)); move(q('.field'), v(20.65), .25, (e, p) => { e.style.borderColor = p > .1 ? '#086b53' : '#dae6e1'; });
  move(q('.box .caret'), v(20.65), .1, (e, p) => { e.style.opacity = p; });
  move(q('#cursor'), v(21.7), .8, (e, p) => { if (p > 0) { e.style.left = `${400 + 610 * swing(p)}px`; e.style.top = `${550 - 60 * swing(p)}px`; } });
  arrow(s, 'M715 470C760 440 810 440 862 452', v(21.5), .6);
  pop(q('.mic'), v(21.3)); pop(q('.n2'), v(21.6), 1); press(q('#cursor'), v(22.55)); press(q('.mic'), v(22.55)); rise(q('.t2'), v(22.2)); rings(s, 1000, 460, 115, v(22.7), v(27));
  move(q('#cursor'), v(23.6), .4, (e, p) => { if (p > 0) e.style.opacity = 1 - p; });
  pop(q('.svc'), v(24.0)); pop(q('.n3'), v(24.2), 1); voiceBars(q('.sv'), 11, 74); q('.sv').querySelectorAll('i').forEach((i) => { i.style.cssText += 'width:11px;border-radius:0 0 7px 7px'; });
  arrow(s, 'M1138 460C1190 440 1240 450 1312 490', v(24.2), .6);
  arrow(s, 'M1555 715C1540 900 1180 880 980 880C700 880 430 880 420 728', v(26.7), 1.1); rise(q('.t3'), v(27.2));
  type(q('.a'), L('We are all going out for lunch.', 'কাল দুপুরে সবাই মিলে খেতে যাব।'), v(27.6), 1.7);
}

const FIVE = L('I will be there at five.', 'বিকেল পাঁচটায় আসব।');
/* 5. The extension */
{
  const s = scene(`<h1>${L('The Chrome extension', 'Chrome এক্সটেনশন')}</h1>
  <div class="card win" style="${at(150, 280, 990, 640)}"><div class="tabs"><i></i><i></i><i></i></div>
    <div class="bub abs c1" style="${at(50, 100)}">${L('What time are you coming?', 'কয়টায় আসবে?')}</div>
    <div class="field abs" style="${at(50, 420, 890, 170)}border:4px solid #086b53;border-radius:24px;padding:28px 32px;font-size:40px;font-weight:700"><span class="a"></span><i class="caret"></i></div>
    <div class="abs tag" style="${at(846, 372, 72, 50)}background:#08674f;border-top:7px solid #92efc6;border-radius:0 0 16px 16px;display:grid;place-items:center"><svg viewBox="0 0 16 16" width="26" fill="#fff">${ICON.mic.slice(ICON.mic.indexOf('<path'))}</div>
    <div class="abs bub c2" style="right:50px;top:200px;background:#def4e9;border-color:#def4e9">${FIVE}</div></div>
  <div class="here" style="${at(1290, 330)}font-size:46px;font-weight:800;line-height:1.35">${L('Click the mic<br>and talk', 'মাইকে ক্লিক<br>করে কথা বলুন')}</div>
  ${[['chat', 'WhatsApp Web'], ['chat', 'Messenger'], ['mail', 'Gmail'], ['text', L('Any text box', 'যেকোনো টেক্সট বক্স')]].map(([i, n], k) => `<div class="dark chip app" style="${at(1360, 500 + k * 112, 420)}">${ICON[i]}${n}</div>`).join('')}`);
  const q = (c) => s.querySelector(c);
  rise(q('h1'), v(30.6)); pop(q('.win'), v(31)); pop(q('.c1'), v(31.6), 1);
  pop(q('.tag'), v(33.4)); rise(q('.here'), v(33.6)); arrow(s, 'M1330 480C1320 620 1220 690 1088 680', v(33.7), .7, { gone: v(35.2) }); press(q('.tag'), v(34.6), .75);
  type(q('.a'), FIVE, v(35.0), 1.3);
  s.querySelectorAll('.app').forEach((e, i) => { const t = v([35.4, 36.1, 36.7, 37.4][i]); pop(e, t + .15); arrow(s, `M1160 ${640 + i * 26}C1230 ${640 + i * 26} 1260 ${548 + i * 112} 1335 ${548 + i * 112}`, t, .45, { width: 7, quiet: i % 2 }); });
  move(q('.a'), v(37.5), .1, (e, p) => { if (p) e.textContent = ''; }); pop(q('.c2'), v(37.5));
}

/* 6. The desktop app */
{
  const s = scene(`<h1>${L('The desktop app', 'ডেস্কটপ অ্যাপ')}</h1>
  <div class="desk" style="${at(700, 250, 1060, 640)}border-radius:30px;background:linear-gradient(118deg,#bfe6d3,#5fa88d);border:14px solid #062420;overflow:hidden;box-shadow:0 30px 80px #021a1688">
    <div class="abs" style="inset:0 0 auto;height:40px;background:#ffffffb8"></div>
    <div class="abs card" style="${at(110, 190, 812, 460)}border-radius:20px 20px 0 0"><div style="height:52px;background:#e6f0eb;border-radius:20px 20px 0 0"></div><div style="padding:44px 50px;font-size:42px;font-weight:700;line-height:1.55;color:#0c3029"><span class="a"></span><i class="caret"></i></div></div>
    <div class="abs kbar" style="${at(216, 0, 600, 104)}background:#092a24;border-top:8px solid #92efc6;border-radius:0 0 26px 26px;display:flex;gap:24px;align-items:center;padding:0 28px;color:#f4fff9;font-size:30px;font-weight:600"><div class="bars kb" style="align-self:flex-start;gap:7px;width:92px"></div><span class="b" style="white-space:nowrap"></span></div></div>
  ${[['windows', 'Windows'], ['mac', 'Mac'], ['linux', 'Linux']].map(([i, n], k) => `<div class="dark chip os" style="${at(150, 300 + k * 122, 330)}">${ICON[i]}${n}</div>`).join('')}
  <div class="ks" style="${at(150, 770)}display:flex;gap:16px"><kbd style="padding:28px 26px">Alt</kbd><kbd style="padding:28px 26px">Shift</kbd><kbd>K</kbd></div>`);
  const q = (c) => s.querySelector(c);
  rise(q('h1'), v(38.12)); pop(q('.desk'), v(38.35));
  s.querySelectorAll('.os').forEach((e, i) => { const t = v([41.3, 41.9, 42.5][i]); pop(e, t); arrow(s, `M500 ${348 + i * 122}C570 ${348 + i * 122} 600 ${480 + i * 40} 675 ${480 + i * 40}`, t + .2, .45, { width: 7, quiet: i % 2 }); });
  pop(q('.ks'), v(43.5)); s.querySelectorAll('.ks kbd').forEach((k, i) => press(k, v(44.1) + i * .1));
  arrow(s, 'M590 815C660 815 640 800 675 790', v(44.15), .35, { flow: false });
  move(q('.kbar'), v(44.2), .35, (e, p) => { e.style.translate = `0 ${-125 * (1 - ease(p))}px`; });
  voiceBars(q('.kb'), 7, 66); q('.kb').querySelectorAll('i').forEach((i) => { i.style.cssText += 'width:8px;border-radius:0 0 5px 5px'; });
  type(q('.b'), L('see you tomorrow morning', 'আমি কাল সকালে আসব'), v(44.4), .9); type(q('.a'), L('See you tomorrow morning.', 'আমি কাল সকালে আসব।'), v(44.7), 1.0);
}

/* 7. It writes the way you talk. The pairs are checked in test/writing.test.mjs. */
{
  const rows = L([['are you free tomorrow', 'Are you free tomorrow<em>?</em>'], ['cuándo vas a venir', '<em>¿</em>Cuándo vas a venir<em>?</em>'], ['तुम कब आओगे', 'तुम कब आओगे<em>?</em>']],
    [['কাল অফিসে মিটিং আছে', 'কাল <em>office</em>-এ <em>meeting</em> আছে।'], ['আপনি কেমন আছেন', 'আপনি কেমন আছেন<em>?</em>'], ['তুমি কখন আসবে', '<em>Tumi kokhon asbe?</em>']]).map((row, i) => [...row, ...[[46.3, 48.2], [50.0, 51.2], [52.6, 53.2]][i]]);
  const s = scene(`<style>.out em{font-style:normal;color:#0a8a68}</style><h1>${L('It writes the way you talk', 'যেভাবে বলেন, সেভাবেই লেখে')}</h1>
  <div class="hl sub" style="${at(150, 290, 640)}text-align:center;font-weight:700">${L('You say', 'আপনি বলেন')}</div><div class="hr sub" style="${at(1070, 290, 690)}text-align:center;font-weight:700">${L('Kotha types', 'Kotha লেখে')}</div>
  ${rows.map(([a, b], i) => `<div class="dark in" style="${at(150, 360 + i * 185, 640, 140)}display:grid;place-items:center;font-size:44px;font-weight:600">${a}</div><div class="card out" style="${at(1070, 360 + i * 185, 690, 140)}display:grid;place-items:center;font-size:46px;font-weight:800"><span>${b}</span></div>`).join('')}`);
  rise(s.querySelector('h1'), v(46.05)); rise(s.querySelector('.hl'), v(46.2)); rise(s.querySelector('.hr'), v(46.2));
  rows.forEach(([, , a, b], i) => { pop(s.querySelectorAll('.in')[i], v(a)); arrow(s, `M815 ${430 + i * 185}C890 ${405 + i * 185} 970 ${405 + i * 185} 1042 ${428 + i * 185}`, v(b) - .45, .5); pop(s.querySelectorAll('.out')[i], v(b), 1); });
}

/* 8. Languages */
{
  const s = scene(`<div class="n39 mint" style="${at(140, 330)}font:800 360px/1 ${L('Manrope', 'Word')}">${L('39', '৩৯')}</div><div class="nl" style="${at(160, 700)}font-size:74px;font-weight:800">${L('languages', 'ভাষায় চলে')}</div>
  ${LANGS.map(([code, name], i) => `<div class="lang" lang="${code}" dir="auto" style="${at(785 + (i % 4) * 252, 175 + Math.floor(i / 4) * 77)}">${name}</div>`).join('')}`);
  pop(s.querySelector('.n39'), v(54.6)); rise(s.querySelector('.nl'), v(55.0));
  arrow(s, 'M610 500C670 470 710 470 775 500', v(55.0), .5);
  s.querySelectorAll('.lang').forEach((e, i) => { const t = v(55.2) + ((i % 4) + Math.floor(i / 4)) * .085; pop(e, t, 1); if (i % 8 === 0) sound('pop', t); });
}

/* 9. Free, and private */
{
  const s = scene(`<h1>${L('It costs nothing', 'একদম ফ্রি')}</h1>
  ${L([['Price', 'It’s free'], ['Account', 'Not needed'], ['Ads', 'None']], [['টাকা', 'লাগে না'], ['অ্যাকাউন্ট', 'লাগে না'], ['বিজ্ঞাপন', 'নেই']]).map(([a, b], i) => `<div class="dark no" style="${at(150 + i * 555, 290, 500, 230)}text-align:center;padding-top:34px"><div style="font-size:66px;font-weight:800;line-height:1.3;color:#c0d9d1">${a}</div><div class="nb mint" style="font-size:44px;font-weight:800">${b}</div></div>`).join('')}
  ${mic(260, 720, 82)}<div class="p2 dark" style="${at(610, 640, 500, 160)}display:grid;place-items:center;text-align:center;font-size:35px;font-weight:700;line-height:1.35">${L('Your browser’s speech service', 'ব্রাউজারের স্পিচ সার্ভিস')}</div>
  <div class="p3 card" style="${at(1370, 640, 390, 160)}display:grid;place-items:center;font-size:42px;font-weight:800">${L('Your text', 'আপনার লেখা')}</div>
  <div class="p4" style="${at(150, 845, 1610)}text-align:center;font-size:42px;font-weight:800">${L('Kotha never keeps <span class="mint">your voice or your words</span>', 'Kotha কণ্ঠ বা লেখা, <span class="mint">কিছুই জমা রাখে না</span>')}</div>`);
  rise(s.querySelector('h1'), v(57.75));
  [58.0, 58.95, 60.0].forEach((t, i) => {
    const e = s.querySelectorAll('.no')[i]; pop(e, v(t)); rise(e.querySelector('.nb'), v(t) + .35);
    const l = document.createElement('div'); l.style.cssText = 'position:absolute;left:70px;right:70px;top:76px;height:9px;border-radius:9px;background:#ffa88c;transform-origin:left'; e.append(l);
    move(l, v(t) + .3, .35, (x, p) => { x.style.transform = `rotate(-4deg) scaleX(${ease(p)})`; });
  });
  pop(s.querySelector('.mic'), v(61.1)); rings(s, 260, 720, 82, v(61.4)); arrow(s, 'M385 720L580 720', v(61.4), .4); pop(s.querySelector('.p2'), v(61.6), 1); arrow(s, 'M1135 720L1340 720', v(61.95), .4); pop(s.querySelector('.p3'), v(62.2), 1); rise(s.querySelector('.p4'), v(62.6));
}

/* 10. How to begin */
{
  const s = scene(`<h1 style="left:0;width:1920px;text-align:center">${L('Give it a go', 'শুরু করুন এখনই')}</h1>
  <div class="card url" style="${at(410, 290, 1100, 130)}border-radius:65px;display:flex;align-items:center;padding:0 60px;font-size:58px;font-weight:800;letter-spacing:-.02em"><span class="a"></span><i class="caret"></i></div>
  ${[[L('Download', 'ডাউনলোড করুন'), ICON.download], [L('Install', 'ইনস্টল করুন'), ICON.check], [L('Start talking', 'বলা শুরু করুন'), ICON.mic]].map(([t, i], k) => `<div class="mic go" style="${at(355 + k * 510, 590, 190, 190)}">${i.replace('class="ic"', 'class="ic" style="fill:none;stroke-width:2.4"')}</div><div class="gl" style="${at(250 + k * 510, 805, 400)}text-align:center;font-size:44px;font-weight:800">${t}</div>`).join('')}`);
  rise(s.querySelector('h1'), v(65.0)); pop(s.querySelector('.url'), v(65.3)); type(s.querySelector('.a'), 'kotha.softnove.com', v(66.0), 1.6);
  const T = [68.4, 69.3, 70.2].map(v); [...s.querySelectorAll('.go')].forEach((e, i) => { pop(e, T[i]); rise(s.querySelectorAll('.gl')[i], T[i] + .1); });
  arrow(s, 'M700 445C640 500 480 480 453 562', T[0] - .4, .5); arrow(s, 'M570 685L832 685', T[1] - .4, .5); arrow(s, 'M1080 685L1342 685', T[2] - .4, .5); rings(s, 1470, 685, 95, T[2] + .3);
}

/* 11. The end */
{
  const s = scene(`<h1 class="say" style="font-size:92px;left:190px;top:590px">${L('<span class="mint">Kotha.</span> Say it, and it’s written.', 'মুখে বলুন, লেখা হয়ে যাবে।')}</h1><div class="u mint" style="${at(190, 735)}font-size:62px;font-weight:800;letter-spacing:-.02em">kotha.softnove.com</div>
  <div class="pl" style="${at(190, 850)}display:flex;gap:46px;font-weight:700;font-size:36px">${[['windows', 'Windows'], ['mac', 'Mac'], ['linux', 'Linux'], ['chrome', 'Chrome']].map(([i, n]) => `<span style="display:flex;gap:14px;align-items:center">${ICON[i].replace('class="ic"', 'class="ic" width="42" height="42"')}${n}</span>`).join('')}</div>`);
  logo(s, v(71.45), 360, 180, 210, 1);
  rise(s.querySelector('.say'), v(72.6)); rise(s.querySelector('.u'), v(73.6)); rise(s.querySelector('.pl'), v(74.1));
}
