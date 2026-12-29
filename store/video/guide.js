// The guide: how to download Kotha, set it up and use it.
const FOLDER = '<svg viewBox="0 0 24 24" fill="#5fc79d"><path d="M3 5.500A1.500 1.500 0 0 1 4.500 4h4.600l2 2.300h8.400A1.500 1.500 0 0 1 21 7.800v10.700a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 18.500z"/></svg>';
const PACK = '<svg class="ic" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 11v6M9.500 14.500 12 17l2.500-2.500"/></svg>';
const toggle = (cls, x, y) => `<div class="${cls}" style="${at(x, y, 104, 60)}border-radius:30px;background:#7f9a90"><i style="${at(7, 7, 46, 46)}position:absolute;border-radius:50%;background:#fff"></i></div>`;
const flip = (el, t) => { move(el, t, .25, (e, p) => { e.style.background = p > .5 ? '#08674f' : '#7f9a90'; e.firstElementChild.style.translate = `${44 * ease(p)}px`; }); sound('click', t); };

/* 1. Three steps */
{
  const s = scene(`<h1 style="font-size:104px;left:0;width:1920px;text-align:center;top:190px">${L('Let’s set up Kotha', 'চলুন, Kotha চালু করি')}</h1>
  ${[[L('Download', 'ডাউনলোড'), ICON.download], [L('Install', 'ইনস্টল'), ICON.check], [L('Start talking', 'কথা বলুন'), ICON.mic]].map(([t, i], k) => `<div class="mic go" style="${at(355 + k * 510, 480, 190, 190)}">${i.replace('class="ic"', 'class="ic" style="fill:none;stroke-width:2.4"')}</div><div class="gl lbl" style="${at(250 + k * 510, 705, 400)}font-size:46px;font-weight:800">${t}</div>`).join('')}`);
  rise(s.querySelector('h1'), .2);
  const T = [S(0, 1) - .7, S(0, 1) - .1, S(0, 1) + .5]; s.querySelectorAll('.go').forEach((e, i) => { pop(e, T[i]); rise(s.querySelectorAll('.gl')[i], T[i] + .1); });
  arrow(s, 'M570 575L832 575', T[1] - .3, .4); arrow(s, 'M1080 575L1342 575', T[2] - .3, .4); rings(s, 1470, 575, 95, T[2] + .3);
}

/* 2. Download */
{
  const s = scene(`<h1>${L('Download it', 'ডাউনলোড করুন')}</h1><div class="step" style="${at(60, 158)}">${num(1)}</div>
  <div class="card win" style="${at(150, 290, 1020, 620)}"><div class="tabs"><i></i><i></i><i></i></div>
    <div class="abs" style="${at(40, 82, 940, 70)}border-radius:35px;background:#eef5f1;padding:0 34px;display:flex;align-items:center;font-size:34px;font-weight:700"><span class="a"></span><i class="caret"></i></div>
    <div class="abs web" style="${at(40, 175, 940, 405)}border-radius:20px;background:linear-gradient(118deg,#12946c,#003d36);color:#f4fff9;padding:64px 60px"><div style="display:flex;align-items:center;gap:20px;font-size:62px;font-weight:800;letter-spacing:-.03em"><img src="${KOTHA}" width="84">Kotha</div><div class="btn dl" style="position:absolute;left:60px;top:215px;width:640px;height:110px;background:#9df6cc;color:#073328;font-size:38px;grid-auto-flow:column;gap:18px;padding:0 34px">${ICON.download.replace('class="ic"', 'class="ic" width="42" style="stroke-width:2.6"')}<span>${L('Download for Windows', 'Windows-এর জন্য ডাউনলোড')}</span></div></div></div>
  ${[['windows', 'Windows'], ['mac', 'Mac'], ['linux', 'Linux']].map(([i, n], k) => `<div class="dark chip os" style="${at(1370, 300 + k * 118, 390)}border:4px solid transparent">${ICON[i]}${n}</div>`).join('')}
  <div class="card file f" style="${at(1250, 735, 510, 130)}">${PACK}Kotha-windows.exe</div>`), q = shot(s), t = S(1);
  rise(q('h1'), t - .7); pop(q('.step'), t - .7, 1); pop(q('.win'), t - .5); type(q('.a'), 'kotha.softnove.com', t + .4, 1.3); rise(q('.web'), t + 1.8); pop(q('.dl'), t + 2.1, 1);
  const c = F(1) - .25; pointer(s, [[c - 1, 1000, 860], [c, 460, 735, 1]]); press(q('.dl'), c, .94);
  s.querySelectorAll('.os').forEach((e, i) => { pop(e, S(1, 1) + i * .15, i > 0); });
  arrow(s, 'M1190 480C1240 440 1280 380 1345 350', S(1, 1) + .3, .5); move(s.querySelector('.os'), S(1, 1) + .9, .3, (e, p) => { e.style.borderColor = p > .1 ? '#92efc6' : 'transparent'; });
  arrow(s, 'M1500 655L1500 712', S(1, 2) - .1, .3); pop(q('.f'), S(1, 2) + .1);
}

/* 3. Windows */
{
  const s = scene(`<h1 style="display:flex;gap:28px;align-items:center">${ICON.windows.replace('class="ic"', 'class="ic mint" width="84"')}Windows</h1>
  <div class="card file f" style="${at(150, 500, 510, 150)}">${PACK}Kotha-windows.exe</div>
  <div class="blue" style="${at(850, 270, 910, 560)}background:#1267ad;box-shadow:0 30px 80px #021a1688;padding:54px 60px;font-size:36px;line-height:1.5"><div style="font-size:54px;font-weight:700;line-height:1.25">Windows protected your PC</div>
    <div style="margin-top:26px;color:#dcecfa">Microsoft Defender SmartScreen prevented an unrecognized app from starting.</div><div class="more abs" style="${at(60, 300)}text-decoration:underline;font-weight:700;font-size:40px">More info</div>
    <div class="who abs" style="${at(60, 300)}font-size:36px;line-height:1.6">App: Kotha-windows.exe<br>Publisher: Unknown publisher</div><div class="btn run abs" style="${at(500, 445, 170, 76)}width:350px;border-radius:0;background:#fff;color:#0b4a80;font-size:36px">Run anyway</div></div>
  <div class="why sub lbl" style="${at(850, 855, 910)}font-size:36px">${L('No paid certificate yet, that’s all', 'পেইড সার্টিফিকেট নেই, শুধু তাই')}</div>`), q = shot(s), t = S(2);
  rise(q('h1'), t - .7); pop(q('.f'), t - .3); press(q('.f'), t + .8, .94); arrow(s, 'M685 575C740 545 775 545 825 560', t + 1, .4); pop(q('.blue'), S(2, 1) - .1);
  const a = S(2, 1) + (F(2, 1) - S(2, 1)) * L(.62, .56), b = F(2, 1) - .3;
  pointer(s, [[t + .1, 560, 800], [t + .8, 420, 600, 1], [a, 1010, 610, 1], [b, 1540, 760, 1]]);
  sound('click', a); move(q('.more'), a, .2, (e, p) => { e.style.opacity = 1 - p; }); move(q('.who'), a + .1, .3, (e, p) => { e.style.opacity = p; }); move(q('.run'), a + .1, .3, (e, p) => { e.style.opacity = p; });
  press(q('.run'), b, .93); rise(q('.why'), S(2, 2));
}

/* 4. Mac */
{
  const s = scene(`<h1 style="display:flex;gap:28px;align-items:center">${ICON.mac.replace('class="ic"', 'class="ic mint" width="84"')}Mac</h1>
  <div class="card win" style="${at(150, 300, 760, 480)}"><div class="tabs"><i></i><i></i><i></i></div>
    <img class="icon drag abs" src="${KOTHA}" width="190" style="left:90px;top:140px;z-index:3"><div class="abs lbl" style="${at(65, 350, 240)}">Kotha</div>
    <div class="abs" style="${at(450, 130, 220)}">${FOLDER}</div><div class="abs lbl" style="${at(410, 350, 300)}">Applications</div></div>
  <div class="card pane" style="${at(1010, 300, 750, 480)}padding:36px 44px;font-size:34px"><div class="s1" style="font-weight:800;font-size:40px">System Settings</div>
    <div class="s2" style="margin-top:20px;height:92px;border-radius:18px;background:#def4e9;display:flex;align-items:center;padding:0 28px;font-weight:800;font-size:38px">Privacy &amp; Security</div>
    <div class="s3" style="position:relative;margin-top:28px;border:3px solid #dae6e1;border-radius:18px;padding:22px 28px;height:206px;color:#49635c;line-height:1.4">“Kotha” was blocked to protect your Mac.<div class="btn oa abs" style="right:28px;top:112px;width:300px;height:72px;font-size:34px;border-radius:14px">Open Anyway</div></div></div>`), q = shot(s), t = S(3), d = F(3) - S(3);
  rise(q('h1'), t - .7); pop(q('.win'), t - .5); const from = t + d * .25, to = t + d * .55;
  arrow(s, 'M455 560C490 535 530 535 575 552', from - .5, .4, { gone: from + .6 });
  move(q('.drag'), from, to - from, (e, p) => { const k = swing(p); e.style.translate = `${365 * k}px ${-40 * Math.sin(k * Math.PI) + 14 * k}px`; e.style.scale = 1 - .42 * k; });
  pointer(s, [[from - .5, 520, 740], [from, 350, 540, 1], [to, 715, 545, 1]]); sound('pop', to);
  const u = S(3, 1), g = F(3, 1) - u; pop(q('.pane'), u - .1); arrow(s, 'M930 540C950 525 965 525 988 530', u - .3, .3, { flow: false });
  rise(q('.s1'), u + g * .2); rise(q('.s2'), u + g * .42); rise(q('.s3'), u + g * .62); press(q('.oa'), F(3, 1) - .25, .92); sound('pop', u + g * .62);
}

/* 5. Linux */
{
  const s = scene(`<h1 style="display:flex;gap:28px;align-items:center">${ICON.linux.replace('class="ic"', 'class="ic mint" width="84"')}Linux</h1>
  <div class="card win" style="${at(150, 330, 700, 440)}"><div class="tabs"><i></i><i></i><i></i></div><img class="icon abs" src="${KOTHA}" width="150" style="left:50px;top:110px"><div class="abs" style="${at(230, 112)}font-size:50px;font-weight:800;line-height:1.3">Kotha<div style="font-size:31px;color:#49635c;font-weight:600">Kotha-linux.deb</div></div><div class="btn in abs" style="${at(50, 310, 600, 92)}font-size:40px">Install</div></div>
  <div class="card ask" style="${at(1010, 330, 750, 440)}padding:44px 48px"><div style="font-size:46px;font-weight:800">Remote Desktop</div><div class="abs" style="${at(48, 164, 520)}font-size:38px;font-weight:700">Allow Remote Interaction</div>${toggle('tg abs', 598, 160)}<div class="btn sh abs" style="right:48px;top:310px;width:280px;height:92px;font-size:40px">Share</div></div>
  <div class="then lbl mint" style="${at(1010, 805, 750)}font-size:42px;font-weight:800">${L('Now Kotha can type', 'এবার Kotha লিখতে পারবে')}</div>`), q = shot(s), t = S(4), u = S(4, 1), g = F(4, 1) - u;
  rise(q('h1'), t - .7); pop(q('.win'), t - .4); press(q('.in'), F(4) - .25, .94); arrow(s, 'M872 550C910 525 945 525 988 540', u - .3, .4); pop(q('.ask'), u);
  const a = u + g * .42, b = u + g * .6; flip(q('.tg'), a); press(q('.sh'), b, .93); rise(q('.then'), u + g * .74);
  pointer(s, [[t, 800, 850], [F(4) - .25, 520, 700, 1], [a, 1665, 530, 1], [b, 1590, 695, 1]]);
}

/* 6. The first window */
{
  const s = scene(`<h1>${L('The first time you open it', 'প্রথমবার খুললে')}</h1><div class="step" style="${at(60, 158)}">${num(2)}</div>
  <div class="card w" style="${at(260, 290, 1400, 610)}overflow:hidden"><div class="abs" style="${at(0, 0, 440, 610)}background:linear-gradient(150deg,#0f7d5f,#003d36 75%);color:#f4fff9;padding:56px 44px"><div style="display:flex;align-items:center;gap:14px;font-size:38px;font-weight:800"><img class="icon" src="${KOTHA}" width="66">Kotha</div><div style="font-size:64px;font-weight:800;line-height:1.1;letter-spacing:-.04em;margin-top:44px">Set it up once</div></div>
  ${[['Google Chrome', 'Get Chrome'], ['Microphone', 'Allow'], ['Typing in your apps', 'Allow']].map(([a, b], i) => `<div class="row abs" style="${at(490, 40 + i * 138, 860, 138)}border-bottom:3px solid #dae6e1"><div class="abs hole" style="${at(0, 38, 60, 60)}border:4px dashed #9db8ae;border-radius:50%"></div><div class="mk abs" style="${at(0, 38, 60, 60)}border-radius:50%;background:#08674f;color:#fff;display:grid;place-items:center">${TICK}</div><div class="abs" style="${at(94, 38)}font-size:42px;font-weight:800">${a}</div><div class="btn bt abs" style="right:0;top:32px;width:210px;height:74px;font-size:34px">${b}</div><div class="ok abs" style="right:0;top:40px;font-size:36px;font-weight:800;color:#086b53">${i ? 'Allowed' : 'Ready'}</div></div>`).join('')}
  <div class="btn dn abs" style="right:50px;top:492px;width:240px;height:84px;font-size:38px">Done</div></div>`), q = shot(s), t = S(5), a = S(5, 1);
  rise(q('h1'), t - .7); pop(q('.step'), t - .7, 1); pop(q('.w'), t - .4);
  const T = [t + 1.2, a + .35, a + .95], done = F(5, 2) - .1;
  s.querySelectorAll('.row').forEach((e, i) => { pop(e.querySelector('.mk'), T[i] + .1); move(e.querySelector('.bt'), T[i], .2, (x, p) => { x.style.opacity = i ? 1 - p : 0; }); move(e.querySelector('.ok'), T[i] + .15, .2, (x, p) => { x.style.opacity = p; }); });
  pointer(s, [[a - .7, 1200, 860], [T[1], 1525, 545, 1], [T[2], 1525, 683, 1], [done, 1515, 835, 1]]); press(q('.dn'), done, .92);
}

/* 7. Use it */
{
  const said = L('Running late, start without me.', 'একটু দেরি হবে, আপনারা শুরু করুন।');
  const s = scene(`<h1>${L('Now, use it', 'এবার ব্যবহার করুন')}</h1><div class="step" style="${at(60, 158)}">${num(3)}</div>
  <div class="desk" style="${at(700, 270, 1060, 630)}border-radius:30px;background:linear-gradient(118deg,#bfe6d3,#5fa88d);border:14px solid #062420;overflow:hidden;box-shadow:0 30px 80px #021a1688">
    <div class="abs" style="inset:0 0 auto;height:40px;background:#ffffffb8"></div>
    <div class="abs card" style="${at(90, 190, 852, 450)}border-radius:20px 20px 0 0"><div style="height:52px;background:#e6f0eb;border-radius:20px 20px 0 0"></div><div style="padding:44px 46px;font-size:42px;font-weight:700;line-height:1.55"><span class="a"></span><i class="caret"></i></div></div>
    <div class="abs kbar" style="${at(196, 0, 640, 104)}background:#092a24;border-top:8px solid #92efc6;border-radius:0 0 26px 26px;display:flex;gap:24px;align-items:center;padding:0 28px;font-size:29px;font-weight:600"><div class="bars kb" style="align-self:flex-start;gap:7px;width:92px;flex:none"></div><span class="b" style="white-space:nowrap"></span></div></div>
  <div class="k1" style="${at(150, 330)}display:flex;gap:16px"><kbd style="padding:28px 26px">Alt</kbd><kbd style="padding:28px 26px">Shift</kbd><kbd>K</kbd></div>
  <div class="k2" style="${at(150, 500)}display:flex;gap:16px;align-items:center"><kbd>⌥</kbd><kbd>⇧</kbd><kbd>K</kbd><b style="font-size:38px;margin-left:12px">Mac</b></div>
  <div class="k3" style="${at(150, 740)}display:flex;gap:26px;align-items:center"><kbd>Esc</kbd><b style="font-size:40px">${L('to stop', 'চাপলে থামবে')}</b></div>`), q = shot(s), t = S(6), k = S(6, 1), g = F(6, 1) - k, u = S(6, 2), x = F(6, 3) - (F(6, 3) - S(6, 3)) * L(.55, .4);
  rise(q('h1'), t - .7); pop(q('.step'), t - .7, 1); pop(q('.desk'), t - .3);
  pointer(s, [[F(6) - 1.2, 1500, 860], [F(6) - .2, 880, 590, 1]]); sound('click', F(6) - .2); move(q('.desk .caret'), F(6) - .2, .1, (e, p) => { e.style.opacity = p; });
  pop(q('.k1'), k - .3); const keys = [0, .18, .34].map((d) => k + d * g); s.querySelectorAll('.k1 kbd').forEach((e, i) => press(e, keys[i]));
  arrow(s, 'M525 385C590 360 630 340 678 325', k + g * .4, .4, { flow: false }); pop(q('.k2'), k + g * .5); s.querySelectorAll('.k2 kbd').forEach((e, i) => press(e, k + g * (.62 + i * .12)));
  move(q('.kbar'), 0, 1e9, (e, _, now) => { const p = ease(clamp((now - k - g * .42) / .35)) - ease(clamp((now - x - .2) / .35)); e.style.translate = `0 ${-125 * (1 - p)}px`; });
  voiceBars(q('.kb'), 7, 66); q('.kb').querySelectorAll('i').forEach((i) => { i.style.cssText += 'width:8px;border-radius:0 0 5px 5px'; });
  type(q('.b'), said, u, .9); type(q('.a'), said, u + .3, 1); pop(q('.k3'), S(6, 3) - .3); press(q('.k3 kbd'), x);
}

/* 8. Language and shortcut */
{
  const s = scene(`<h1>${L('Make it yours', 'নিজের মতো করে নিন')}</h1>
  <div style="${at(150, 300, 330, 330)}"><img class="icon ico" src="${KOTHA}" width="330"></div><div class="lbl il" style="${at(115, 660, 400)}font-size:42px;font-weight:800">${L('The Kotha icon', 'Kotha-র আইকন')}</div>
  <div class="card w" style="${at(800, 280, 960, 600)}overflow:hidden"><div class="abs" style="${at(0, 0, 290, 600)}background:linear-gradient(150deg,#0f7d5f,#003d36 75%);color:#d5f3e5;padding:46px 24px;font-size:32px;font-weight:700"><div class="tab" style="background:#92efc6;color:#0c3029;border-radius:16px;padding:14px 24px">Settings</div>${['Permissions', 'Help', 'About'].map((x) => `<div style="padding:16px 24px">${x}</div>`).join('')}</div>
    <div class="abs" style="${at(340, 40)}font-size:50px;font-weight:800">Settings</div>
    <div class="abs r1" style="${at(340, 145, 570, 170)}border-bottom:3px solid #dae6e1;font-size:40px;font-weight:800">Language<div class="abs sel" style="${at(250, -8, 320, 80)}border:3px solid #9db8ae;border-radius:18px;display:flex;align-items:center;padding:0 26px;font-weight:700;font-size:36px"><span class="a"></span></div></div>
    <div class="abs r2" style="${at(340, 330, 570, 200)}font-size:40px;font-weight:800">Shortcut<div style="display:flex;gap:12px;margin-top:22px">${['Ctrl', 'Alt', 'J'].map((x) => `<kbd class="nk" style="padding:20px 24px;font-size:32px">${x}</kbd>`).join('')}</div></div></div>`), q = shot(s), t = S(7), u = S(7, 1);
  rise(q('h1'), t - .7); pop(q('.ico'), t); rise(q('.il'), t + .2);
  const c = u + .1; pointer(s, [[c - 1.1, 640, 820], [c, 330, 480, 1]]); press(q('.ico'), c, .92); arrow(s, 'M510 470C600 420 690 420 775 460', c + .05, .35); pop(q('.w'), c + .25);
  move(q('.a'), 0, 1e9, (e, _, now) => { e.textContent = now < c + .9 ? L('English', 'বাংলা') : L('Español', 'English'); }); sound('click', c + .9); s.querySelectorAll('.nk').forEach((e, i) => pop(e, c + 1.1 + i * .12, i));
}

/* 9. Chrome */
{
  const box = (i, title) => `<div class="card c${i}" style="${at(150 + (i % 2) * 830, 275 + Math.floor(i / 2) * 330, 780, 300)}padding:30px 40px 30px 120px"><div class="step abs" style="${at(32, 30)}">${num(i + 1)}</div><div class="big">${title}</div>`;
  const s = scene(`<h1 style="display:flex;gap:28px;align-items:center;top:120px">${ICON.chrome.replace('class="ic"', 'class="ic mint" width="84"')}${L('Only in Chrome', 'শুধু Chrome-এ')}</h1>
  ${box(0, L('Unzip the file', 'ফাইলটা আনজিপ করুন'))}<div class="abs file" style="${at(84, 130, 300, 110)}">${PACK}kotha.zip</div><div class="fo abs" style="${at(560, 105, 150)}">${FOLDER}</div></div>
  ${box(1, L('Turn on Developer mode', 'Developer mode চালু করুন'))}<div class="abs mono" style="${at(120, 118, 600, 64)}background:#eef5f1;border-radius:32px;padding:4px 28px;font-size:33px">chrome://extensions</div><div class="abs" style="${at(120, 212)}font-size:36px;font-weight:700">Developer mode</div>${toggle('tg abs', 460, 210)}</div>
  ${box(2, L('Pick the folder', 'ফোল্ডারটা দেখিয়ে দিন'))}<div class="btn lu abs" style="${at(120, 140, 360, 96)}font-size:38px">Load unpacked</div><div class="f2 abs" style="${at(560, 105, 150)}">${FOLDER}</div></div>
  ${box(3, L('Allow the microphone', 'মাইক্রোফোনের অনুমতি দিন'))}<div class="btn am abs" style="${at(120, 140, 440, 96)}font-size:38px">Allow microphone</div></div>`), q = shot(s), t = S(8);
  rise(q('h1'), t - .7);
  const T = [0, 1, 2, 3].map((j) => S(8, j)); T.forEach((x, i) => pop(q(`.c${i}`), x + (i ? -.15 : .7)));
  const z = F(8) - .3, d = F(8, 1) - .3, l = T[2] + .65, p = T[2] + (F(8, 2) - T[2]) * .75, m = F(8, 3) - .3;
  arrow(s, 'M545 460C590 435 640 435 690 450', z - .3, .35); pop(q('.fo'), z); flip(q('.tg'), d); press(q('.lu'), l, .94); pop(q('.f2'), p); arrow(s, 'M650 795C670 780 680 780 700 785', p - .2, .2, { flow: false, quiet: 1 }); press(q('.am'), m, .94);
  pointer(s, [[d - 1, 1700, 680], [d, 1500, 515, 1], [l, 470, 800, 1], [p, 790, 790, 1], [m, 1320, 800, 1]]);
}

/* 10. The mic on every text box */
{
  const said = L('Sounds good, see you there.', 'ঠিক আছে, ওখানে দেখা হবে।');
  const s = scene(`<h1>${L('Look for the little mic', 'ছোট্ট মাইকটা খুঁজুন')}</h1>
  <div class="card win" style="${at(150, 300, 1050, 580)}"><div class="tabs"><i></i><i></i><i></i></div><div class="bub abs" style="${at(50, 110)}">${L('Coffee at four?', 'চারটায় কফি?')}</div>
    <div class="abs" style="${at(50, 350, 950, 170)}border:4px solid #086b53;border-radius:24px;padding:28px 32px;font-size:42px;font-weight:700"><span class="a"></span><i class="caret"></i></div>
    <div class="abs tag" style="${at(886, 300, 82, 54)}background:#08674f;border-top:7px solid #92efc6;border-radius:0 0 16px 16px;display:grid;place-items:center"><svg viewBox="0 0 16 16" width="28" fill="#fff">${ICON.mic.slice(ICON.mic.indexOf('<path'))}</div></div>
  <div class="o1 big" style="${at(1330, 330)}">${L('Click it and talk', 'ক্লিক করে বলুন')}</div><div class="o2 big sub" style="${at(1330, 540)}">${L('or press twice', 'অথবা দুবার চাপুন')}</div>
  <div class="ks" style="${at(1330, 630)}display:flex;gap:20px"><kbd>Ctrl</kbd><kbd>Ctrl</kbd></div>`), q = shot(s), t = S(9), u = S(9, 1), g = F(9, 1) - u;
  rise(q('h1'), t - .7); pop(q('.win'), t - .5); pop(q('.tag'), t + .7); arrow(s, 'M1310 420C1270 470 1210 590 1138 618', t + .9, .5, { gone: u + 1.2 });
  rise(q('.o1'), u - .1); pointer(s, [[u - .7, 1000, 940], [u + .3, 1075, 625, 1]]); press(q('.tag'), u + .3, .75); type(q('.a'), said, u + .6, 1.1);
  rise(q('.o2'), u + g * .5); pop(q('.ks'), u + g * .5, 1); s.querySelectorAll('.ks kbd').forEach((e, i) => press(e, F(9, 1) - .4 + i * .28));
}

/* 11. Help */
{
  const s = scene(`<h1>${L('Something not working?', 'কোনো সমস্যা?')}</h1>
  <div class="card url" style="${at(150, 300, 1010, 120)}border-radius:60px;display:flex;align-items:center;padding:0 54px;font-size:50px;font-weight:800;letter-spacing:-.02em"><span class="a"></span><i class="caret"></i></div>
  ${[['windows', 'Windows'], ['mac', 'Mac'], ['linux', 'Linux'], ['chrome', 'Chrome']].map(([i, n], k) => `<div class="dark chip hp" style="${at(150 + (k % 2) * 520, 480 + Math.floor(k / 2) * 190, 490, 150)}font-size:46px">${ICON[i]}${n}</div>`).join('')}
  <div class="mic ok" style="${at(1360, 440, 280, 280)}">${TICK}</div><div class="lbl fx" style="${at(1250, 755, 500)}font-size:46px;font-weight:800">${L('A fix for each one', 'সবগুলোর সমাধান আছে')}</div>`), q = shot(s), t = S(10);
  rise(q('h1'), t - .7); pop(q('.url'), t - .3); type(q('.a'), 'kotha.softnove.com/help', t, 1.1); s.querySelectorAll('.hp').forEach((e, i) => pop(e, t + .6 + i * .16, i % 2));
  arrow(s, 'M1185 580C1240 560 1280 560 1335 575', t + 1.4, .4); pop(q('.ok'), t + 1.7); rise(q('.fx'), t + 1.9);
}

/* 12. The end */
{
  const s = scene(`<h1 class="say" style="font-size:92px;left:190px;top:590px">${L('<span class="mint">Kotha.</span> Say it, and it’s written.', 'মুখে বলুন, লেখা হয়ে যাবে।')}</h1><div class="u mint" style="${at(190, 735)}font-size:62px;font-weight:800;letter-spacing:-.02em">kotha.softnove.com</div>`);
  logo(s, S(11) - .5, 360, 180, 210, 1); rise(s.querySelector('.say'), S(11, 1)); rise(s.querySelector('.u'), F(11, 2) + .2);
}
