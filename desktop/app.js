import { readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { app, BrowserWindow, clipboard, globalShortcut, ipcMain, Menu, nativeImage, screen, shell, Tray } from 'electron';
import { closeSetup, look, openAtLogin, openSetup, settingUp } from './setup.js';
import { ask, browserPath, cutOff, listen, page, quit, SHARED } from './speech.js';
import { prepare, release, type, WAYLAND } from './type.js';
import { checkForUpdates, updates, watchForUpdates } from './updates.js';
import { createWriter } from './writer.js';

for (const name of ['english-words', 'writing', 'local-language']) await import(new URL(`${name}.js`, SHARED));
const { compose, listenFor, preview } = globalThis.kothaWriting;
const LANGUAGES = globalThis.kothaLanguages;

const KEY_NAMES = {
  darwin: { Control: '⌃', Alt: '⌥', Shift: '⇧', Meta: '⌘' },
  win32: { Control: 'Ctrl', Meta: 'Win' },
}[process.platform] ?? { Control: 'Ctrl', Meta: 'Super' };
const keysOf = (keys) => keys.split('+').map((key) => KEY_NAMES[key] ?? key);
const PASTE = process.platform === 'darwin' ? '⌘V' : 'Ctrl+V';
const SMALL = { width: 60, height: 54 };
const WIDE = { width: 616, height: 78 };
const QUIET = 60_000; // The microphone closes by itself after a minute without words.
const PAUSE = 1500;
const ERRORS = {
  'no-browser': 'Kotha needs Google Chrome to hear you.',
  'not-allowed': 'Kotha needs your microphone.',
  'audio-capture': 'No microphone found. Connect one and try again.',
  network: 'Could not reach the speech service. Check your internet connection.',
  'language-not-supported': 'That language is not available. Choose another.',
  'service-not-allowed': 'Chrome’s speech service is turned off or blocked on this computer.',
  aborted: 'Another program keeps taking the microphone. Close it and try again.',
  closed: 'Chrome closes as soon as Kotha opens it. Restart your computer and try again.',
};

app.dock?.hide();

const store = join(app.getPath('userData'), 'settings.json');
let settings = {};
try { settings = JSON.parse(readFileSync(store, 'utf8')); } catch { /* First start. */ }
if (!LANGUAGES[settings.lang]) settings.lang = globalThis.kothaLocalLanguage(Object.keys(LANGUAGES), undefined, app.getPreferredSystemLanguages());
if (!settings.ready) delete settings.spot; // Up to version 1.5 this was the place of a mic that never left the screen.
const save = (change) => writeFileSync(store, JSON.stringify(Object.assign(settings, change)));

let state = { text: '', speaking: false, button: '' };
let onButton = hide;
let dictating = false;
let stopping = false;
let writer;
let copied = null; // Words kept on the clipboard, when they cannot be typed.
let quietTimer;
let pauseTimer;
let update = null; // A newer version, waiting to be installed.
let problem = 'none'; // The last failure, for the details people send with a question.

const bar = new BrowserWindow({
  ...SMALL, show: false, frame: false, transparent: true, resizable: false, hasShadow: false, skipTaskbar: true,
  alwaysOnTop: true, focusable: false, // Clicking it must not take the cursor out of the app being typed in.
  type: process.platform === 'darwin' ? 'panel' : undefined,
  webPreferences: { preload: fileURLToPath(new URL('preload.cjs', import.meta.url)) },
});
bar.setAlwaysOnTop(true, 'screen-saver');
bar.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true, skipTransformProcessType: true });
await bar.loadFile(fileURLToPath(new URL('bar.html', import.meta.url)));

// The words show at the top of the screen in use, until the user drags them to a spot of their own.
let spot = settings.spot;
let area;
function place() {
  const size = state.text ? WIDE : SMALL;
  if (spot || !bar.isVisible()) area = screen.getDisplayNearestPoint(spot ?? screen.getCursorScreenPoint()).workArea;
  const to = spot ?? (state.text ? { x: area.x + (area.width - size.width) / 2, y: area.y } : { x: area.x + area.width - 90, y: area.y + area.height - 170 });
  const within = (value, start, room) => Math.round(Math.max(start, Math.min(value, start + room)));
  bar.setBounds({ x: within(to.x, area.x, area.width - size.width), y: within(to.y, area.y, area.height - size.height), ...size });
}

// Between dictations the mic is off the screen, unless the user wants it there or no shortcut can start Kotha.
const micStays = () => settings.mic ?? !hasShortcut;

function show(change) {
  state = { ...state, ...change };
  const visible = state.text || micStays();
  takeEscape(Boolean(state.text));
  if (!visible) bar.hide();
  bar.webContents.send('state', { ...state, lang: LANGUAGES[settings.lang] });
  if (!visible) return;
  place();
  bar.showInactive();
}

// Esc puts away whatever the bar shows. Without the bar, Esc belongs to the other apps.
function takeEscape(on) {
  if (WAYLAND || on === globalShortcut.isRegistered('Escape')) return;
  if (on) globalShortcut.register('Escape', () => (dictating ? stop() : hide()));
  else globalShortcut.unregister('Escape');
}

function hide() {
  onButton = hide;
  show({ text: '', speaking: false });
  installUpdate();
}

// Installs a waiting update when nobody is dictating. On Linux it asks first, because a password is needed.
// now: the user asked for it.
function installUpdate(now = false) {
  if (!update || dictating || (!now && (state.text || settingUp()))) return;
  const { version, install } = update;
  update = null;
  const go = async () => {
    hide();
    save({ tried: version }); // A version that fails to install must not restart the app again and again.
    await quit();
    install();
  };
  if (now) go();
  else if (process.platform === 'linux') {
    message(`Kotha ${version} is ready. It needs your password.`, 'Update', go);
    setTimeout(() => { if (onButton === go) hide(); }, 30_000); // Offered again at the next check.
  } else if (settings.tried !== version) go();
}

function message(text, button = 'Close', action = hide) {
  onButton = action;
  show({ text, button, speaking: false });
}

function put(text) {
  if (copied === null) return type(text);
  copied += text;
  if (copied) clipboard.writeText(copied).catch(console.error);
}

function heard() {
  clearTimeout(quietTimer);
  quietTimer = setTimeout(stop, QUIET);
}

function onSpeech({ type: kind, text, on, error, stuck }) {
  if (kind === 'listening' && stuck && !stopping) {
    problem = 'the browser heard speech but sent no words';
    show({ speaking: false, text: 'I hear you, but no words are coming back. Check your internet connection.' });
  } else if (kind === 'listening' && !stopping) show({ speaking: false, text: copied === null ? 'Listening…' : `Listening… Then press ${PASTE} to paste.` });
  else if (kind === 'speech') show({ speaking: on });
  else if (kind === 'interim' && text) {
    clearTimeout(pauseTimer); // Still talking, so the sentence may go on.
    heard();
    show({ text: preview(text, settings.lang), speaking: true });
  } else if (kind === 'final' && text.trim()) {
    heard();
    put(writer.phrase(text, settings.lang));
    show({ text: preview(text, settings.lang) });
    clearTimeout(pauseTimer);
    pauseTimer = setTimeout(() => { put(writer.rest()); show({ speaking: false }); }, PAUSE);
  } else if (kind === 'ended') finish(error);
}

function finish(error) {
  clearTimeout(quietTimer);
  clearTimeout(pauseTimer);
  put(writer.rest());
  release();
  dictating = false;
  if (error) {
    console.error(error);
    problem = error;
    const fix = ['no-browser', 'not-allowed'].includes(error);
    message(ERRORS[error] ?? 'Dictation stopped unexpectedly. Start it again.', fix ? 'Set up' : undefined, fix ? () => { hide(); setUp(); } : undefined);
  } else if (copied) message(`Copied. Press ${PASTE} to paste.`);
  else if (cutOff() && !toldCutOff) {
    toldCutOff = true;
    problem = 'macOS closed the hidden Chrome';
    message('Your Mac keeps closing Chrome while Kotha listens, so some words get lost.', 'Fix this', () => { hide(); openWindow('permissions'); });
  } else hide();
}

let toldCutOff = false;
const openWindow = (tab) => openSetup({
  first: !settings.ready, tab,
  settings: () => ({
    keys: hasShortcut ? keysOf(shortcut) : null, refused: refused && keysOf(refused), wayland: WAYLAND,
    languages: LANGUAGES, lang: settings.lang, mic: micStays(), moved: Boolean(spot), update: updates,
  }),
});

let asked = false;
function setUp() {
  asked = true;
  openWindow('permissions');
}

async function start() {
  dictating = true;
  stopping = false;
  message(WAYLAND ? 'If asked, turn on “Allow Remote Interaction” and choose Share.' : 'Starting…', 'Stop', stop);
  const canType = await prepare();
  // Asks once each time the app runs. After that the words are copied instead.
  if (!canType && process.platform === 'darwin' && !asked) {
    dictating = false;
    hide();
    return setUp();
  }
  writer = createWriter(compose);
  copied = canType ? null : '';
  heard();
  try {
    await listen(listenFor(settings.lang), onSpeech);
    if (stopping) stop(); // Asked to stop before the browser was ready.
  } catch (error) {
    finish(error.message);
  }
}

function stop() {
  stopping = true;
  if (dictating) show({ text: 'Finishing…', speaking: false });
  ask({ type: 'stop' });
}

const toggle = () => (dictating ? stop() : start());

function choose(lang) {
  save({ lang });
  if (dictating) ask({ type: 'language', lang: listenFor(lang) });
  tray.setContextMenu(menu());
  show();
}

let shortcut = settings.shortcut ?? 'Alt+Shift+K';
let refused = ''; // The keys tried last, if another program has them.
let hasShortcut;
function useShortcut(keys) {
  const register = (wanted) => { try { return globalShortcut.register(wanted, toggle); } catch { return false; } };
  globalShortcut.unregister(shortcut);
  refused = register(keys) ? '' : keys;
  if (!refused) shortcut = keys;
  // Wayland keeps the shortcut to itself while another app is in front.
  hasShortcut = (!refused || register(shortcut)) && !WAYLAND;
}
useShortcut(shortcut);

const languages = () => Object.entries(LANGUAGES).map(([code, label]) => ({ label, type: 'radio', checked: code === settings.lang, click: () => choose(code) }));
const menu = () => Menu.buildFromTemplate([
  { label: hasShortcut ? `Start or stop (${keysOf(shortcut).join(process.platform === 'darwin' ? '' : '+')})` : 'Start or stop', click: toggle },
  { label: 'Language', submenu: languages() },
  { type: 'separator' },
  { label: 'Settings…', click: () => openWindow('settings') },
  { label: 'Help', click: () => openWindow('help') },
  { label: `About Kotha ${app.getVersion()}`, click: () => openWindow('about') },
  { type: 'separator' },
  { label: 'Quit Kotha', click: () => app.quit() },
]);

const icon = nativeImage.createFromPath(fileURLToPath(new URL('icons/32.png', SHARED)));
const tray = new Tray(process.platform === 'darwin' ? icon.resize({ width: 18, height: 18 }) : icon);
tray.setToolTip('Kotha');
tray.setContextMenu(menu());
if (process.platform === 'win32') tray.on('click', () => tray.popUpContextMenu());

ipcMain.on('mic', toggle);
ipcMain.on('main', () => onButton());
ipcMain.on('languages', () => Menu.buildFromTemplate(languages()).popup({ window: bar }));
ipcMain.on('menu', () => menu().popup({ window: bar }));
ipcMain.on('move', (_event, to) => { spot = to; place(); });
ipcMain.on('moved', () => save({ spot }));
ipcMain.on('done', (_event, login) => { save({ ready: true }); openAtLogin(login); closeSetup(); });
// While the user presses new keys, the old ones must not start Kotha.
ipcMain.on('record', ({ sender }, on) => {
  if (!on) return useShortcut(shortcut);
  globalShortcut.unregister(shortcut);
  sender.once('destroyed', () => useShortcut(shortcut)); // The window was closed halfway.
});
ipcMain.on('set', (_event, { lang, mic, login, keys }) => {
  if (lang in LANGUAGES) choose(lang);
  if (mic !== undefined) { save({ mic }); show(); }
  if (login !== undefined) openAtLogin(login);
  if (keys) {
    useShortcut(keys);
    if (!refused) save({ shortcut });
    tray.setContextMenu(menu());
    show();
    look();
  }
});
ipcMain.on('top', () => { spot = undefined; save({ spot }); show(); });
ipcMain.on('check', () => checkForUpdates());
ipcMain.on('update', () => installUpdate(true));
const SITE = 'https://kotha.softnove.com/';
const details = () => [
  `Kotha ${app.getVersion()}`, `${process.platform} ${process.getSystemVersion()} ${process.arch}`, `Browser: ${basename(browserPath() ?? 'none')}`,
  `Language: ${settings.lang}`, `Shortcut: ${hasShortcut ? shortcut : 'not available'}`, `Last problem: ${problem}`,
].join('\n');
ipcMain.on('open', (_event, path) => shell.openExternal(new URL(path, SITE).href));
ipcMain.on('details', () => clipboard.writeText(details()));
// After the #, so the details stay in the browser until the user sends the form.
ipcMain.on('report', () => shell.openExternal(`${SITE}report#${encodeURIComponent(`${{ darwin: 'mac', win32: 'windows' }[process.platform] ?? 'linux'}\n${details()}`)}`));
// "kotha-desktop --toggle" is for a keyboard shortcut set in the desktop's own settings, which Wayland needs.
app.on('second-instance', (_event, argv) => {
  if (argv.includes('--toggle')) toggle(); else openWindow();
});
app.on('activate', () => openWindow()); // Opened again on a Mac.
app.on('window-all-closed', () => {});
watchForUpdates((version, install) => { update = { version, install }; installUpdate(); });

// Closes the hidden browser first, so it can clear away its files.
app.on('before-quit', (event) => {
  if (!page) return;
  event.preventDefault();
  quit().finally(() => app.exit());
});

hide();
if (!settings.ready) setUp();
