// Types text into the app in front.
import { execFile, execFileSync, spawn } from 'node:child_process';
import { promisify } from 'node:util';
import { setTimeout as wait } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { app, clipboard, systemPreferences } from 'electron';

const run = promisify(execFile);
// Programs cannot be started from inside the app's archive.
const file = (name) => fileURLToPath(new URL(name, import.meta.url)).replace('app.asar', 'app.asar.unpacked');
const HELPERS = {
  darwin: () => spawn(file('bin/kotha-type'), { stdio: ['pipe', 'ignore', 'inherit'] }),
  win32: () => spawn('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', file('type.ps1')], { stdio: ['pipe', 'ignore', 'inherit'], windowsHide: true }),
};
let helper;
let queue = Promise.resolve();
app.on('quit', () => helper?.kill());

/** Gets ready to type. False if this computer does not let apps type into each other. */
export function prepare() {
  if (process.platform === 'linux') {
    // Wayland keeps apps apart, so there the words go to the clipboard.
    if (process.env.XDG_SESSION_TYPE === 'wayland') return false;
    try { execFileSync('xdotool', ['version']); return true; } catch { return false; }
  }
  if (process.platform === 'darwin' && !systemPreferences.isTrustedAccessibilityClient(!globalThis.kothaTestEngine)) return false;
  if (!helper) {
    helper = HELPERS[process.platform]();
    helper.on('error', console.error);
    helper.on('close', () => { helper = null; });
    helper.stdin.on('error', console.error);
  }
  return true;
}

export function type(text) {
  if (!text) return;
  if (process.platform === 'linux') queue = queue.then(() => paste(text)).catch(console.error);
  else helper?.stdin.write(`${Buffer.from(text).toString('base64')}\n`);
}

// xdotool's own typing loses Bangla letters, so on Linux the text is pasted.
async function paste(text) {
  const previous = await clipboard.readText();
  await clipboard.writeText(text);
  await run('xdotool', ['key', '--clearmodifiers', 'ctrl+v']);
  await wait(300); // The app in front reads the clipboard a moment later.
  if (await clipboard.readText() === text) await clipboard.writeText(previous);
}
