const $ = (id) => document.getElementById(id);

$('voice').append(...[18, 30, 24, 38, 27, 34, 20].map((height, i) => {
  const line = document.createElement('i');
  line.style.setProperty('--h', `${height}px`);
  line.style.setProperty('--d', `${-i * 0.13}s`);
  return line;
}));

kotha.onState(({ text, speaking, lang, button }) => {
  $('bar').className = `${text ? '' : 'small'} ${speaking ? 'speaking' : ''}`;
  $('text').textContent = text;
  $('text').scrollTop = $('text').scrollHeight;
  $('lang').textContent = lang;
  $('main').textContent = button;
});

$('mic').onclick = () => kotha.send('mic');
$('main').onclick = () => kotha.send('main');
$('lang').onclick = () => kotha.send('languages');
$('bar').oncontextmenu = () => kotha.send('menu');

// Drag it anywhere. The page's own coordinates move along with the window, so use the screen's.
let from = null;
let dragged = false;
addEventListener('pointerdown', (event) => {
  if (event.button) return;
  dragged = false;
  from = event;
  event.target.setPointerCapture(event.pointerId);
});
addEventListener('pointermove', (event) => {
  if (!from) return;
  dragged ||= Math.hypot(event.screenX - from.screenX, event.screenY - from.screenY) > 4;
  if (dragged) kotha.send('move', { x: event.screenX - from.clientX, y: event.screenY - from.clientY });
});
addEventListener('lostpointercapture', () => {
  from = null;
  if (dragged) kotha.send('moved');
});
// Letting go after a drag also counts as a click.
addEventListener('click', (event) => { if (dragged) event.stopPropagation(); dragged = false; }, true);
