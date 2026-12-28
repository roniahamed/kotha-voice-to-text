// Kotha's own window. The first start asks for what Kotha needs; after that it has the settings, the help and the version.
import { fileURLToPath } from 'node:url';
import { app, BrowserWindow, ipcMain, shell, systemPreferences } from 'electron';
import { browserPath, cutOff, SHARED } from './speech.js';

const MAC = process.platform === 'darwin';
const WINDOWS = process.platform === 'win32';
const PANE = 'x-apple.systempreferences:com.apple.preference.security?Privacy_';
const mic = () => systemPreferences.getMediaAccessStatus('microphone');

// What this kind of computer asks for. ask: shows the system's own question, or returns false if it was shown before. page: where to allow it then.
const NEEDS = {
  browser: { ok: () => Boolean(browserPath()), page: 'https://www.google.com/chrome/' },
  ...((MAC || WINDOWS) && { microphone: {
    ok: () => (MAC ? mic() === 'granted' : !['denied', 'restricted'].includes(mic())), // Windows never asks; it only has a switch that blocks.
    ask() {
      if (!MAC || mic() !== 'not-determined') return false;
      systemPreferences.askForMediaAccess('microphone');
      return true;
    },
    page: MAC ? `${PANE}Microphone` : 'ms-settings:privacy-microphone',
  } }),
  ...(MAC && { typing: {
    ok: () => systemPreferences.isTrustedAccessibilityClient(false),
    ask() {
      if (asked.has('typing')) return false;
      systemPreferences.isTrustedAccessibilityClient(true);
      return true;
    },
    page: `${PANE}Accessibility`,
  } }),
  // Only asked for once it has gone wrong. There is no way to look it up.
  ...(MAC && { background: { ok: () => !cutOff(), page: 'x-apple.systempreferences:com.apple.LoginItems-Settings.extension' } }),
};
const asked = new Set();
let window = null;
let before; // What was allowed at the last look.
let current;

export const settingUp = () => Boolean(window);
const canOpenAtLogin = MAC || WINDOWS;

/**
 * first: not set up yet. tab: settings, permissions, help or about.
 * settings: what the page shows of them, asked for every second.
 */
export async function openSetup({ first, tab, settings }) {
  if (window) {
    if (tab) window.webContents.send('tab', tab);
    return window.show();
  }
  window = new BrowserWindow({
    width: 980, height: 690, resizable: false, maximizable: false, fullscreenable: false, show: false, title: 'Kotha',
    titleBarStyle: MAC ? 'hiddenInset' : 'default', autoHideMenuBar: true, backgroundColor: '#ffffff',
    icon: fileURLToPath(new URL('icons/128.png', SHARED)),
    webPreferences: { preload: fileURLToPath(new URL('preload.cjs', import.meta.url)) },
  });
  before = null;
  current = settings;
  let timer; // The system does not tell when something is allowed.
  window.on('closed', () => { clearInterval(timer); window = null; });
  const about = { shared: SHARED.href, os: process.platform, login: String(canOpenAtLogin), first: String(first), tab: tab ?? 'settings', version: app.getVersion() };
  await window.loadFile(fileURLToPath(new URL('setup.html', import.meta.url)), { query: about });
  if (!window) return;
  look();
  timer = setInterval(look, 1000);
  front();
}

function front() {
  window.show();
  if (MAC) app.focus({ steal: true });
}

/** Shows the page how things are now. */
export function look() {
  if (!window) return;
  const needs = Object.fromEntries(Object.entries(NEEDS).map(([name, { ok }]) => [name, ok()]));
  window.webContents.send('state', { needs, asked: [...asked], login: canOpenAtLogin && app.getLoginItemSettings().openAtLogin, ...current() });
  // The user is in the system's settings when this happens, so bring them back.
  if (before && Object.keys(needs).some((name) => needs[name] && !before[name])) front();
  before = needs;
}

ipcMain.on('allow', (_event, name) => {
  const { ask, page } = NEEDS[name];
  if (!ask?.()) shell.openExternal(page);
  asked.add(name);
});

export function openAtLogin(on) {
  if (app.isPackaged && canOpenAtLogin) app.setLoginItemSettings({ openAtLogin: on });
}

export const closeSetup = () => window?.close();
