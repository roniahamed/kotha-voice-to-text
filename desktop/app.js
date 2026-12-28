import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { app, BrowserWindow, clipboard, globalShortcut, ipcMain, Menu, nativeImage, screen, shell, Tray } from 'electron';
import { ask, listen, page, quit, SHARED } from './speech.js';
import { prepare, type } from './type.js';
import { createWriter } from './writer.js';

for (const name of ['english-words', 'writing', 'local-language']) await import(new URL(`${name}.js`, SHARED));
const { compose, listenFor, preview } = globalThis.kothaWriting;
const LANGUAGES = globalThis.kothaLanguages;

const SHORTCUT = 'Alt+Shift+K';
const KEYS = process.platform === 'darwin' ? '⌥⇧K' : SHORTCUT;
const PASTE = process.platform === 'darwin' ? '⌘V' : 'Ctrl+V';
const SMALL = { width: 60, height: 54 };
const WIDE = { width: 540, height: 78 };
const QUIET = 60_000; // The microphone closes by itself after a minute without words.
const PAUSE = 1500;
const ERRORS = {
  'no-browser': 'Kotha needs Google Chrome to hear you.',
  'not-allowed': 'Kotha needs your microphone.',
  'audio-capture': 'No microphone found. Connect one and try again.',
  network: 'Could not reach the speech service. Check your internet connection.',
  'language-not-supported': 'That language is not available. Choose another.',
};
const FIXES = {
  'no-browser': ['Get Chrome', 'https://www.google.com/chrome/'],
  'not-allowed': process.platform === 'darwin' ? ['Open settings', 'x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone'] : null,
};

app.dock?.hide();

const store = join(app.getPath('userData'), 'settings.json');
let settings = {};
try { settings = JSON.parse(readFileSync(store, 'utf8')); } catch { /* First start. */ }
if (!LANGUAGES[settings.lang]) settings.lang = globalThis.kothaLocalLanguage(Object.keys(LANGUAGES), undefined, app.getPreferredSystemLanguages());
const save = (change) => writeFileSync(store, JSON.stringify(Object.assign(settings, change)));

let state = { text: '', speaking: false, button: '' };
let onButton = hide;
let dictating = false;
let stopping = false;
let writer;
let copied = null; // Words kept on the clipboard, when they cannot be typed.
let quietTimer;
let pauseTimer;

const bar = new BrowserWindow({
  ...SMALL, show: false, frame: false, transparent: true, resizable: false, hasShadow: false, skipTaskbar: true,
  alwaysOnTop: true, focusable: false, // Clicking it must not take the cursor out of the app being typed in.
  type: process.platform === 'darwin' ? 'panel' : undefined,
  webPreferences: { preload: fileURLToPath(new URL('preload.cjs', import.meta.url)) },
});
bar.setAlwaysOnTop(true, 'screen-saver');
bar.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true, skipTransformProcessType: true });
await bar.loadFile(fileURLToPath(new URL('bar.html', import.meta.url)));

// The spot is where the user put the small mic. The wide bar moves aside only as far as the screen needs.
const { workArea } = screen.getPrimaryDisplay();
let spot = settings.spot ?? { x: workArea.x + workArea.width - 90, y: workArea.y + workArea.height - 170 };
function place() {
  const size = state.text ? WIDE : SMALL;
  const { workArea: area } = screen.getDisplayNearestPoint(spot);
  const within = (value, start, room) => Math.round(Math.max(start, Math.min(value, start + room)));
  bar.setBounds({ x: within(spot.x, area.x, area.width - size.width), y: within(spot.y, area.y, area.height - size.height), ...size });
}

function show(change) {
  state = { ...state, ...change };
  bar.webContents.send('state', { ...state, lang: LANGUAGES[settings.lang] });
  place();
  if (state.text || !settings.hidden) bar.showInactive(); else bar.hide();
}

function hide() {
  show({ text: '', speaking: false });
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

function onSpeech({ type: kind, text, on, error }) {
  if (kind === 'listening') show({ text: copied === null ? 'Listening…' : `Listening… Then press ${PASTE} to paste.` });
  else if (kind === 'speech') show({ speaking: on });
  else if (kind === 'interim' && text) {
    clearTimeout(pauseTimer); // Still talking, so the sentence may go on.
    heard();
    show({ text: preview(text, settings.lang) });
  } else if (kind === 'final' && text.trim()) {
    heard();
    put(writer.phrase(text, settings.lang));
    show({ text: preview(text, settings.lang) });
    clearTimeout(pauseTimer);
    pauseTimer = setTimeout(() => put(writer.rest()), PAUSE);
  } else if (kind === 'ended') finish(error);
}

function finish(error) {
  clearTimeout(quietTimer);
  clearTimeout(pauseTimer);
  put(writer.rest());
  dictating = false;
  if (error) {
    const [button, address] = FIXES[error] ?? [];
    message(ERRORS[error] ?? 'Dictation stopped unexpectedly. Start it again.', button, address && (() => { shell.openExternal(address); hide(); }));
  } else if (copied) message(`Copied. Press ${PASTE} to paste.`);
  else hide();
}

async function start() {
  dictating = true;
  stopping = false;
  writer = createWriter(compose);
  copied = prepare() ? null : '';
  message('Starting…', 'Stop', stop);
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
  ask({ type: 'stop' });
}

const toggle = () => (dictating ? stop() : start());

function choose(lang) {
  save({ lang });
  if (dictating) ask({ type: 'language', lang: listenFor(lang) });
  tray.setContextMenu(menu());
  show();
}

const languages = () => Object.entries(LANGUAGES).map(([code, label]) => ({ label, type: 'radio', checked: code === settings.lang, click: () => choose(code) }));
const menu = () => Menu.buildFromTemplate([
  { label: `Start or stop (${KEYS})`, click: toggle },
  { label: 'Language', submenu: languages() },
  { label: 'Show the mic on screen', type: 'checkbox', checked: !settings.hidden, click: ({ checked }) => { save({ hidden: !checked }); show(); } },
  { type: 'separator' },
  { label: 'Kotha website', click: () => shell.openExternal('https://kotha.softnove.com/') },
  { label: 'Quit Kotha', click: () => app.quit() },
]);

const icon = nativeImage.createFromPath(fileURLToPath(new URL('icons/32.png', SHARED)));
const tray = new Tray(process.platform === 'darwin' ? icon.resize({ width: 18, height: 18 }) : icon);
tray.setToolTip('Kotha');
tray.setContextMenu(menu());

ipcMain.on('mic', toggle);
ipcMain.on('main', () => onButton());
ipcMain.on('languages', () => Menu.buildFromTemplate(languages()).popup({ window: bar }));
ipcMain.on('menu', () => menu().popup({ window: bar }));
ipcMain.on('move', (_event, to) => { spot = to; place(); });
ipcMain.on('moved', () => save({ spot }));
globalShortcut.register(SHORTCUT, toggle);
app.on('second-instance', () => { save({ hidden: false }); show(); });
app.on('window-all-closed', () => {});

// Closes the hidden browser first, so it can clear away its files.
app.on('before-quit', (event) => {
  if (!page) return;
  event.preventDefault();
  quit().finally(() => app.exit());
});

if (settings.spot || settings.hidden) hide();
else message(`Click where you write, then press ${KEYS} and speak. Drag me anywhere.`, 'OK', () => { save({ spot }); hide(); });
