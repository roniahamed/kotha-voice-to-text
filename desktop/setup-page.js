const $ = (id) => document.getElementById(id);
const { shared, os, keys, login, first, tab, version } = Object.fromEntries(new URLSearchParams(location.search));

new FontFace('Manrope', `url("${shared}fonts/manrope.woff2")`, { weight: '200 800' }).load().then((font) => document.fonts.add(font), console.error);
for (const image of document.querySelectorAll('[data-icon]')) image.src = `${shared}icons/128.png`;
document.body.classList.add(os, first === 'true' ? 'first' : 'app');

const pressed = keys.split(' ').map((key) => `<kbd>${key}</kbd>`).join(' ');
const place = { darwin: 'in the menu bar at the top', win32: 'beside the clock, sometimes behind the ^ arrow' }[os] ?? 'in the system tray';
$('where').textContent = `After this, Kotha waits ${place}. ${keys ? 'Press the shortcut' : 'Click the mic'} and speak: your words show at the top of the screen and land at your cursor.`;
$('how').innerHTML = `Click the box, ${keys ? `press ${pressed}` : 'then the mic on your screen,'} and speak. Do the same to stop.`;
$('help-start').innerHTML = `${keys ? `Press ${pressed}` : 'Click the mic on your screen'}, or click the Kotha icon ${place} and choose Start or stop. Kotha also stops by itself after a minute without words.`;
$('shortcut').textContent = keys ? 'Starts and stops Kotha in any app.' : 'Your desktop does not let Kotha set one. Add a shortcut in its keyboard settings that runs: kotha-desktop --toggle';
$('keys').innerHTML = keys && pressed;
$('version').textContent = `Version ${version}`;
$('release').textContent = `Kotha ${version}`;
$('startup').hidden = $('first-login').hidden = login !== 'true';

const tabs = [...document.querySelectorAll('[data-tab]')];
function open(name) {
  for (const button of tabs) {
    const on = button.dataset.tab === name;
    button.setAttribute('aria-selected', on);
    button.tabIndex = on ? 0 : -1;
    $(button.dataset.tab).hidden = !on;
  }
}
open(first === 'true' ? 'permissions' : tab);
kotha.onTab(open);
for (const button of tabs) button.onclick = () => open(button.dataset.tab);
document.querySelector('nav').onkeydown = ({ key }) => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[key];
  if (!step) return;
  const next = tabs.at((tabs.indexOf(document.activeElement) + step) % tabs.length);
  next.focus();
  next.click();
};

const UPDATES = {
  latest: 'You have the latest version.',
  checking: 'Checking for a newer version…',
  downloading: (update) => `Downloading version ${update.version}…`,
  ready: (update) => `Version ${update.version} is ready.`,
  failed: 'Could not check. Look at your internet connection and try again.',
};
let ready = false;

kotha.onState(({ needs, asked, languages, lang, mic, moved, login: atLogin, update }) => {
  for (const row of document.querySelectorAll('[data-need]')) {
    const { need } = row.dataset;
    row.hidden = !(need in needs) || (need === 'background' && needs[need]); // Only there when it is a problem.
    row.classList.toggle('ok', Boolean(needs[need]));
  }
  $('again').hidden = needs.typing || !asked.includes('typing');
  const allowed = Object.values(needs).every(Boolean);
  $('done').textContent = allowed ? 'Done' : 'Skip for now';
  $('done').classList.toggle('alt', !allowed);

  if (!$('lang').length) $('lang').append(...Object.entries(languages).map(([code, label]) => new Option(label, code)));
  if (document.activeElement !== $('lang')) $('lang').value = lang;
  $('mic').checked = mic;
  $('login').checked = atLogin;
  $('top').hidden = !moved;
  $('place').textContent = moved ? 'Where you dragged the bar.' : 'At the top of the screen. Drag the bar to put it anywhere else.';

  ready = update.state === 'ready';
  const text = UPDATES[update.state];
  const line = typeof text === 'function' ? text(update) : text;
  if ($('update').textContent !== line) $('update').textContent = line;
  $('check').textContent = ready ? 'Restart and update' : 'Check for updates';
  $('check').disabled = ['checking', 'downloading'].includes(update.state);
});

$('needs').onclick = ({ target }) => { if (target.localName === 'button') kotha.send('allow', target.closest('li').dataset.need); };
$('start').onclick = () => { $('pad').focus(); kotha.send('mic'); };
$('done').onclick = () => kotha.send('done', $('first-login').querySelector('input').checked);
$('lang').onchange = ({ target }) => kotha.send('set', { lang: target.value });
$('mic').onchange = ({ target }) => kotha.send('set', { mic: target.checked });
$('login').onchange = ({ target }) => kotha.send('set', { login: target.checked });
$('top').onclick = () => kotha.send('top');
$('check').onclick = () => kotha.send(ready ? 'update' : 'check');
$('details').onclick = ({ target }) => { kotha.send('details'); target.textContent = 'Copied'; setTimeout(() => { target.textContent = 'Copy details'; }, 2000); };
for (const button of document.querySelectorAll('[data-open]')) button.onclick = () => kotha.send('open', button.dataset.open);
