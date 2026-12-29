// What every film draws with. Each film is a pure function of time: render(seconds) in play.js.
const { film, lang, scenes: SAID, spoken, env, length } = TIME;
const L = (en, bn) => (lang === 'bn' ? bn : en);
document.documentElement.lang = lang;
/** When the phrase j of scene i starts, and when it ends. Scenes and phrases count from 0, as in words.json. */
const nth = (i, j) => SAID.slice(0, i).flat().length + j;
const S = (i, j = 0) => spoken[nth(i, j)][0], F = (i, j = 0) => spoken[nth(i, j)][1];
const $ = (s) => document.querySelector(s), world = $('#world');
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (p) => 1 - (1 - p) ** 3, swing = (p) => (p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const back = (p) => (p === 0 ? 0 : 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2);
const moves = [], events = [];
const move = (el, at, long, fn) => moves.push([typeof el === 'string' ? $(el) : el, at, long, fn]);
const sound = (kind, at) => events.push([kind, at]);
const loud = (t) => env[Math.max(0, Math.min(env.length - 1, Math.round(t * 30)))] ?? 0;
const ICON = {
  mic: '<svg viewBox="0 0 16 16"><path d="M8 0a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0V3a3 3 0 0 1 3-3zM2.8 7h1.6a3.6 3.6 0 0 0 7.2 0h1.6a5.2 5.2 0 0 1-4.4 5.1V14h2.4v1.6H4.8V14h2.4v-1.9A5.2 5.2 0 0 1 2.8 7z"/></svg>',
};
for (const [name, path] of Object.entries({
  windows: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
  mac: '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
  linux: '<path d="M12 19h8"/><path d="m4 17 6-6-6-6"/>',
  chrome: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 8h9.2M8.5 14 4 6.2M15.5 14 11 21.9"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
  chat: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
  check: '<path d="M20 6 9 17l-5-5"/>', text: '<path d="M4 6h16M4 12h16M4 18h9"/>',
})) ICON[name] = `<svg class="ic" viewBox="0 0 24 24">${path}</svg>`;

let count = 0;
const at = (x, y, w, h) => `left:${x}px;top:${y}px;${w ? `width:${w}px;` : ''}${h ? `height:${h}px;` : ''}`;
function scene(html) {
  const el = Object.assign(document.createElement('div'), { className: 's', innerHTML: html + '<svg class="wires"></svg>' });
  el.style.left = `${count++ * 1920}px`; world.append(el); return el;
}
const pop = (el, t, quiet) => { move(el, t, .55, (e, p) => { e.style.opacity = clamp(p * 2.5); e.style.scale = .8 + .2 * back(p); e.style.translate = `0 ${36 * (1 - ease(p))}px`; }); if (!quiet) sound('pop', t); };
const rise = (el, t) => move(el, t, .6, (e, p) => { e.style.opacity = p; e.style.translate = `0 ${40 * (1 - ease(p))}px`; });
const parts = (text) => [...new Intl.Segmenter('bn', { granularity: 'grapheme' }).segment(text)].map((x) => x.segment);
const type = (el, text, t, long) => { const list = parts(text); move(el, t, long, (e, p) => { e.textContent = list.slice(0, Math.round(p * list.length)).join(''); }); };
const press = (el, t, depth = .88) => { move(el, t, .34, (e, p) => { if (p > 0 && p < 1) e.style.scale = 1 - (1 - depth) * Math.sin(p * Math.PI); else if (p === 1) e.style.scale = 1; }); sound('click', t); };

/** An arrow that draws itself, with its head at the tip, and then carries dots from one end to the other. */
function arrow(where, d, t, long = .7, { flow = true, width = 9, gone = Infinity, quiet } = {}) {
  const svg = where.querySelector('.wires'), NS = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
  const line = make('path', { d, fill: 'none', stroke: '#92efc6', 'stroke-width': width, 'stroke-linecap': 'round' });
  const head = make('path', { d: `M${-width * 2.6} ${-width * 2.1}L0 0L${-width * 2.6} ${width * 2.1}`, fill: 'none', stroke: '#92efc6', 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const dots = flow ? [0, 1, 2].map(() => make('circle', { r: width * .95, fill: '#fff' })) : [];
  const all = line.getTotalLength(); line.style.strokeDasharray = `${all} ${all + 50}`;
  move(line, 0, 1e9, (_, __, now) => {
    const p = swing(clamp((now - t) / long)), out = 1 - clamp((now - gone) / .4), tip = p * all;
    line.style.opacity = head.style.opacity = p > 0 ? out : 0; line.style.strokeDashoffset = all - tip;
    const a = line.getPointAtLength(Math.max(0, tip - 6)), b = line.getPointAtLength(tip), c = line.getPointAtLength(Math.max(.1, tip));
    head.setAttribute('transform', `translate(${c.x} ${c.y}) rotate(${Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI})`);
    dots.forEach((dot, i) => {
      const q = ((now - t - long) / 1.5 + i / 3) % 1, on = now > t + long;
      if (on) { const s = line.getPointAtLength(q * all * .94); dot.setAttribute('cx', s.x); dot.setAttribute('cy', s.y); }
      dot.style.opacity = on ? Math.sin(Math.PI * q) * out : 0;
    });
  });
  if (!quiet) sound('whoosh', t);
}
const mic = (x, y, r, cls = '') => `<div class="mic ${cls}" style="${at(x - r, y - r, 2 * r, 2 * r)}">${ICON.mic}</div>`;
/** Rings that leave the mic while the narrator speaks. */
const rings = (where, x, y, r, from, to = Infinity) => [0, 1].forEach((i) => {
  const e = Object.assign(document.createElement('div'), { className: 'ring' }); e.style.cssText = at(x - r, y - r, 2 * r, 2 * r); where.prepend(e);
  move(e, 0, 1e9, (_, __, now) => { const q = ((now - from) / 1.3 + i / 2) % 1, on = now > from && now < to; e.style.opacity = on ? (1 - q) * .75 * (.35 + .65 * loud(now)) : 0; e.style.scale = 1 + q * .75; });
});
const voiceBars = (el, n, tall, seed = 0) => {
  el.innerHTML = Array.from({ length: n }, () => '<i></i>').join('');
  const list = [...el.children].map((e, i) => { const h = 18 + tall * Math.abs(Math.sin(i * .9 + .7 + seed) * Math.sin(i * .31 + .6)); e.style.height = `${h}px`; return e; });
  move(el, 0, 1e9, (_, __, now) => list.forEach((e, i) => { const l = loud(now - i * .012); e.style.transform = `scaleY(${.16 + l * (.62 + .38 * Math.sin(now * (9 + i % 5) + i * 1.7))})`; }));
};
const CURSOR = '<svg class="abs" id="cursor" viewBox="0 0 24 24"><path d="M4 2l15 11-7 1.2L8.5 21z" fill="#fff" stroke="#0c3029" stroke-width="1.6" stroke-linejoin="round"/></svg>';
/** The name, with its line drawn across the screen. */
const logo = (s, t, big, left, top, line) => {
  const thick = big * .111, end = left + big * 1.88;
  s.insertAdjacentHTML('afterbegin', `<div class="ln l1" style="${at(0, top, left + 1, thick)}background:#92efc6;transform-origin:left"></div><div class="ln l2" style="${at(end - 1, top, 1850 - end, thick)}background:#92efc6;border-radius:0 40px 40px 0;transform-origin:left"></div>
  <div class="word" style="${at(left, top - big * .132)}font-size:${big}px">কথা</div><div class="bars hang" style="${at(end + big * .06, top + thick - 1)}gap:${big * .055}px"></div>`);
  move(s.querySelector('.l1'), t, .4, (e, p) => { e.style.transform = `scaleX(${ease(p)})`; });
  move(s.querySelector('.word'), t + .3, .6, (e, p) => { e.style.clipPath = `inset(0 ${100 - 100 * swing(p)}% -10% 0)`; });
  move(s.querySelector('.l2'), t + .8, .6, (e, p) => { e.style.transform = `scaleX(${ease(p) * line})`; });
  const hang = s.querySelector('.hang'); voiceBars(hang, 14, big * .72, .3);
  hang.querySelectorAll('i').forEach((i) => { i.style.width = `${big * .05}px`; i.style.borderRadius = '0 0 20px 20px'; });
  move(hang, t + 1, .5, (e, p) => { e.style.opacity = p; });
  sound('whoosh', t);
};

const KOTHA = '../../site/public/brand/Kotha.svg';
const shot = (s) => (c) => s.querySelector(c);
/** Moves the pointer from one place to the next: [when, x, y, click]. It leaves after the last. */
function pointer(s, list) {
  s.insertAdjacentHTML('beforeend', CURSOR); const e = s.querySelector('#cursor'), last = list.at(-1);
  move(e, 0, 1e9, (_, __, now) => {
    const i = list.findLastIndex(([t]) => now >= t), [t, x, y] = list[Math.max(0, i)], next = list[i + 1];
    const p = next ? swing(clamp((now - Math.max(t, next[0] - .7)) / Math.min(.7, next[0] - t))) : 0;
    e.style.left = `${x + (next ? (next[1] - x) * p : 0)}px`; e.style.top = `${y + (next ? (next[2] - y) * p : 0)}px`;
    e.style.opacity = i < 0 ? 0 : clamp((now - list[0][0]) / .2) * (1 - clamp((now - last[0] - .7) / .3));
    const hit = list.find(([at, , , click]) => click && now >= at && now < at + .3); e.style.scale = hit ? 1 - .2 * Math.sin((now - hit[0]) / .3 * Math.PI) : 1;
  });
}
const TICK = ICON.check.replace('class="ic"', 'class="ic" style="fill:none;width:60%;height:60%;stroke-width:3.4"');
const num = (n) => (lang === 'bn' ? String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]) : n);
/** A chat window with one message in it, the box to write in and Kotha's mic on that box. The box is .field, its text .a, the mic .tag. */
const chat = (x, y, w, h, asked, more = '') => `<div class="card win" style="${at(x, y, w, h)}"><div class="tabs"><i></i><i></i><i></i></div><div class="bub abs c1" style="${at(44, 96)}">${asked}</div>${more}
  <div class="field abs" style="${at(44, h - 190, w - 88, 146)}border:4px solid #086b53;border-radius:24px;padding:26px 30px;font-size:38px;font-weight:700;line-height:1.4"><span class="a"></span><i class="caret"></i></div>
  <div class="abs tag" style="${at(w - 158, h - 238, 80, 52)}background:#08674f;border-top:7px solid #92efc6;border-radius:0 0 16px 16px;display:grid;place-items:center"><svg viewBox="0 0 16 16" width="27" fill="#fff">${ICON.mic.slice(ICON.mic.indexOf('<path'))}</div></div>`;
