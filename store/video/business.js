// For people who run a business: answer customers sooner by speaking.
const ASKED = L('Is the blue one in stock?', 'অর্ডারটা কি নিয়েছেন?'), ANSWER = L('Yes, we have it in stock.', 'আপনার order confirm হয়েছে।');

/* 1. A customer writes while you are busy */
{
  const s = scene(`<h1 style="font-size:96px">${L('A customer is waiting', 'কাস্টমার অপেক্ষায়')}</h1>
  <div class="card win" style="${at(150, 340, 800, 470)}"><div class="tabs"><i></i><i></i><i></i></div><div class="bub abs c1" style="${at(44, 100)}font-size:42px">${L('Hi! Is this in stock?', 'এটা কি stock-এ আছে?')}</div><div class="bub abs c2" style="${at(44, 215)}font-size:42px">${L('Hello?', 'হ্যালো?')}</div>
    <div class="abs nt" style="right:-34px;top:-34px;width:92px;height:92px;border-radius:50%;background:#ff8a66;color:#3a0d00;display:grid;place-items:center;font-size:48px;font-weight:800">${num(2)}</div></div>
  ${L(['Check the stock', 'Pay the supplier', 'Pack the orders'], ['স্টক দেখা', 'সাপ্লায়ারের টাকা', 'অর্ডার প্যাক করা']).map((x, i) => `<div class="dark tk" style="${at(1130, 340 + i * 160, 630, 130)}display:flex;align-items:center;gap:32px;padding:0 40px;font-size:44px;font-weight:800"><i style="width:50px;height:50px;border-radius:14px;border:5px solid #92efc6;flex:none"></i>${x}</div>`).join('')}`), q = shot(s);
  rise(q('h1'), .15); pop(q('.win'), .3, 1); pop(q('.c1'), S(0) + .3); move(q('.nt'), 0, 1e9, (e, _, now) => { e.style.opacity = now > S(0) + .5 ? 1 : 0; e.textContent = num(now > F(0, 1) - .5 ? 2 : 1); }); s.querySelectorAll('.tk').forEach((e, i) => pop(e, S(0, 1) + i * .45)); pop(q('.c2'), F(0, 1) - .5);
}

/* 2. Typing is what takes the time */
{
  const s = scene(`<h1>${L('You know the answer', 'উত্তরটা আপনার জানা')}</h1>
  <div class="mic" style="${at(210, 420, 250, 250)}">${TICK}</div><div class="lbl" style="${at(135, 700, 400)}font-size:44px;font-weight:800">${L('In your head', 'মাথায় আছে')}</div>
  <div class="card" style="${at(800, 400, 960, 160)}display:flex;align-items:center;padding:0 46px;font-size:44px;font-weight:700"><span class="a"></span><i class="caret"></i></div>
  <div class="keys abs" style="${at(800, 610, 960)}display:flex;gap:14px;flex-wrap:wrap">${'QWERTYUIOPASDFGHJKL'.split('').map((k) => `<kbd style="width:83px;padding:24px 0;text-align:center;font-size:32px;background:#1c5043;color:#cfeee0;box-shadow:0 8px 0 #0a2f28">${k}</kbd>`).join('')}</div>
  <div class="sl" style="${at(800, 845, 960)}font-size:44px;font-weight:800;color:#ffb59c">${L('One key at a time', 'একটা একটা করে অক্ষর')}</div>`), q = shot(s), t = S(1), u = S(1, 1), end = F(1, 1) + .6;
  rise(q('h1'), t - .7); pop(q('.mic'), t - .1); rise(q('.lbl'), t + .1); arrow(s, 'M500 545C590 500 680 480 775 480', u - .4, .5); pop(q('.card'), u - .2, 1); rise(q('.keys'), u - .1); rise(q('.sl'), u + .8);
  type(q('.a'), ANSWER.slice(0, 13), u, end - u); s.querySelectorAll('kbd').forEach((k, i) => move(k, 0, 1e9, (_, __, now) => { const on = now > u && now < end && (Math.floor(now / .19) * 7) % 19 === i; k.style.translate = on ? '0 7px' : '0 0'; k.style.background = on ? '#9df6cc' : '#1c5043'; k.style.color = on ? '#073328' : '#cfeee0'; }));
  for (let x = u; x < end; x += .19) sound('click', x);
}

/* 3. The name */
{
  const s = scene(`<h1 class="say" style="font-size:96px;left:190px;top:690px">${L('Don’t type it. <span class="mint">Say it.</span>', 'টাইপ নয়, <span class="mint">মুখে বলুন।</span>')}</h1>`);
  logo(s, S(2) - .5, 440, 180, 250, 1); rise(s.querySelector('.say'), S(2) + .2);
}

/* 4. Answer in the chat */
{
  const s = scene(`<h1>${L('Open the chat, start talking', 'চ্যাট খুলুন, কথা বলুন')}</h1>
  ${mic(320, 480, 125)}<div class="lbl" style="${at(120, 640, 400)}font-size:44px;font-weight:800">${L('You talk', 'আপনি বলেন')}</div>
  ${chat(700, 300, 640, 560, ASKED)}
  ${[['chat', 'WhatsApp'], ['chat', 'Messenger'], ['mail', 'Email']].map(([i, n], k) => `<div class="dark chip ap" style="${at(1420, 360 + k * 130, 340)}height:108px">${ICON[i]}${n}</div>`).join('')}`), q = shot(s), t = S(3), u = S(3, 1), g = F(3, 1) - u, w = S(3, 2);
  rise(q('h1'), t - .7); pop(q('.win'), t - .4); pop(q('.mic'), t + .5); rise(q('.lbl'), t + .7); rings(s, 320, 480, 125, t + 1);
  s.querySelectorAll('.ap').forEach((e, i) => pop(e, u + g * [.05, .4, .6][i])); arrow(s, 'M470 480C540 480 560 720 675 745', w - .5, .5); type(q('.a'), ANSWER, w, 1.5);
}

/* 5. Everything else you write */
{
  const docs = L([['Quotation', '20 pieces, delivery included'], ['Product description', 'Soft cotton, made for summer'], ['Note for the team', 'Pack the blue ones first']], [['কোটেশন', '২০ পিস, ডেলিভারিসহ'], ['প্রোডাক্টের বর্ণনা', 'নরম সুতি, গরমে আরাম'], ['টিমের জন্য নোট', 'আগে নীলগুলো প্যাক করো']]);
  const s = scene(`<h1>${L('Not just replies', 'শুধু রিপ্লাই না')}</h1>${docs.map(([a], i) => `<div class="card dc" style="${at(150 + i * 555, 330, 500, 400)}padding:44px 44px"><div style="font-size:42px;font-weight:800;color:#086b53;line-height:1.3">${a}</div><div class="tx" style="margin-top:30px;font-size:44px;font-weight:700;line-height:1.45"></div></div>`).join('')}
  <div class="bars wv" style="${at(150, 790)}gap:17px;height:120px"></div>`), q = shot(s), u = S(4, 1), g = F(4, 1) - u;
  rise(q('h1'), S(4) - .7); voiceBars(q('.wv'), 50, 90); q('.wv').querySelectorAll('i').forEach((i) => { i.style.width = '16px'; i.style.borderRadius = '0 0 9px 9px'; });
  s.querySelectorAll('.dc').forEach((e, i) => { const x = u + g * [0, .33, .68][i]; pop(e, x - .1); type(e.querySelector('.tx'), docs[i][1], x + .25, 1); });
}

/* 6. Languages, or English words in Bangla. Both are what Kotha writes. */
{
  const rows = L([['English', 'Your order ships today.'], ['Español', '¿Qué talla necesita?'], ['Français', 'Quelle taille voulez-vous?']],
    [['অর্ডার', 'আপনার <em>order confirm</em> হয়েছে।'], ['ডেলিভারি', '<em>Delivery</em> কালকে হবে।'], ['পেমেন্ট', '<em>Payment</em> পেয়েছি।']]);
  const s = scene(`<style>.oz em{font-style:normal;color:#0a8a68}</style><h1>${L('In your customer’s language', 'বাংলার ভেতরে ইংরেজি')}</h1>${rows.map(([a, b], i) => `<div class="dark in" style="${at(150, 310 + i * 185, 460, 145)}display:grid;place-items:center;font-size:50px;font-weight:800">${a}</div><div class="card oz" style="${at(890, 310 + i * 185, 870, 145)}display:flex;align-items:center;padding:0 48px;font-size:50px;font-weight:800"><span>${b}</span></div>`).join('')}`), t = S(5), u = S(5, 1), g = F(5, 1) - u;
  rise(s.querySelector('h1'), t - .7); rows.forEach((_, i) => { const x = t + .3 + i * .5; pop(s.querySelectorAll('.in')[i], x - .15); const y = u + g * L([0, .3, .6], [.02, .24, .46])[i]; arrow(s, `M635 ${383 + i * 185}L865 ${383 + i * 185}`, y - .1, .4, { quiet: i }); pop(s.querySelectorAll('.oz')[i], y + .2, 1); });
}

/* 7. You press send */
{
  const s = scene(`<h1>${L('You press send', 'পাঠাবেন আপনি')}</h1>
  <div class="card" style="${at(150, 330, 1610, 260)}"><div class="abs" style="${at(50, 60, 1130, 140)}border:4px solid #086b53;border-radius:24px;display:flex;align-items:center;padding:0 40px;font-size:50px;font-weight:700">${ANSWER}<i class="caret"></i></div><div class="btn sd abs" style="${at(1230, 60, 330, 140)}font-size:50px">Send</div></div>
  <div class="dark x1" style="${at(150, 660, 780, 170)}display:flex;align-items:center;gap:32px;padding:0 40px;font-size:46px;font-weight:800"><img class="icon" src="${KOTHA}" width="100">${L('Kotha types', 'Kotha লেখে')}</div>
  <div class="dark x2" style="${at(980, 660, 780, 170)}display:flex;align-items:center;gap:32px;padding:0 40px;font-size:46px;font-weight:800"><span class="mic" style="width:100px;height:100px;flex:none;box-shadow:none">${TICK}</span>${L('You check and send', 'আপনি দেখে পাঠান')}</div>`), q = shot(s), t = S(6), u = S(6, 1), g = F(6, 1) - u;
  rise(q('h1'), t - .7); pop(q('.card'), t - .3); pop(q('.x1'), u); pop(q('.x2'), u + g * .5); const c = F(6, 1) - .2; pointer(s, [[t + .2, 300, 640], [F(6), 1250, 500], [c, 1560, 470, 1]]); press(q('.sd'), c, .92);
}

/* 8. Free */
{
  const s = scene(`<h1>${L('It costs you nothing', 'কোনো টাকা লাগে না')}</h1>
  <div class="mint big0" style="${at(150, 330, 700)}font-size:${L(250, 270)}px;font-weight:800;line-height:1;letter-spacing:-.04em">${L('Free', 'ফ্রি')}</div>
  ${L(['No account', 'No monthly fee', 'For your whole team'], ['অ্যাকাউন্ট লাগে না', 'মাসিক ফি নেই', 'পুরো টিমের জন্য']).map((x, i) => `<div class="dark r" style="${at(990, 310 + i * 180, 770, 150)}display:flex;align-items:center;gap:36px;padding:0 44px;font-size:50px;font-weight:800"><span class="mic" style="width:76px;height:76px;flex:none;box-shadow:none">${TICK}</span>${x}</div>`).join('')}`), q = shot(s), t = S(7), u = S(7, 1), g = F(7, 1) - u;
  rise(q('h1'), t - .7); pop(q('.big0'), t + .4); s.querySelectorAll('.r').forEach((e, i) => pop(e, u + g * [0, .24, .56][i]));
}

/* 9. The end */
{
  const s = scene(`<h1 class="say" style="font-size:92px;left:190px;top:590px">${L('Answer your next customer out loud', 'পরের উত্তরটা মুখেই দিন')}</h1><div class="u mint" style="${at(190, 740)}font-size:62px;font-weight:800;letter-spacing:-.02em">kotha.softnove.com</div>`);
  logo(s, S(8) - .5, 360, 180, 210, 1); rise(s.querySelector('.u'), S(8) + .7); rise(s.querySelector('.say'), S(8, 1) - .1);
}
