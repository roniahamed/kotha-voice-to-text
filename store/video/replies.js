// For people who answer messages or work in marketing: reply by speaking.
const NAMES = L(['Sara', 'Daniel', 'Priya', 'Omar', 'Emma'], ['সাদিয়া', 'তানভীর', 'নুসরাত', 'রাফি', 'মিতু']);
const ASKS = L(['Which size should I take?', 'Is it still available?', 'When will it arrive?', 'Can I change the colour?', 'Do you deliver here?'], ['কোন সাইজটা নেব?', 'এটা কি এখনো আছে?', 'কবে পাব?', 'রং বদলানো যাবে?', 'আমাদের এখানে দেন?']);

/* 1. The inbox */
{
  const s = scene(`<h1 style="font-size:96px">${L('Everyone is waiting', 'সবাই অপেক্ষায়')}</h1>
  <div class="card" style="${at(150, 320, 980, 590)}overflow:hidden">${NAMES.map((n, i) => `<div class="rw abs" style="${at(0, i * 118, 980, 118)}border-bottom:3px solid #dae6e1"><div class="abs" style="${at(36, 23, 72, 72)}border-radius:50%;background:${['#bfe6d3', '#ffd9b8', '#cfe0ff', '#f3cfe0', '#e6e2b8'][i]};display:grid;place-items:center;font-size:34px;font-weight:800">${parts(n)[0]}</div><div class="abs" style="${at(140, 13)}font-size:34px;font-weight:800;line-height:1.35">${n}<div style="font-size:32px;font-weight:600;color:#49635c">${ASKS[i]}</div></div><div class="abs" style="right:40px;top:36px;min-width:48px;height:48px;border-radius:24px;background:#08674f;color:#fff;display:grid;place-items:center;font-size:28px;font-weight:800">${num([3, 1, 2, 4, 1][i])}</div></div>`).join('')}</div>
  <div class="ct mint" style="${at(1230, 400, 530)}text-align:center;font-size:300px;font-weight:800;line-height:1;letter-spacing:-.04em"></div><div class="cl lbl" style="${at(1230, 720, 530)}font-size:52px;font-weight:800">${L('open chats', 'চ্যাট খোলা')}</div>`), q = shot(s);
  rise(q('h1'), .15); pop(q('.card'), .3, 1); s.querySelectorAll('.rw').forEach((e, i) => pop(e, .5 + i * .22, i % 2)); pop(q('.ct'), .5, 1); rise(q('.cl'), .7); move(q('.ct'), .5, 1.6, (e, p) => { e.textContent = num(Math.round(50 * ease(p))); });
}

/* 2. Replies get shorter */
{
  const lines = L(['Thanks for asking! Yes, we have it in stock.', 'Yes, we have it in stock.', 'Yes, in stock.', 'Yes.'], ['জিজ্ঞেস করার জন্য ধন্যবাদ! জি, এটা আছে।', 'জি, এটা এখনো আছে।', 'জি, আছে।', 'আছে।']);
  const s = scene(`<h1>${L('And your fingers get tired', 'আঙুল ক্লান্ত হয়ে যায়')}</h1>${lines.map((x, i) => `<div class="sub tm" style="${at(150, 335 + i * 140, 260)}font-size:44px;font-weight:800;text-align:right">${num(['9:00', '10:30', '12:00', '1:30'][i])}</div><div class="bub ln" style="${at(480, 310 + i * 140)}font-size:46px;font-weight:700;padding:22px 40px;background:#def4e9;border-color:#def4e9">${x}</div>`).join('')}`), t = S(1), u = S(1, 1);
  rise(s.querySelector('h1'), t - .7); [t - .2, t + .7, u + .3, u + 1.1].forEach((x, i) => { rise(s.querySelectorAll('.tm')[i], x); pop(s.querySelectorAll('.ln')[i], x + .1); });
}

/* 3. Click the mic and talk */
{
  const s = scene(`<h1>${L('Answer by talking', 'মুখে বলেই রিপ্লাই')}</h1>${chat(150, 290, 1050, 610, L(ASKS[0], 'একটা শার্ট নিতে চাই'))}
  <div class="b1 big" style="${at(1330, 360)}">${L('Click the mic', 'মাইকে ক্লিক')}</div><div class="b2 big" style="${at(1330, 520)}">${L('Say it', 'মুখে বলুন')}</div><div class="b3 big mint" style="${at(1330, 680)}">${L('It’s written', 'লেখা হয়ে গেল')}</div>`), q = shot(s), t = S(2), u = S(2, 1), g = F(2, 1) - u;
  rise(q('h1'), t - .7); pop(q('.win'), t - .4); pop(q('.tag'), t + 1); const c = u + g * .3; pointer(s, [[u - .5, 800, 880], [c, 1090, 700, 1]]); press(q('.tag'), c, .75); arrow(s, 'M1310 395C1230 420 1130 500 1096 640', u - .1, .5, { gone: c + .6 });
  rise(q('.b1'), u); rise(q('.b2'), u + g * .4); rise(q('.b3'), u + g * .68); type(q('.a'), L('Which size do you usually wear?', 'আপনি কোন size-টা নেবেন?'), c + .3, 1.4);
}

/* 4. The round: talk, check, send, next */
{
  const s = scene(`<h1>${L('No mouse needed', 'মাউসও লাগে না')}</h1><div class="ks" style="${at(150, 320)}display:flex;gap:26px;align-items:center"><kbd style="font-size:56px;padding:40px 50px">Ctrl</kbd><kbd style="font-size:56px;padding:40px 50px">Ctrl</kbd><b style="font-size:48px;margin-left:20px">${L('starts it, and stops it', 'চাপলে চালু, আবার চাপলে বন্ধ')}</b></div>
  ${[[L('Talk', 'বলুন'), ICON.mic], [L('Check', 'দেখুন'), ICON.text], [L('Send', 'পাঠান'), '<svg class="ic" viewBox="0 0 24 24"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/></svg>'], [L('Next', 'পরেরটা'), ICON.chat]].map(([n, i], k) => `<div class="mic go" style="${at(190 + k * 435, 560, 180, 180)}">${i.replace('class="ic"', 'class="ic" style="fill:none;stroke-width:2.2"')}</div><div class="gl lbl" style="${at(130 + k * 435, 765, 300)}font-size:46px;font-weight:800">${n}</div>`).join('')}`), q = shot(s), t = S(3), u = S(3, 1), g = F(3, 1) - u;
  rise(q('h1'), t - .7); pop(q('.ks'), t - .3); s.querySelectorAll('.ks kbd').forEach((e, i) => press(e, t + .5 + i * .28));
  [0, .27, .5, .73].forEach((p, i) => { const x = u + g * p; if (i) arrow(s, `M${395 + (i - 1) * 435} 650L${600 + (i - 1) * 435} 650`, x - .25, .3, { quiet: 1 }); pop(s.querySelectorAll('.go')[i], x - .05); rise(s.querySelectorAll('.gl')[i], x); });
}

/* 5. Where it works */
{
  const s = scene(`<h1>${L('It works where you work', 'আপনার কাজের জায়গাতেই')}</h1>${[['chat', 'Messenger'], ['chat', 'WhatsApp Web'], ['mail', 'Gmail']].map(([i, n], k) => `<div class="dark chip ap" style="${at(150, 340 + k * 170, 560)}height:140px;font-size:50px">${ICON[i]}${n}</div>`).join('')}
  <div class="card win" style="${at(1040, 340, 720, 480)}"><div class="tabs"><i></i><i></i><i></i></div><div class="abs" style="${at(50, 110)}font-size:44px;font-weight:800;display:flex;gap:20px;align-items:center;color:#086b53">${ICON.chrome.replace('class="ic"', 'class="ic" width="60"')}Chrome</div><div class="abs" style="${at(50, 270, 620, 150)}border:4px solid #086b53;border-radius:24px;display:flex;align-items:center;padding:0 34px;font-size:42px;font-weight:700"><span class="a"></span><i class="caret"></i></div><div class="abs tag" style="${at(560, 222, 80, 52)}background:#08674f;border-top:7px solid #92efc6;border-radius:0 0 16px 16px;display:grid;place-items:center"><svg viewBox="0 0 16 16" width="27" fill="#fff">${ICON.mic.slice(ICON.mic.indexOf('<path'))}</div></div>`), q = shot(s), t = S(4), u = S(4, 1), g = F(4, 1) - u;
  rise(q('h1'), t - .7); s.querySelectorAll('.ap').forEach((e, i) => { const x = u + g * [0, .33, .75][i]; pop(e, x - .1); arrow(s, `M735 ${410 + i * 170}C850 ${410 + i * 170} 900 ${540 + i * 40} 1015 ${540 + i * 40}`, x + .3, .4, { width: 7, quiet: i % 2 }); });
  pop(q('.win'), t); pop(q('.tag'), S(4, 2)); type(q('.a'), L('Any text box', 'যেকোনো টেক্সট বক্স'), S(4, 2), .9);
}

/* 6. The marks. The pairs are what Kotha writes. */
{
  const rows = L([['yes we have it in stock', 'Yes<em>,</em> we have it in stock<em>.</em>'], ['which size would you like', 'Which size would you like<em>?</em>']], [['জি স্টকে আছে', 'জি<em>,</em> stock-এ আছে<em>।</em>'], ['আপনার ঠিকানাটা কী', 'আপনার ঠিকানাটা কী<em>?</em>']]);
  const s = scene(`<style>.oy em{font-style:normal;color:#fff;background:#0a8a68;border-radius:12px;padding:0 14px;margin:0 4px}</style><h1>${L('It adds the marks', 'দাঁড়ি-কমা নিজেই বসায়')}</h1>${rows.map(([a, b], i) => `<div class="dark in" style="${at(150, 330 + i * 270, 680, 190)}display:grid;place-items:center;font-size:46px;font-weight:600">${a}</div><div class="card oy" style="${at(1050, 330 + i * 270, 710, 190)}display:grid;place-items:center;font-size:46px;font-weight:800"><span>${b}</span></div>`).join('')}`), t = S(5), u = S(5, 1);
  rise(s.querySelector('h1'), t - .7); [t, u - .2].forEach((x, i) => { pop(s.querySelectorAll('.in')[i], x - .2); arrow(s, `M855 ${425 + i * 270}L1025 ${425 + i * 270}`, x + .5, .4); pop(s.querySelectorAll('.oy')[i], x + .85, 1); });
}

/* 7. Marketing */
{
  const docs = L([['Caption', 'New colours are in. Which one is yours?'], ['Ad copy', 'Order today, wear it this weekend.'], ['Idea', 'Show how one shirt works three ways.']], [['ক্যাপশন', 'নতুন রং এসে গেছে। আপনার কোনটা?'], ['বিজ্ঞাপন', 'আজ অর্ডার করুন, ছুটির দিনেই পরুন।'], ['আইডিয়া', 'এক শার্ট তিনভাবে পরার ভিডিও।']]);
  const s = scene(`<h1>${L('Work in marketing?', 'মার্কেটিংয়ে আছেন?')}</h1>${docs.map(([a], i) => `<div class="card dc" style="${at(150 + i * 555, 310, 500, 420)}padding:40px 42px"><div style="font-size:42px;font-weight:800;color:#086b53">${a}</div><div class="tx" style="margin-top:22px;font-size:44px;font-weight:700;line-height:1.45"></div></div>`).join('')}
  <div class="fd mint" style="${at(150, 790, 1610)}text-align:center;font-size:54px;font-weight:800">${L('First draft: done', 'প্রথম খসড়া তৈরি')}</div>`), q = shot(s), t = S(6), g = F(6) - t;
  rise(q('h1'), t - .7); s.querySelectorAll('.dc').forEach((e, i) => { const x = t + g * [.33, .58, .8][i]; pop(e, x - .2); type(e.querySelector('.tx'), docs[i][1], x + .1, 1.4); }); pop(q('.fd'), S(6, 1) + .6);
}

/* 8. Private, and free */
{
  const s = scene(`<h1>${L('Kotha keeps none of it', 'Kotha কিছুই জমা রাখে না')}</h1>${mic(270, 440, 110)}
  <div class="dark p2" style="${at(610, 345, 520, 190)}display:grid;place-items:center;text-align:center;font-size:40px;font-weight:800;line-height:1.35">${L('Your browser’s<br>speech service', 'ব্রাউজারের<br>স্পিচ সার্ভিস')}</div><div class="card p3" style="${at(1370, 345, 390, 190)}display:grid;place-items:center;font-size:46px;font-weight:800">${L('Your text', 'আপনার লেখা')}</div>
  <div class="dark fr" style="${at(150, 660, 1610, 210)}display:flex;align-items:center;justify-content:center;gap:50px;font-size:64px;font-weight:800"><span class="mint">${L('Free', 'ফ্রি')}</span><span>${L('for your whole team', 'পুরো টিমের জন্য')}</span></div>`), q = shot(s), t = S(7);
  rise(q('h1'), t - .7); pop(q('.mic'), t - .1); rings(s, 270, 440, 110, t); arrow(s, 'M410 440L580 440', t + .4, .4); pop(q('.p2'), t + .7, 1); arrow(s, 'M1155 440L1340 440', t + 1.2, .4); pop(q('.p3'), t + 1.5, 1); pop(q('.fr'), S(7, 1));
}

/* 9. The end */
{
  const s = scene(`<h1 class="say" style="font-size:92px;left:190px;top:590px">${L('Try it on your next reply', 'পরের রিপ্লাইটা মুখে দিন')}</h1><div class="u mint" style="${at(190, 740)}font-size:62px;font-weight:800;letter-spacing:-.02em">kotha.softnove.com</div>`);
  logo(s, S(8) - .5, 360, 180, 210, 1); rise(s.querySelector('.say'), S(8)); rise(s.querySelector('.u'), S(8, 1) - .1);
}
