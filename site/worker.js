import { DEVICES, help, helpFor, report } from './help.js';
import { guide, page, privacy, releases, review } from './page.js';

const PAGES = { '': page, '/privacy': privacy, '/review': review, '/releases': releases, '/bangla-voice-typing': guide, '/help': help, '/report': report, ...Object.fromEntries(DEVICES.map(([id]) => [`/help/${id}`, helpFor(id)])) };

const SITE = 'https://kotha.softnove.com';
const HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Frame-Options': 'SAMEORIGIN',
};
const send = (body, type, more) => new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8`, ...more, ...HEADERS } });
const go = (path, more) => new Response(null, { status: 302, headers: { Location: path, 'Cache-Control': 'no-store', ...more, ...HEADERS } });

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const [, inBangla, path] = /^(\/bn(?=\/|$))?(.*?)\/?$/.exec(url.pathname);
    const render = PAGES[path];
    if (render) {
      if (inBangla) return send(render('bn'), 'text/html', { 'Content-Language': 'bn', 'Cache-Control': 'public, max-age=300' });
      if (url.searchParams.get('lang') === 'en') return go(path || '/', { 'Set-Cookie': 'lang=en; Path=/; Max-Age=31536000; Secure; HttpOnly; SameSite=Lax' });
      // The same choice as softnove.com: Bangla in Bangladesh or with a Bangla browser, unless the visitor chose English.
      const bangla = request.cf?.country === 'BD' || /\bbn\b/i.test(request.headers.get('Accept-Language') ?? '');
      if (bangla && !/(?:^|; )lang=en/.test(request.headers.get('Cookie') ?? '')) return go(`/bn${path}`);
      return send(render('en'), 'text/html', { 'Cache-Control': 'private, no-cache' });
    }
    switch (url.pathname) {
      case '/favicon.ico':
        return go('/icon-128.png');
      case '/robots.txt':
        return send(`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`, 'text/plain');
      case '/sitemap.xml':
        return send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(PAGES).map((path) => `<url><loc>${SITE}${path || '/'}</loc></url><url><loc>${SITE}/bn${path}</loc></url>`).join('')}</urlset>\n`, 'application/xml');
      default:
        return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', ...HEADERS } });
    }
  },
};
