/* The camera follows an arrow from each scene to the next. Loaded after the scenes. */
let phrase = 0;
const CUTS = SAID.slice(0, -1).map((list) => spoken[phrase += list.length][0] - .95), PAN = 1.0;
const scenes = [...world.children];
CUTS.forEach((t, i) => arrow(scenes[i], 'M1500 985C1700 1015 1930 1015 2140 955', t - .45, 1, { flow: false, width: 13, gone: t + .7 }));
const camera = (t) => CUTS.reduce((sum, c) => sum + swing(clamp((t - c + .15) / PAN)), 0);
voiceBars($('#matra .bars'), 16, 118);

// The scenes that show the name draw this line themselves.
const LOGOS = scenes.flatMap((s, i) => (s.querySelector('.word') ? [i] : []));

// The last scene shows its words itself.
const CAPTIONS = SAID.slice(0, -1).flat().map((p, i) => [spoken[i][0] - .05, Math.min(spoken[i][1] + .3, spoken[i + 1][0] - .05), Array.isArray(p) ? p[1] : p]);

window.render = (t) => {
  const c = camera(t); world.style.transform = `translateX(${-1920 * c}px)`;
  $('#ground').style.transform = `translateX(${(c / 10 - .5) * 1100}px)`;
  $('#matra').style.opacity = clamp(Math.min(...LOGOS.map((i) => Math.abs(c - i))) * 1.6);
  scenes.forEach((s, i) => { s.style.visibility = Math.abs(i - c) < 1.35 ? 'visible' : 'hidden'; });
  for (const [el, from, long, fn] of moves) fn(el, clamp((t - from) / long), t);
  const cap = CAPTIONS.find(([a, b]) => t >= a && t < b), box = $('#cap span');
  box.textContent = cap?.[2] ?? ''; box.style.opacity = cap ? clamp((t - cap[0]) / .15) : 0;
};
window.FILM = { length, events: events.sort((a, b) => a[1] - b[1]) };