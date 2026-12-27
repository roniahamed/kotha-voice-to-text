// Starts real Chrome with the extension and a fake speech engine, for the tests and for store/images.mjs.
// The fake matters: Chrome's own engine listens to the real microphone even when
// --use-fake-device-for-media-stream is set, so never run the extension here without it.
import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import puppeteer from 'puppeteer-core';

const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const FAKE_ENGINE = `
globalThis.webkitSpeechRecognition = class {
  constructor() { globalThis.engine = this; this.starts = 0; this.results = []; }
  start() { this.starts++; this.results = []; this.running = true; setTimeout(() => this.onstart()); }
  stop() { setTimeout(() => this.finish()); }
  abort() { this.running = false; }
  finish(error) { if (error) this.onerror({ error }); this.running = false; this.onend(); }
  hear(transcript, isFinal = true) {
    const result = Object.assign([{ transcript }], { isFinal });
    if (this.results.at(-1)?.isFinal === false) this.results.pop();
    this.results.push(result);
    this.onresult({ results: this.results, resultIndex: this.results.length - 1 });
  }
};`;

/** html: the page to dictate into. */
export async function launch(html, defaultViewport) {
  const dir = await mkdtemp(join(tmpdir(), 'kotha-test-'));
  await cp(new URL('../extension', import.meta.url), dir, { recursive: true });
  await writeFile(join(dir, 'fake.js'), FAKE_ENGINE);
  const patch = async (file, from, to) => {
    const source = await readFile(join(dir, file), 'utf8');
    assert.ok(source.includes(from), `${file} no longer contains ${from}`);
    await writeFile(join(dir, file), source.replace(from, to));
  };
  await patch('offscreen.html', '<script src="offscreen.js">', '<script src="fake.js"></script><script src="offscreen.js">');
  await patch('content.js', "mode: 'closed'", "mode: 'open'");

  const server = http.createServer((_request, response) => {
    response.writeHead(200, { 'content-type': 'text/html', 'content-security-policy': "style-src 'unsafe-inline'" });
    response.end(html);
  }).listen(0);
  const url = `http://localhost:${server.address().port}/`;
  const browser = await puppeteer.launch({
    executablePath: CHROME, pipe: true, enableExtensions: [dir], defaultViewport,
  });
  const close = async () => {
    await browser.close();
    server.close();
    await rm(dir, { recursive: true, force: true });
  };
  return { browser, url, close };
}
