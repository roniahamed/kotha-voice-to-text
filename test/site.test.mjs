// kotha.softnove.com: every page answers in both languages, and its links to our own pages work.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { RELEASES } from '../site/releases.js';
import worker from '../site/worker.js';

const get = (path, headers) => worker.fetch(new Request('https://kotha.softnove.com' + path, { headers }));
const html = {};
const HELP = ['mac', 'windows', 'linux', 'chrome'].map((device) => `/help/${device}`);
for (const path of ['/', '/privacy', '/review', '/releases', '/bangla-voice-typing', '/help', '/report', ...HELP]) for (const url of [path, `/bn${path}`.replace(/\/$/, '')]) {
  const answer = await get(url);
  assert.equal(answer.status, 200, url);
  html[url] = await answer.text();
}
for (const [url, page] of Object.entries(html)) {
  const bangla = url.startsWith('/bn');
  assert(page.includes(`<html lang="${bangla ? 'bn' : 'en'}">`) && !/undefined|\$\{/.test(page), url);
  assert(page.includes(`href="${bangla ? '/bn' : ''}/privacy"`), `${url} links to the privacy page`);
  assert(!/github\.com[^"]*(PRIVACY|issues)/.test(page), `${url} keeps people on our site`);
  if (!bangla && url !== '/') assert(!/[ঀ-৿]/.test(page), `${url} has no Bangla`);
  for (const [, path, id] of page.matchAll(/href="(\/(?:bn)?(?:\/?(?:privacy|review|releases|bangla-voice-typing|help\/\w+))?)?#([^"]+)"/g)) assert(html[path || url].includes(`id="${id}"`) || html[path || url].includes(`name="where" value="${id}"`), `${url} #${id}`); // A device opens its tab.
}
for (const url of ['/', '/bn', '/review', '/bn/review', '/report', '/bn/report']) assert(html[url].includes('id="contact-form"'), url);
// Every message Kotha can show is explained on the page of the device that shows it.
const text = (page) => page.replace(/&amp;/g, '&');
const messages = async (file) => [...(await readFile(new URL(file, import.meta.url), 'utf8')).match(/const ERRORS = \{[^]*?\n {2,4}?\};|const ERRORS = \{[^]*?\n\};/)[0].matchAll(/: '(.+)',/g)].map(([, message]) => message);
for (const [file, devices] of [['../desktop/app.js', HELP.slice(0, 3)], ['../extension/content.js', HELP.slice(3)]]) for (const message of await messages(file)) for (const device of devices) {
  if (/language/.test(message)) continue; // It says itself what to do.
  assert(text(html[device]).includes(message.split('. ')[0]), `${device} explains: ${message}`);
}
// The number of English words we state is the number in the list.
await import('../extension/english-words.js');
const known = new Set(globalThis.kothaEnglishWords.trim().split(/\s+/).map((entry) => entry.split('=')[0].toLowerCase())).size;
for (const url of ['/', '/bn', '/help/mac', '/bn/help/mac']) assert(html[url].includes(known.toLocaleString(url.startsWith('/bn') ? 'bn' : 'en')), `${url} states ${known} words`);
// The newest version on the page is the one the extension and the app carry.
const { version } = JSON.parse(await readFile(new URL('../extension/manifest.json', import.meta.url)));
for (const file of ['../package.json', '../desktop/package.json']) assert.equal(JSON.parse(await readFile(new URL(file, import.meta.url))).version, version, file);
assert.equal(RELEASES[0].version, version);
const bangla = { 'Accept-Language': 'bn-BD,bn;q=0.9' };
assert.equal((await get('/privacy', bangla)).headers.get('Location'), '/bn/privacy');
assert.equal((await get('/privacy', { ...bangla, Cookie: 'lang=en' })).status, 200);
assert.equal((await get('/review?lang=en', bangla)).headers.get('Location'), '/review');
for (const path of ['/nothing', '/help/nothing', '/bnx', '/bn/nothing']) assert.equal((await get(path)).status, 404, path);
assert((await (await get('/sitemap.xml')).text()).includes('/bn/bangla-voice-typing<'));
console.log('Website checks passed');
