// Turns speech into text with the browser already on the computer, running out of sight.
// Electron has no speech service of its own, and Apple's and Windows' do not know Bangla.
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { app, systemPreferences } from 'electron';
import puppeteer from 'puppeteer-core';

/** Files the extension and this app share. */
export const SHARED = new URL(app.isPackaged ? './extension/' : '../extension/', import.meta.url);

const { ProgramFiles, 'ProgramFiles(x86)': ProgramFilesX86, LOCALAPPDATA } = process.env;
const BROWSERS = {
  darwin: ['Google Chrome', 'Microsoft Edge'].flatMap((name) => ['/', homedir()].map((root) => join(root, `Applications/${name}.app/Contents/MacOS/${name}`))),
  win32: ['Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe'].flatMap((path) => [ProgramFiles, ProgramFilesX86, LOCALAPPDATA].filter(Boolean).map((root) => join(root, path))),
  linux: ['/usr/bin/google-chrome-stable', '/usr/bin/google-chrome', '/usr/bin/microsoft-edge-stable'],
};

export const browserPath = () => BROWSERS[process.platform].find(existsSync);

// Nothing is loaded from this address: the page below is served to it from here.
const PAGE = 'https://kotha.internal/';
// offscreen.js is the extension's own listener. It only needs something shaped like the extension's port.
const PORT = `
let connect, receive;
globalThis.chrome = { runtime: { onConnect: { addListener: (listener) => { connect = listener; } } } };
globalThis.begin = (lang) => {
  connect({ name: 'dictation', postMessage: tell, disconnect() {}, onDisconnect: { addListener() {} }, onMessage: { addListener: (listener) => { receive = listener; } } });
  receive({ type: 'start', lang });
};
globalThis.ask = (message) => receive(message);`;

/** The hidden page, once open. The tests speak through it. */
export let page;
let tell = () => {};

async function open() {
  const executablePath = browserPath();
  if (!executablePath) throw new Error('no-browser');
  const fake = globalThis.kothaTestEngine ?? '';
  if (process.platform === 'darwin' && !fake && !(await systemPreferences.askForMediaAccess('microphone'))) throw new Error('not-allowed');
  const browser = await puppeteer.launch({ executablePath, pipe: true, ignoreDefaultArgs: ['--disable-background-networking'] });
  try {
    await browser.defaultBrowserContext().overridePermissions(PAGE, ['microphone']);
    page = await browser.newPage();
    await page.exposeFunction('tell', (message) => tell(message));
    await page.setRequestInterception(true);
    page.on('request', (request) => request.respond({ contentType: 'text/html', body: `<script>${fake}${PORT}</script><script>${readFileSync(new URL('offscreen.js', SHARED), 'utf8')}</script>` }));
    await page.goto(PAGE);
  } catch (error) {
    await browser.close();
    throw error;
  }
  // offscreen.js closes its page after half a minute without dictation.
  page.on('close', () => browser.close().catch(() => {}));
  browser.on('disconnected', () => {
    page = null;
    tell({ type: 'ended', error: 'closed' });
  });
}

/** Starts listening. onMessage gets what offscreen.js reports: listening, speech, interim, final, ended. */
export async function listen(lang, onMessage) {
  if (!page) await open();
  tell = (message) => {
    if (message.type === 'ended') tell = () => {};
    onMessage(message);
  };
  await page.evaluate((code) => begin(code), lang);
}

/** message: { type: 'stop' } or { type: 'language', lang } */
export const ask = (message) => page?.evaluate((value) => ask(value), message).catch(() => {});

export const quit = async () => page?.browser().close();
