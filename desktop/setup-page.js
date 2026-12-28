const $ = (id) => document.getElementById(id);
const { shared, os, login, first, tab, version } = Object.fromEntries(new URLSearchParams(location.search));

new FontFace('Manrope', `url("${shared}fonts/manrope.woff2")`, { weight: '200 800' }).load().then((font) => document.fonts.add(font), console.error);
for (const image of document.querySelectorAll('[data-icon]')) image.src = `${shared}icons/128.png`;
document.body.classList.add(os, first === 'true' ? 'first' : 'app');

const place = { darwin: 'in the menu bar at the top', win32: 'beside the clock, sometimes behind the ^ arrow' }[os] ?? 'in the system tray';
const kbd = (keys) => keys.map((key) => `<kbd>${key}</kbd>`).join(' ');

// Everything that names the shortcut. The user can change it while the window is open.
let recording = false;
let hint = ''; // Why the keys just pressed will not do.
let shown;
function showShortcut({ keys, refused, wayland }) {
  shown = { keys, refused, wayland };
  const pressed = keys && kbd(keys);
  const html = {
    where: `After this, Kotha waits ${place}. ${keys ? 'Press the shortcut' : 'Click the mic'} and speak: your words show at the top of the screen and land at your cursor.`,
    how: `Click the box, ${keys ? `press ${pressed}` : 'then the mic on your screen,'} and speak. ${wayland ? 'Do the same' : 'Press <kbd>Esc</kbd>'} to stop.`,
    'help-start': `${keys ? `Press ${pressed}` : 'Click the mic on your screen'}, or click the Kotha icon ${place} and choose Start or stop. ${wayland ? '' : '<kbd>Esc</kbd> stops it too. '}Kotha also stops by itself after a minute without words.`,
    shortcut: 'Starts and stops Kotha in any app.',
    keys: pressed ?? '',
    change: recording ? 'Cancel' : 'Change',
  };
  if (wayland) html.shortcut = 'Your desktop does not let Kotha set one. Add a shortcut in its keyboard settings that runs: kotha-desktop --toggle';
  else if (recording) Object.assign(html, { shortcut: hint || `Hold two or three keys together, such as ${kbd(os === 'darwin' ? ['⌃', '⌥', 'D'] : ['Ctrl', 'Alt', 'D'])}`, keys: 'Press your keys…' });
  else if (refused) html.shortcut = `${kbd(refused)} is taken by another program. Choose other keys.`;
  for (const [id, text] of Object.entries(html)) if ($(id).dataset.html !== text) $(id).innerHTML = $(id).dataset.html = text;
  $('change').hidden = wayland;
}

function record(on) {
  if (on === recording) return;
  recording = on;
  hint = '';
  kotha.send('record', on);
  showShortcut(shown);
}
$('change').onclick = () => record(!recording);
$('change').onblur = () => record(false);
$('change').onkeydown = (event) => {
  if (!recording) return;
  event.preventDefault();
  if (event.key === 'Escape') return record(false);
  // keyCode names the key itself: with ⌥ held, event.key is another letter.
  const { keyCode: code } = event;
  const works = code >= 112 && code <= 135;
  const key = works ? `F${code - 111}` : code === 32 ? 'Space' : /[A-Z0-9]/.test(String.fromCharCode(code)) && code < 91 && String.fromCharCode(code);
  if (!key) return; // Only ⌥, ⇧ and the like so far.
  const held = ['Control', 'Alt', 'Shift', 'Meta'].filter((name) => event.getModifierState(name));
  if (!works && !held.includes('Alt') && held.length < 2) {
    hint = `Other programs use that. Add ${kbd([os === 'darwin' ? '⌥' : 'Alt'])} to it.`;
    return showShortcut(shown);
  }
  recording = false;
  kotha.send('set', { keys: [...held, key].join('+') });
};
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

kotha.onState(({ keys, refused, wayland, needs, asked, languages, lang, mic, moved, login: atLogin, update }) => {
  showShortcut({ keys, refused, wayland });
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
$('fixes').onclick = () => kotha.send('open', `/help/${{ darwin: 'mac', win32: 'windows' }[os] ?? 'linux'}`);
$('report').onclick = () => kotha.send('report');
$('details').onclick = ({ target }) => { kotha.send('details'); target.textContent = 'Copied'; setTimeout(() => { target.textContent = 'Copy details'; }, 2000); };
for (const button of document.querySelectorAll('[data-open]')) button.onclick = () => kotha.send('open', button.dataset.open);
