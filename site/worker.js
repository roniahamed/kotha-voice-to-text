import { DEVICES, help, helpFor, report } from './help.js';
import { languageFor, LOCAL } from './languages.js';
import { LOCAL_PAGES } from './local-pages.js';
import { contribute, guide, page, privacy, releases, review, videos } from './page.js';

const PAGES = { '': page, '/privacy': privacy, '/review': review, '/releases': releases, '/bangla-voice-typing': guide, '/help': help, '/report': report, '/videos': videos, '/contribute': contribute, ...Object.fromEntries(DEVICES.map(([id]) => [`/help/${id}`, helpFor(id)])) };

const SITE = 'https://kotha.softnove.com';
const HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Frame-Options': 'SAMEORIGIN',
};
const send = (body, type, more) => new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8`, ...more, ...HEADERS } });
const go = (path, more) => new Response(null, { status: 302, headers: { Location: path, 'Cache-Control': 'no-store', ...more, ...HEADERS } });
const choose = (lang) => ({ 'Set-Cookie': `lang=${lang}; Path=/; Max-Age=31536000; Secure; HttpOnly; SameSite=Lax` });

/** Safari plays a film only from a server that sends parts of a file, which the asset store does not. */
async function film(request, env) {
  const file = await env.ASSETS.fetch(new Request(request.url, { method: request.method }));
  if (!file.ok) return file;
  const headers = new Headers(file.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Cache-Control', 'public, max-age=86400');
  const [, from, to] = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') ?? '') ?? [];
  if (request.method !== 'GET' || !(from || to)) return new Response(file.body, { headers });
  // shortcut: reads the whole film for each part, fine at 10 MB, move to R2 storage if films grow past 50 MB
  const all = await file.arrayBuffer(), size = all.byteLength;
  const start = from ? Number(from) : Math.max(0, size - Number(to)), end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(all.slice(start, end + 1), { status: 206, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/video/')) return film(request, env);
    const [, code, path] = /^(?:\/([a-z]{2,3}(?:-tw)?)(?=\/|$))?(.*?)\/?$/.exec(url.pathname);
    const pages = code === 'bn' ? PAGES : code && Object.hasOwn(LOCAL, code) ? LOCAL_PAGES : null;
    if (pages && Object.hasOwn(pages, path)) return send(pages[path](code), 'text/html', { 'Content-Language': LOCAL[code]?.speech ?? code, 'Cache-Control': 'public, max-age=300' });
    if (pages === LOCAL_PAGES && ['/privacy', '/videos', '/contribute'].includes(path)) return go(path);
    if (!code && Object.hasOwn(PAGES, path)) {
      const inLanguage = (code) => (code === 'bn' || (Object.hasOwn(LOCAL_PAGES, path) && Object.hasOwn(LOCAL, code ?? '')) ? `/${code}${path}` : null);
      const chosen = url.searchParams.get('lang');
      // The other languages have a guide of their own. Only a choice leads there: a search for Bangla typing must reach this one.
      if (path === '/bangla-voice-typing' && Object.hasOwn(LOCAL, chosen ?? '')) return go(`/${chosen}/voice-typing`, choose(chosen));
      if (chosen === 'en' || inLanguage(chosen)) return go(inLanguage(chosen) ?? (path || '/'), choose(chosen));
      // The visitor's own choice, then the browser's language and the country's.
      const lang = /(?:^|; )lang=([\w-]+)/.exec(request.headers.get('Cookie') ?? '')?.[1] ?? languageFor(request.cf?.country, request.headers.get('Accept-Language') ?? '');
      if (inLanguage(lang)) return go(inLanguage(lang));
      return send(PAGES[path]('en'), 'text/html', { 'Cache-Control': 'private, no-cache' });
    }
    switch (url.pathname) {
      case '/favicon.ico':
        return go('/icon-128.png');
      case '/robots.txt':
        return send(`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`, 'text/plain');
      case '/sitemap.xml':
        return send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...Object.keys(PAGES).flatMap((path) => [path || '/', `/bn${path}`]), ...Object.keys(LOCAL).flatMap((code) => Object.keys(LOCAL_PAGES).map((path) => `/${code}${path}`))].map((path) => `<url><loc>${SITE}${path}</loc></url>`).join('')}</urlset>\n`, 'application/xml');
      default:
        return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', ...HEADERS } });
    }
  },
};
