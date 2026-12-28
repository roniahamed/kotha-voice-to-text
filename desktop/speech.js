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
globalThis.ask = (message) => receive(message);
window.close = () => tell({ type: 'idle' }); // offscreen.js, after half a minute without dictation.`;

/** The hidden page, once open. The tests speak through it. */
export let page;
let session = null; // The dictation going on.
let cut = false;

/** macOS closes the hidden browser half a minute after it opens when the user does not let it run in the background. */
export const cutOff = () => cut;

async function open() {
  const executablePath = browserPath();
  if (!executablePath) throw new Error('no-browser');
  const fake = globalThis.kothaTestEngine ?? '';
  if (process.platform === 'darwin' && !fake && !(await systemPreferences.askForMediaAccess('microphone'))) throw new Error('not-allowed');
  const browser = await puppeteer.launch({ executablePath, pipe: true, ignoreDefaultArgs: ['--disable-background-networking'] });
  const opened = Date.now();
  let tab;
  try {
    await browser.defaultBrowserContext().overridePermissions(PAGE, ['microphone']);
    tab = await browser.newPage();
    await tab.exposeFunction('tell', (message) => {
      if (message.type !== 'idle') return tell(message);
      if (session || page !== tab) return;
      page = null;
      if (Date.now() - opened > 50_000) cut = false;
      browser.close().catch(() => {});
    });
    await tab.setRequestInterception(true);
    tab.on('request', (request) => request.respond({ contentType: 'text/html', body: `<script>${fake}${PORT}</script><script>${readFileSync(new URL('offscreen.js', SHARED), 'utf8')}</script>` }));
    await tab.goto(PAGE);
  } catch (error) {
    await browser.close();
    throw error;
  }
  tab.on('error', () => browser.close().catch(() => {})); // The page crashed.
  browser.on('disconnected', () => {
    if (page !== tab) return; // Closed by us.
    page = null;
    const age = Date.now() - opened;
    if (process.platform === 'darwin') cut = age > 25_000 && age < 50_000;
    if (session) again(age);
  });
  page = tab;
}

function tell(message) {
  if (!session) return;
  const { onMessage } = session;
  if (message.type === 'interim') session.words = message.text;
  else if (message.type === 'final') session.words = '';
  else if (message.type === 'ended') session = null;
  onMessage(message);
}

async function connect() {
  const mine = session;
  if (!page) await open();
  if (page && session === mine) await page.evaluate((code) => begin(code), mine.lang);
  if (mine.stopping) ask({ type: 'stop' }); // Asked before the browser was ready.
}

// The browser closed in the middle of a dictation: keep the words it had not finished, and go on in a new one.
function again(age) {
  if (session.words) tell({ type: 'final', text: session.words });
  if (session.stopping) return tell({ type: 'ended', error: null });
  if (age < 5000) return tell({ type: 'ended', error: 'closed' }); // It would only close again.
  connect().catch((error) => tell({ type: 'ended', error: error.message }));
}

/** Starts listening. onMessage gets what offscreen.js reports: listening, speech, interim, final, ended. */
export async function listen(lang, onMessage) {
  session = { lang, onMessage, words: '', stopping: false };
  await connect().catch((error) => tell({ type: 'ended', error: error.message }));
}

/** message: { type: 'stop' } or { type: 'language', lang } */
export function ask(message) {
  if (session && message.type === 'stop') session.stopping = true;
  if (session && message.type === 'language') session.lang = message.lang;
  page?.evaluate((value) => ask(value), message).catch(() => {});
}

export async function quit() {
  session = null;
  const open = page;
  page = null;
  await open?.browser().close();
}
