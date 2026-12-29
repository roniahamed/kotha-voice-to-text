// For developers: use Kotha at work, change it, and send the change.
const REPO = 'github.com/roniahamed/kotha-voice-to-text';
const FORK = '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9M12 12v3"/></svg>';
const PULL = '<svg class="ic" viewBox="0 0 24 24"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7M6 9v12"/></svg>';
const TEST = '<svg class="ic" viewBox="0 0 24 24"><path d="M4 17l6-6-6-6M12 19h8"/></svg>';
const bar = '<div class="abs kbar" style="left:50%;top:0;margin-left:-360px;width:720px;height:104px;background:#092a24;border-top:8px solid #92efc6;border-radius:0 0 26px 26px;display:flex;gap:24px;align-items:center;padding:0 28px;font-size:30px;font-weight:600;z-index:5"><div class="bars kb" style="align-self:flex-start;gap:7px;width:92px;flex:none"></div><span class="b" style="white-space:nowrap"></span></div>';

/* 1. Code is not the only thing you type */
{
  const code = 'function greet(name) {\n  return `Hello, ${name}`;\n}\n\nexport default greet;';
  const s = scene(`<h1 style="font-size:104px">${L('Hey, developers!', 'ডেভেলপার ভাই ও বোনেরা!')}</h1>
  <div class="term" style="${at(150, 340, 860, 500)}"><span class="a"></span><s>▌</s></div>
  ${L(['Commit messages', 'Pull requests', 'Docs', 'AI prompts'], ['Commit message', 'Pull request', 'Documentation', 'AI prompt']).map((x, i) => `<div class="card file f" style="${at(1130, 340 + i * 129, 630, 113)}"><svg class="ic" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h9"/></svg>${x}</div>`).join('')}`), q = shot(s);
  rise(q('h1'), .15); pop(q('.term'), .5, 1); type(q('.a'), code, .9, F(0, 1) - .7); for (let t = 1; t < F(0, 1); t += .15) sound('click', t);
  s.querySelectorAll('.f').forEach((e, i) => pop(e, S(0, 2) + i * .3));
}

/* 2. The name */
{
  const s = scene(`<h1 class="say" style="font-size:96px;left:190px;top:690px">${L('Voice typing. <span class="mint">Free and open source.</span>', 'ভয়েস টাইপিং। <span class="mint">ফ্রি, ওপেন সোর্স।</span>')}</h1>`);
  logo(s, S(1) - .5, 440, 180, 250, 1); rise(s.querySelector('.say'), S(1, 1) - .1);
}

/* 3. Use it at work */
{
  const said = 'Fix the login redirect';
  const s = scene(`<h1 style="top:170px">${L('Just say it', 'মুখে বলুন')}</h1>${bar}
  <div class="term" style="${at(150, 330, 1010, 330)}"><s>$</s> git commit -m "<span class="a"></span>"</div>
  ${L(['Commit messages', 'Pull requests', 'Docs', 'AI prompts'], ['Commit message', 'Pull request', 'Documentation', 'AI prompt']).map((x, i) => `<div class="dark chip c" style="${at(1290, 330 + i * 122, 470)}font-size:40px"><span class="mic" style="width:52px;height:52px;flex:none;box-shadow:none">${ICON.mic}</span>${x}</div>`).join('')}
  <div class="wh" style="${at(150, 715, 1010)}font-size:46px;font-weight:800;line-height:1.4">${L('In your terminal, your editor, your browser:<br><span class="mint">wherever your cursor is</span>', 'টার্মিনাল, এডিটর, ব্রাউজার:<br><span class="mint">কার্সর যেখানে, লেখা সেখানে</span>')}</div>`), q = shot(s), t = S(2), g = F(2) - t;
  rise(q('h1'), t - .7); pop(q('.term'), t - .5, 1); s.querySelectorAll('.c').forEach((e, i) => pop(e, t + g * [0, .24, .47, .66][i]));
  const u = S(2, 1); move(q('.kbar'), u - .5, .35, (e, p) => { e.style.translate = `0 ${-125 * (1 - ease(p))}px`; });
  voiceBars(q('.kb'), 7, 66); q('.kb').querySelectorAll('i').forEach((i) => { i.style.cssText += 'width:8px;border-radius:0 0 5px 5px'; });
  type(q('.b'), said, u - .2, .9); arrow(s, 'M960 125C960 210 800 260 780 395', u + .1, .5, { gone: S(2, 2) + 1.6 }); type(q('.a'), said, u + .4, 1); rise(q('.wh'), S(2, 2) - .1);
}

/* 4. The licence */
{
  const s = scene(`<h1>${L('The code is yours to use', 'কোড আপনিও ব্যবহার করুন')}</h1>
  <div class="card lic" style="${at(150, 330, 600, 500)}display:grid;place-content:center;text-align:center;gap:14px"><div style="font-size:190px;font-weight:800;letter-spacing:-.05em;line-height:1;color:#08674f">MIT</div><div style="font-size:46px;font-weight:700">${L('licence', 'লাইসেন্স')}</div></div>
  ${L(['Change it', 'Share it', 'Put it in your product'], ['বদলান', 'শেয়ার করুন', 'নিজের প্রোডাক্টে বসান']).map((x, i) => `<div class="dark r" style="${at(990, 330 + i * 175, 770, 150)}display:flex;align-items:center;gap:36px;padding:0 44px;font-size:52px;font-weight:800"><span class="mic" style="width:76px;height:76px;flex:none;box-shadow:none">${TICK}</span>${x}</div>`).join('')}`), q = shot(s), t = S(3);
  rise(q('h1'), t - .6); pop(q('.lic'), t + (F(3) - t) * .5);
  [S(3, 1) - .1, S(3, 1) + (F(3, 1) - S(3, 1)) * .5, S(3, 2)].forEach((x, i) => { arrow(s, `M775 ${540 + i * 40}C850 ${540 + i * 40} 890 ${405 + i * 175} 965 ${405 + i * 175}`, x - .3, .4, { quiet: i }); pop(s.querySelectorAll('.r')[i], x); });
}

/* 5. Run it */
{
  const s = scene(`<h1>${L('Running in a minute', 'এক মিনিটেই চালু')}</h1>
  <div class="term" style="${at(150, 310, 1610, 230)}"><s>$</s> <span class="a"></span><s>▌</s></div>
  <div class="card ex" style="${at(150, 600, 780, 280)}"><div class="abs mono" style="${at(44, 36, 690, 66)}background:#eef5f1;border-radius:33px;padding:5px 30px;font-size:34px">chrome://extensions</div><div class="btn lu abs" style="${at(44, 146, 350, 92)}font-size:38px">Load unpacked</div><div class="fd mono abs" style="${at(430, 164)}font-size:36px;color:#08674f">extension/</div></div>
  <div class="card on" style="${at(1130, 600, 630, 280)}display:flex;align-items:center;gap:36px;padding:0 50px"><img class="icon" src="${KOTHA}" width="140"><div style="font-size:54px;font-weight:800;line-height:1.3">Kotha<div style="font-size:36px;color:#08674f">${L('Running', 'চালু')}</div></div><div class="mic abs" style="right:44px;top:98px;width:84px;height:84px;box-shadow:none">${TICK}</div></div>
  <div class="nb mint" style="${at(1130, 158, 630)}text-align:right;font-size:44px;font-weight:800">${L('No build step', 'build লাগে না')}</div>`), q = shot(s), t = S(4), u = S(4, 2);
  rise(q('h1'), t - .7); pop(q('.term'), t - .4); rise(q('.nb'), t + (F(4) - t) * .55); type(q('.a'), `git clone https://${REPO}`, S(4, 1) - .1, 1);
  arrow(s, 'M540 545L540 588', u - .35, .3, { flow: false }); pop(q('.ex'), u - .15); press(q('.lu'), u + .6, .94); rise(q('.fd'), u + .8); arrow(s, 'M955 740C1000 720 1055 720 1105 735', S(4, 3) - .4, .35); pop(q('.on'), S(4, 3) - .1);
}

/* 6. What is inside */
{
  const rows = [['extension/', ''], ['  writing.js', L('Punctuation, for each language', 'প্রতিটা ভাষার দাঁড়ি-কমা')], ['  english-words.js', L('English words Kotha knows', 'কথা যেসব ইংরেজি শব্দ চেনে')], ['desktop/', L('The app for Windows, Mac and Linux', 'Windows, Mac ও Linux-এর অ্যাপ')]];
  const s = scene(`<h1>${L('What’s inside', 'ভেতরে যা আছে')}</h1>
  <div class="term" style="${at(150, 300, 700, 560)}"></div>${rows.map(([f, d], i) => `<div class="mono fl" style="${at(180, 390 + i * 112, 640, 88)}white-space:pre;font-size:40px;border-radius:16px;padding:12px 22px">${f}</div>${d ? `<div class="card d" style="${at(1010, 385 + i * 112, 750, 98)}display:flex;align-items:center;padding:0 36px;font-size:37px;font-weight:800">${d}</div>` : ''}`).join('')}`), q = shot(s), t = S(5);
  rise(q('h1'), t - .7); pop(q('.term'), t - .5); const files = s.querySelectorAll('.fl'); files.forEach((e, i) => rise(e, t - .2 + i * .12));
  [1, 2, 3].forEach((i, k) => { const x = S(5, i), end = i < 3 ? S(5, i + 1) - .1 : 1e9; move(files[i], 0, 1e9, (e, _, now) => { const on = now > x && now < end; e.style.background = on ? '#9df6cc' : 'transparent'; e.style.color = on ? '#073328' : '#f4fff9'; }); arrow(s, `M835 ${434 + i * 112}L985 ${434 + i * 112}`, x + .1, .35, { gone: end }); pop(s.querySelectorAll('.d')[k], x + .3, 1); });
}

/* 7. Small first changes */
{
  const s = scene(`<h1>${L('Start small', 'ছোট কিছু দিয়ে শুরু')}</h1>
  <div class="term d1" style="${at(150, 290, 780, 290)}"><span class="sub">english-words.js</span>
<s>+</s> <span class="a"></span></div>
  <div class="term d2" style="${at(980, 290, 780, 290)}"><span class="sub">writing.js</span>
<s>+</s> <span class="b"></span></div>
  <div class="card rp" style="${at(150, 630, 1610, 260)}"><div class="abs" style="${at(50, 38)}font-size:44px;font-weight:800">${L('No code? Tell us what went wrong', 'কোড ছাড়াই: কী ভুল হলো, জানান')}</div>
    <div class="abs" style="${at(50, 128, 1130, 92)}border:3px solid #9db8ae;border-radius:18px;display:flex;align-items:center;padding:0 30px;font-size:36px;font-weight:600"><span class="c"></span><i class="caret"></i></div><div class="btn sd abs" style="${at(1230, 128, 330, 92)}font-size:38px">${L('Send', 'পাঠান')}</div></div>`), q = shot(s), t = S(6), u = S(6, 3);
  rise(q('h1'), t - .7); pop(q('.d1'), t + .3); type(q('.a'), 'newsletter=নিউজলেটার', S(6, 1), .8); pop(q('.d2'), t + .6); type(q('.b'), "es: { open: '¿' }", S(6, 2) + .1, .8);
  pop(q('.rp'), u - .1); type(q('.c'), L('I said “newsletter”, it typed “news letter”', '“নিউজলেটার” বললাম, বাংলায় লিখল'), u + .8, 1.2); press(q('.sd'), F(6, 3) - .2, .93);
}

/* 8. Send it */
{
  const s = scene(`<h1>${L('Send your change', 'বদলটা পাঠান')}</h1>
  ${[[FORK, 'Fork, branch'], [TEST, 'npm test'], [PULL, 'Pull request']].map(([i, n], k) => `<div class="mic go" style="${at(320 + k * 550, 290, 180, 180)}">${i.replace('class="ic"', 'class="ic" style="fill:none;stroke-width:2.2"')}</div><div class="gl lbl" style="${at(210 + k * 550, 490, 400)}font-size:42px;font-weight:800">${n}</div>`).join('')}
  <div class="term tt" style="${at(150, 590, 1000, 310)}"><s>$</s> <span class="a"></span>
<s class="p1">Writing checks passed</s>
<s class="p2">Website checks passed</s></div>
  <div class="card mo" style="${at(1230, 610, 530, 270)}display:flex;align-items:center;gap:30px;padding:0 40px;font-size:40px;font-weight:800;line-height:1.35"><svg viewBox="0 0 24 24" width="110" style="flex:none" fill="none" stroke="#08674f" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"><path d="m2 2 20 20M18.900 13.200A7 7 0 0 0 19 12v-2M5 10v2a7 7 0 0 0 12 5M15 9.300V5a3 3 0 0 0-5.700-1.300M9 9v3a3 3 0 0 0 5.100 2.100M12 19v3"/></svg>${L('Your mic<br>stays off', 'আপনার মাইক<br>বন্ধ থাকে')}</div>`), q = shot(s), t = S(7), u = S(7, 2), g = F(7, 2) - u;
  rise(q('h1'), t - .7); [t + .4, u, S(7, 3)].forEach((x, i) => { if (i) arrow(s, `M${525 + (i - 1) * 550} 380L${845 + (i - 1) * 550} 380`, x - .4, .4); pop(s.querySelectorAll('.go')[i], x - .1); rise(s.querySelectorAll('.gl')[i], x); });
  pop(q('.tt'), u - .1, 1); type(q('.a'), 'npm test', u + .1, .5); rise(q('.p1'), u + g * .38); rise(q('.p2'), u + g * .52); pop(q('.mo'), u + g * .66);
}

/* 9. It reaches everyone */
{
  const s = scene(`<h1>${L('Your work, in everyone’s hands', 'আপনার কাজ, সবার হাতে')}</h1>
  <div class="dark pr" style="${at(150, 460, 470, 230)}display:grid;place-content:center;text-align:center;font-size:46px;font-weight:800"><span class="rv">${L('We read it', 'আমরা পড়ি')}</span><span class="mg mint">Merged</span></div>
  <div class="card nx" style="${at(800, 430, 380, 290)}display:grid;place-content:center;justify-items:center;gap:14px;font-size:40px;font-weight:800"><img class="icon" src="${KOTHA}" width="130">${L('Next version', 'পরের ভার্সন')}</div>
  ${[['windows', 'Windows'], ['mac', 'Mac'], ['linux', 'Linux'], ['chrome', 'Chrome']].map(([i, n], k) => `<div class="dark chip o" style="${at(1370, 310 + k * 138, 390)}height:112px;font-size:40px">${ICON[i]}${n}</div>`).join('')}`), q = shot(s), t = S(8), u = S(8, 1);
  rise(q('h1'), t - .7); pop(q('.pr'), t - .2); rise(q('.mg'), u); arrow(s, 'M645 575L775 575', u + .3, .35); pop(q('.nx'), u + .7);
  s.querySelectorAll('.o').forEach((e, i) => { arrow(s, `M1200 ${545 + i * 20}C1270 ${545 + i * 20} 1285 ${366 + i * 138} 1345 ${366 + i * 138}`, u + 1.2 + i * .15, .35, { width: 7, quiet: i }); pop(e, u + 1.4 + i * .15, i % 2); });
}

/* 10. The end */
{
  const s = scene(`<h1 class="say" style="font-size:92px;left:190px;top:590px">${L('Come and build it with us', 'আসুন, একসাথে বানাই')}</h1><div class="u mint" style="${at(190, 740)}font-size:62px;font-weight:800;letter-spacing:-.02em">kotha.softnove.com/contribute</div>`);
  logo(s, S(9) - .5, 360, 180, 210, 1); rise(s.querySelector('.u'), S(9) + 1); rise(s.querySelector('.say'), S(9, 1) - .1);
}
