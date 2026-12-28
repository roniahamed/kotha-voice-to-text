// Types text into the app in front.
import { execFile, execFileSync, spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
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
export const WAYLAND = process.platform === 'linux' && process.env.XDG_SESSION_TYPE === 'wayland';
let helper;
let refused = false; // The desktop cannot let Kotha type, or the user said no. Asked again when the app next starts.
let queue = Promise.resolve();
app.on('quit', () => helper?.kill());

/** Gets ready to type. False if this computer does not let apps type into each other. prompt: let macOS ask the user. */
export async function prepare(prompt = false) {
  if (WAYLAND) return helper ? true : askDesktop();
  if (process.platform === 'linux') {
    try { execFileSync('xdotool', ['version']); return true; } catch { return false; }
  }
  if (process.platform === 'darwin' && !systemPreferences.isTrustedAccessibilityClient(prompt)) return false;
  if (!helper) {
    helper = HELPERS[process.platform]();
    helper.on('error', console.error);
    helper.on('close', () => { helper = null; });
    helper.stdin.on('error', console.error);
  }
  return true;
}

// Wayland keeps apps apart: only the desktop can let one type into another. It gives a token, so that it asks the user once.
function askDesktop() {
  if (refused) return false;
  const store = join(app.getPath('userData'), 'typing-token');
  let token = '';
  try { token = readFileSync(store, 'utf8'); } catch { /* Not asked yet. */ }
  const child = spawn('python3', [file('type-wayland.py')], { stdio: ['pipe', 'pipe', 'inherit'] });
  child.on('error', console.error);
  child.stdin.on('error', console.error);
  child.stdin.write(`${token}\n`);
  return new Promise((resolve) => {
    let allowed = false;
    createInterface(child.stdout).once('line', (line) => {
      allowed = true;
      writeFileSync(store, line.split(' ')[1] ?? '', { mode: 0o600 });
      helper = child;
      resolve(true);
    });
    child.on('close', () => {
      if (helper === child) helper = null;
      refused = !allowed;
      resolve(false);
    });
  });
}

/** Gives the permission to type back when dictation ends, so the desktop stops showing that it is in use. */
export function release() {
  if (WAYLAND) queue = queue.then(() => { helper?.stdin.end(); helper = null; });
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
  if (WAYLAND) {
    await clipboard.writeText(text, 'selection'); // Terminals paste this one.
    helper?.stdin.write('paste\n');
  } else await run('xdotool', ['key', '--clearmodifiers', 'ctrl+v']);
  await wait(300); // The app in front reads the clipboard a moment later.
  if (await clipboard.readText() === text) await clipboard.writeText(previous);
}
