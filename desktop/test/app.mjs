// Runs the real app with a fake speech engine, and lets it type into a window as it would into any other app.
// The fake matters: the browser's own engine would listen to the real microphone.
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { app, BrowserWindow, clipboard } from 'electron';
import { FAKE_ENGINE } from '../../test/fake-engine.mjs';

globalThis.kothaTestEngine = FAKE_ENGINE;
app.setPath('userData', mkdtempSync(join(tmpdir(), 'kotha-desktop-')));
writeFileSync(join(app.getPath('userData'), 'settings.json'), '{"lang":"bn-BD"}');
setTimeout(() => { console.error('Timed out'); app.exit(1); }, 90_000);

const until = async (check, what) => {
  for (let i = 0; i < 150; i++) {
    if (await check()) return;
    await wait(100);
  }
  throw new Error(`Waited too long: ${what}`);
};

process.on('unhandledRejection', (error) => { console.error(error); app.exit(1); });

app.whenReady().then(async () => {
  await import('../app.js');
  const speech = await import('../speech.js');
  const { prepare } = await import('../type.js');
  const [bar] = BrowserWindow.getAllWindows();
  const inBar = (code) => bar.webContents.executeJavaScript(code);
  const text = () => inBar(`document.querySelector('#text').textContent`);
  const small = () => inBar(`document.querySelector('#bar').classList.contains('small')`);
  const click = (id) => inBar(`document.querySelector('#${id}').click()`);
  const hear = (said, final = true) => speech.page.evaluate((t, f) => globalThis.engine.hear(t, f), said, final);
  const shot = async (name) => {
    if (!process.env.SHOTS) return;
    await wait(250);
    writeFileSync(join(process.env.SHOTS, `${name}.png`), (await bar.capturePage()).toPNG());
  };

  await until(async () => (await text()).startsWith('Click where you write'), 'first-start hint');
  await shot('hint');
  await click('main');
  await until(small, 'hint closes');
  await shot('mic');

  // Dragging moves it, does not start it, and the place is kept.
  const { x, y } = bar.getBounds();
  const mouse = (type, dx, dy) => bar.webContents.sendInputEvent({ type, x: 30 + dx, y: 27 + dy, globalX: x + 30 + dx, globalY: y + 27 + dy, button: 'left', clickCount: 1, modifiers: type === 'mouseMove' ? ['leftButtonDown'] : [] });
  mouse('mouseDown', 0, 0);
  mouse('mouseMove', -100, -60);
  mouse('mouseUp', -100, -60);
  await until(() => bar.getBounds().x !== x, 'the mic moves');
  await wait(200);
  assert.equal(await small(), true, 'a drag does not start dictation');

  // Dictates into the window in front.
  const other = new BrowserWindow({ width: 500, height: 300, x: 60, y: 60 });
  await other.loadURL('data:text/html,<textarea autofocus style="width:90%;height:200px"></textarea>');
  const area = () => other.webContents.executeJavaScript(`document.querySelector('textarea').value`);
  const canType = await prepare();
  other.focus();
  other.webContents.focus();
  await other.webContents.executeJavaScript(`document.querySelector('textarea').focus()`);
  await click('mic');
  await until(async () => (await text()).startsWith('Listening'), 'listening');
  assert.equal(await speech.page.evaluate(() => globalThis.engine.lang), 'bn-BD');
  await hear('কাল অফিসে', false);
  await until(async () => (await text()) === 'কাল office-এ', 'words so far');
  await shot('listening');
  await hear('কাল অফিসে মিটিং আছে');
  await hear('তুমি কখন আসবে');
  const expected = 'কাল office-এ meeting আছে। তুমি কখন আসবে?'.normalize('NFC');
  let written;
  await until(async () => (written = canType ? await area() : await clipboard.readText()) === expected, 'the words arrive').catch((error) => { throw new Error(`${error.message}, got: ${written}`); });
  console.log(canType ? 'Typed into another window' : 'Copied, because this computer does not let the app type');

  await click('main');
  await until(async () => (canType ? small() : (await text()).startsWith('Copied')), 'stops');
  assert.equal(await speech.page.evaluate(() => globalThis.engine.running), false, 'the microphone is off');
  if (!canType) await click('main');

  // Stop before the browser is ready still stops.
  await speech.quit();
  await until(() => !speech.page, 'browser closed');
  await click('mic');
  await click('main');
  await until(small, 'an early stop is kept');

  // A failure explains itself.
  await click('mic');
  await until(async () => (await text()).startsWith('Listening'), 'listening again');
  await speech.page.evaluate(() => globalThis.engine.finish('network'));
  await until(async () => (await text()).startsWith('Could not reach'), 'error shown');
  await shot('error');
  // Quitting closes the hidden browser too.
  const browser = speech.page.browser().process();
  app.on('quit', () => {
    assert.notEqual(browser.exitCode ?? browser.signalCode, null, 'the hidden browser is closed');
    console.log('Desktop app checks passed');
  });
  app.quit();
});
