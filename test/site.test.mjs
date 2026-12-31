// kotha.softnove.com: every page answers in every language, and its links to our own pages work.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { ENGLISH, languageFor, LOCAL } from '../site/languages.js';
import { MORE, MORE_ENGLISH } from '../site/local-texts.js';
import { RELEASES } from '../site/releases.js';
import worker from '../site/worker.js';
import '../extension/local-language.js';

const get = (path, headers) => worker.fetch(new Request('https://kotha.softnove.com' + path, { headers }));
const html = {};
const HELP = ['mac', 'windows', 'linux', 'chrome'].map((device) => `/help/${device}`);
for (const path of ['/', '/privacy', '/review', '/releases', '/blog', '/blog/hands-free-voice-typing-byok-ai', '/bangla-voice-typing', '/compare/voice-in', '/compare/wispr-flow', '/windows-voice-typing', '/mac-voice-typing', '/videos', '/contribute', '/help', '/report', ...HELP]) for (const url of [path, `/bn${path}`.replace(/\/$/, '')]) {
  const answer = await get(url);
  assert.equal(answer.status, 200, url);
  html[url] = await answer.text();
}
// Every language the extension writes has its own home page, with every line and no missing button or key.
const spoken = Object.keys(globalThis.kothaLanguages).map((code) => (code === 'zh-TW' ? 'zh-tw' : code.split('-')[0]));
assert.deepEqual(new Set(['en', 'bn', ...Object.keys(LOCAL)]), new Set(spoken));
const marks = (line) => (line.match(/\*.+?\*|\{\w+\}|kotha\.softnove\.com/g) ?? []).sort().join();
for (const [code, { lines, t }] of Object.entries(LOCAL)) {
  assert.equal(lines.length, ENGLISH.length, code);
  ENGLISH.forEach((english, i) => assert(lines[i] && marks(lines[i]) === marks(english), `${code}: ${english}`));
  const answer = await get(`/${code}`);
  const page = await answer.text();
  assert.equal(answer.status, 200, code);
  assert(page.includes(t('Say it, and it’s written.')) && page.includes('id="contact-form"') && !/undefined|\$\{|\{\w+\}/.test(page), code);
  for (const id of ['features', 'install', 'questions', 'review', 'contact', 'languages']) assert(page.includes(`id="${id}"`), `/${code} #${id}`);
}
// So do the other pages, whose links stay in the language.
const tokens = (line) => (line.match(/\*.+?\*|~.+?~|\{\w+\}/g) ?? []).sort().join();
const LOCAL_PATHS = ['', '/voice-typing', '/review', '/releases', '/help', '/report', ...HELP];
assert.deepEqual(Object.keys(MORE).sort(), Object.keys(LOCAL).sort());
for (const [code, lines] of Object.entries(MORE)) {
  assert.equal(lines.length, MORE_ENGLISH.length, code);
  MORE_ENGLISH.forEach((english, i) => assert(lines[i] && tokens(lines[i]) === tokens(english), `${code}: ${english}`));
  const pages = Object.fromEntries(await Promise.all(LOCAL_PATHS.map(async (path) => { const answer = await get(`/${code}${path}`); assert.equal(answer.status, 200, code + path); return [`/${code}${path}`, await answer.text()]; })));
  for (const [url, page] of Object.entries(pages)) {
    assert(!/undefined|\$\{|\{\w+\}|\*\w|~/.test(page.replace(/<script[^]*?<\/script>/g, '')), url);
    assert.equal(page.includes(' dir="rtl"'), ['ar', 'fa', 'he', 'ur'].includes(code), url);
    assert(page.includes('>Log in</a>') && page.includes('href="/privacy"'), url);
    for (const name of ['sending', 'received', 'failed', 'unsure']) assert(new RegExp(` data-${name}="[^"]+"`).test(page), `${url} ${name}`);
    for (const [, path, id] of page.replace(/<nav class="tongues"[^]*?<\/nav>/, '').matchAll(/href="(\/[^"#?]*)?(?:#([^"]+))?"/g)) {
      if (/\.\w+$/.test(path) || path === '/' || ['/privacy', '/videos', '/contribute'].includes(path) || path === undefined && !id) continue;
      const target = pages[path ?? url];
      assert(target, `${url} links to ${path}`);
      assert(!id || target.includes(`id="${id}"`) || target.includes(`name="where" value="${id}"`) || target.includes(`<option value="${id}"`), `${url} #${id}`);
    }
  }
  for (const [path, names] of [['report', ['device', 'problem', 'details', 'message']], ['review', ['stars', 'show', 'message']]]) for (const name of names) assert(pages[`/${code}/${path}`].includes(`name="${name}"`), `${code} ${path} ${name}`);
}
for (const [country, accept, lang] of [
  ['IN', 'en-IN,en', 'hi'], ['IN', 'en-IN,ta;q=0.8', 'ta'], ['DE', 'en-US', 'de'], ['US', 'en-US,es;q=0.5', 'en'], ['SA', 'ar', 'ar'], ['SA', 'bn-BD', 'bn'],
  ['BD', 'en-US', 'bn'], ['HK', 'en', 'zh-tw'], ['CN', 'zh-CN', 'zh'], ['CA', 'en-CA', 'en'], ['NG', 'en', 'en'], [undefined, '', 'en'], [undefined, 'constructor', 'en'],
]) assert.equal(languageFor(country, accept), lang, `${country} ${accept}`);
for (const [url, page] of Object.entries(html)) {
  const bangla = url.startsWith('/bn');
  assert(page.includes(`<html lang="${bangla ? 'bn' : 'en'}">`) && !/undefined|\$\{/.test(page), url);
  assert(page.includes(`href="${bangla ? '/bn' : ''}/privacy"`), `${url} links to the privacy page`);
  assert(!/github\.com[^"]*(PRIVACY|issues)/.test(page), `${url} keeps people on our site`);
  if (!bangla && url !== '/') assert(!/[ঀ-৿]/.test(page.replace(/<nav class="tongues"[^]*?<\/nav>/, '')), `${url} has no Bangla`);
  for (const [, path, id] of page.matchAll(/href="(\/(?:bn)?(?:\/?(?:privacy|review|releases|bangla-voice-typing|videos|contribute|help\/\w+))?)?#([^"]+)"/g)) assert(html[path || url].includes(`id="${id}"`) || html[path || url].includes(`name="where" value="${id}"`), `${url} #${id}`); // A device opens its tab.
}
for (const url of ['/', '/bn', '/review', '/bn/review', '/report', '/bn/report']) assert(html[url].includes('id="contact-form"'), url);
// Every message Kotha can show is explained on the page of the device that shows it.
const text = (page) => page.replace(/&amp;/g, '&');
const messages = async (file) => [...(await readFile(new URL(file, import.meta.url), 'utf8')).match(/const ERRORS = \{[^]*?\n {2,4}?\};|const ERRORS = \{[^]*?\n\};/)[0].matchAll(/: '(.+)',/g)].map(([, message]) => message);
for (const [file, devices] of [['../extension/content.js', HELP.slice(3)]]) for (const message of await messages(file)) for (const device of devices) {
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
assert.equal((await get('/', { 'Accept-Language': 'de' })).headers.get('Location'), '/de');
assert.equal((await get('/', { 'Accept-Language': 'bn-BD', 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' })).status, 200, 'Googlebot gets canonical English');
assert.equal((await get('/', { 'Accept-Language': 'de', 'User-Agent': 'OAI-SearchBot/1.0' })).status, 200, 'AI crawler gets canonical English');
assert.equal((await get('/llms.txt')).status, 200);
const latestRes = await get('/latest.json');
assert.equal(latestRes.status, 200);
assert.equal((await latestRes.json()).version, version);
assert.equal((await get('/ja')).headers.get('Content-Language'), 'ja');
const jaHtml = await (await get('/ja')).text();
assert(jaHtml.includes('application/ld+json') && jaHtml.includes('https://softnove.com/ja') && jaHtml.includes('https://sumtiko.softnove.com/ja') && jaHtml.includes('https://monotiko.softnove.com/ja/'), 'localized Kotha schema and cross-site links');
assert.equal((await get('/', { ...bangla, Cookie: 'lang=ja' })).headers.get('Location'), '/ja');
assert.equal((await get('/help', { 'Accept-Language': 'de' })).headers.get('Location'), '/de/help');
assert.equal((await get('/review?lang=ja')).headers.get('Location'), '/ja/review');
for (const path of ['/bangla-voice-typing', '/privacy']) assert.equal((await get(path, { 'Accept-Language': 'de' })).status, 200);
assert.equal((await get('/de/privacy')).headers.get('Location'), '/privacy');
assert.equal((await get('/bangla-voice-typing?lang=ja')).headers.get('Location'), '/ja/voice-typing');
assert.equal((await get('/bangla-voice-typing?lang=bn')).headers.get('Location'), '/bn/bangla-voice-typing');
const chosen = await get('/?lang=fr');
assert(chosen.headers.get('Location') === '/fr' && chosen.headers.get('Set-Cookie').startsWith('lang=fr;'));
assert.equal((await get('/review?lang=en', bangla)).headers.get('Location'), '/review');
for (const path of ['/nothing', '/help/nothing', '/bnx', '/bn/nothing', '/constructor', '/de/nothing', '/de/constructor', '/de/bangla-voice-typing', '/voice-typing', '/bn/voice-typing']) assert.equal((await get(path)).status, 404, path);
const sitemap = await (await get('/sitemap.xml')).text();
assert(sitemap.includes('/bn/bangla-voice-typing<') && sitemap.includes('/ja/help/mac<') && sitemap.includes('/blog<') && sitemap.includes('/bn/blog/hands-free-voice-typing-byok-ai<') && sitemap.includes('/compare/voice-in<') && sitemap.includes('/bn/compare/wispr-flow<') && sitemap.includes('/windows-voice-typing<') && sitemap.includes('/mac-voice-typing<'));
assert.equal((await get('/a4e816ff2026c0de730b643350f7a0e1.txt')).status, 200);
assert(sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"') && sitemap.includes('hreflang="x-default" href="https://kotha.softnove.com/"'));
for (const url of ['/bn', '/bn/videos', '/bn/contribute']) assert.equal(html[url].split('<video').length, html[url].split('</video><button').length, `${url}: a press in the middle plays every film`);
for (const [path, film] of [['/', 'kotha-en'], ['/bn', 'kotha-bn'], ['/ja', 'kotha-en']]) assert((await (await get(path, { Cookie: 'lang=en' })).text()).includes(`src="/video/${film}.mp4"`), `${path} shows its film`);
for (const code of ['en', 'bn']) assert.deepEqual([...(await (await get(code === 'bn' ? '/bn/videos' : '/videos?', { Cookie: 'lang=en' })).text()).matchAll(/src="\/video\/(\w+)-(\w+)\.mp4"/g)].map((m) => m.slice(1).join()), ['kotha', 'guide', 'business', 'replies', 'developers'].map((name) => `${name},${code}`));
assert.equal((await get('/de/contribute')).headers.get('Location'), '/contribute');
const part = (Range) => worker.fetch(new Request('https://kotha.softnove.com/video/x.mp4', { headers: Range ? { Range } : {} }), { ASSETS: { fetch: async () => new Response('0123456789') } });
for (const [range, status, body, where] of [[null, 200, '0123456789', null], ['bytes=0-1', 206, '01', 'bytes 0-1/10'], ['bytes=4-', 206, '456789', 'bytes 4-9/10'], ['bytes=-3', 206, '789', 'bytes 7-9/10'], ['bytes=8-99', 206, '89', 'bytes 8-9/10'], ['bytes=20-', 416, '', 'bytes */10']]) {
  const answer = await part(range);
  assert.deepEqual([answer.status, await answer.text(), answer.headers.get('Content-Range')], [status, body, where], `film part ${range}`);
}
console.log('Website checks passed');
