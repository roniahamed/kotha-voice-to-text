// kotha.softnove.com: every page answers in both languages, and its links to our own pages work.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { RELEASES } from '../site/releases.js';
import worker from '../site/worker.js';

const get = (path, headers) => worker.fetch(new Request('https://kotha.softnove.com' + path, { headers }));
const html = {};
for (const path of ['/', '/privacy', '/review', '/releases', '/bangla-voice-typing']) for (const url of [path, `/bn${path}`.replace(/\/$/, '')]) {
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
  for (const [, path, id] of page.matchAll(/href="(\/(?:bn)?(?:\/?(?:privacy|review|releases|bangla-voice-typing))?)?#([^"]+)"/g)) assert(html[path || url].includes(`id="${id}"`), `${url} #${id}`);
}
for (const url of ['/', '/bn', '/review', '/bn/review']) assert(html[url].includes('id="contact-form"'), url);
// The newest version on the page is the one the extension and the app carry.
const { version } = JSON.parse(await readFile(new URL('../extension/manifest.json', import.meta.url)));
for (const file of ['../package.json', '../desktop/package.json']) assert.equal(JSON.parse(await readFile(new URL(file, import.meta.url))).version, version, file);
assert.equal(RELEASES[0].version, version);
const bangla = { 'Accept-Language': 'bn-BD,bn;q=0.9' };
assert.equal((await get('/privacy', bangla)).headers.get('Location'), '/bn/privacy');
assert.equal((await get('/privacy', { ...bangla, Cookie: 'lang=en' })).status, 200);
assert.equal((await get('/review?lang=en', bangla)).headers.get('Location'), '/review');
assert.equal((await get('/nothing')).status, 404);
assert((await (await get('/sitemap.xml')).text()).includes('/bn/bangla-voice-typing<'));
console.log('Website checks passed');
