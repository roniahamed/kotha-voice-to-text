const $ = (id) => document.getElementById(id);
const { shared, os, keys, login } = Object.fromEntries(new URLSearchParams(location.search));

new FontFace('Manrope', `url("${shared}fonts/manrope.woff2")`, { weight: '200 800' }).load().then((font) => document.fonts.add(font), console.error);
for (const image of document.querySelectorAll('[data-icon]')) image.src = `${shared}icons/128.png`;
document.body.classList.add(os);

$('where').textContent = `After this, Kotha waits ${{ darwin: 'in the menu bar at the top', win32: 'beside the clock, sometimes behind the ^ arrow' }[os] ?? 'in the system tray'}. ${keys ? 'Press the shortcut' : 'Click the mic'} and speak: your words show at the top of the screen and land at your cursor.`;
$('how').innerHTML = `Click the box, ${keys ? `press ${keys.split(' ').map((key) => `<kbd>${key}</kbd>`).join(' ')}` : 'then the mic on your screen,'} and speak. Do the same to stop.`;
$('login').hidden = !login;
$('login').querySelector('input').checked = login === 'true';

kotha.onState(({ needs, asked }) => {
  for (const row of document.querySelectorAll('[data-need]')) {
    row.hidden = !(row.dataset.need in needs);
    row.classList.toggle('ok', Boolean(needs[row.dataset.need]));
  }
  $('again').hidden = needs.typing || !asked.includes('typing');
  const ready = Object.values(needs).every(Boolean);
  $('done').textContent = ready ? 'Done' : 'Skip for now';
  $('done').classList.toggle('alt', !ready);
});

$('needs').onclick = ({ target }) => { if (target.localName === 'button') kotha.send('allow', target.closest('li').dataset.need); };
$('start').onclick = () => { $('pad').focus(); kotha.send('mic'); };
$('done').onclick = () => kotha.send('done', $('login').querySelector('input').checked);
