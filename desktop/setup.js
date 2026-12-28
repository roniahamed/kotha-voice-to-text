// The window that asks for what Kotha needs: on the first start, and whenever Kotha is opened again.
import { fileURLToPath } from 'node:url';
import { app, BrowserWindow, ipcMain, shell, systemPreferences } from 'electron';
import { browserPath, SHARED } from './speech.js';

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
};
const asked = new Set();
let window = null;

export const settingUp = () => Boolean(window);

/** keys: the shortcut, or null where only the mic starts Kotha. first: not set up yet. */
export async function openSetup({ keys, first }) {
  if (window) return window.show();
  window = new BrowserWindow({
    width: 980, height: 690, resizable: false, maximizable: false, fullscreenable: false, show: false, title: 'Kotha',
    titleBarStyle: MAC ? 'hiddenInset' : 'default', autoHideMenuBar: true, backgroundColor: '#ffffff',
    icon: fileURLToPath(new URL('icons/128.png', SHARED)),
    webPreferences: { preload: fileURLToPath(new URL('preload.cjs', import.meta.url)) },
  });
  let before;
  const look = () => {
    const needs = Object.fromEntries(Object.entries(NEEDS).map(([name, { ok }]) => [name, ok()]));
    window.webContents.send('state', { needs, asked: [...asked] });
    // The user is in the system's settings when this happens, so bring them back.
    if (before && Object.keys(needs).some((name) => needs[name] && !before[name])) front();
    before = needs;
  };
  const front = () => { window.show(); if (MAC) app.focus({ steal: true }); };
  let timer; // The system does not tell when something is allowed.
  window.on('closed', () => { clearInterval(timer); window = null; });
  const login = MAC || WINDOWS ? first || app.getLoginItemSettings().openAtLogin : '';
  await window.loadFile(fileURLToPath(new URL('setup.html', import.meta.url)), { query: { shared: SHARED.href, os: process.platform, keys: keys ?? '', login: String(login) } });
  if (!window) return;
  look();
  timer = setInterval(look, 1000);
  front();
}

ipcMain.on('allow', (_event, name) => {
  const { ask, page } = NEEDS[name];
  if (!ask?.()) shell.openExternal(page);
  asked.add(name);
});

export function closeSetup(openAtLogin) {
  if (app.isPackaged && (MAC || WINDOWS)) app.setLoginItemSettings({ openAtLogin });
  window?.close();
}
