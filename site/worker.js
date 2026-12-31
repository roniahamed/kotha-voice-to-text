import { blogHandsFreePost, blogIndex } from './blog.js';
import { compareVoiceIn, compareWisprFlow, macVoiceTyping, windowsVoiceTyping } from './compare.js';
import { DEVICES, help, helpFor, report } from './help.js';
import { languageFor, LOCAL } from './languages.js';
import { LOCAL_PAGES } from './local-pages.js';
import { contribute, guide, page, privacy, releases, review, videos } from './page.js';
import { RELEASES } from './releases.js';

const INDEXNOW_KEY = 'a4e816ff2026c0de730b643350f7a0e1';
const PAGES = { '': page, '/privacy': privacy, '/review': review, '/releases': releases, '/blog': blogIndex, '/blog/hands-free-voice-typing-byok-ai': blogHandsFreePost, '/bangla-voice-typing': guide, '/compare/voice-in': compareVoiceIn, '/compare/wispr-flow': compareWisprFlow, '/windows-voice-typing': windowsVoiceTyping, '/mac-voice-typing': macVoiceTyping, '/help': help, '/report': report, '/videos': videos, '/contribute': contribute, ...Object.fromEntries(DEVICES.map(([id]) => [`/help/${id}`, helpFor(id)])) };

const SITE = 'https://kotha.softnove.com';
const LASTMOD = '2026-12-31';
const HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Frame-Options': 'SAMEORIGIN',
};
const CRAWLER_RE = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|whatsapp|twitterbot|linkedinbot|applebot|oai-searchbot|chatgpt-user|perplexity|claudebot|claude-searchbot|claude-user|gptbot|google-extended|googleother|google-inspectiontool|storebot-google|adsbot-google|mediapartners-google|meta-externalagent|meta-webindexer|lighthouse|pagespeed|duckduckbot|yandex|baidu|sogou|petalbot|semrush|ahrefs/i;
const isCrawler = (request) => CRAWLER_RE.test(request.headers.get('User-Agent') ?? '');
const hrefTag = (code) => ({ zh: 'zh-Hans', 'zh-tw': 'zh-Hant' }[code] ?? code);
const send = (body, type, more) => new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8`, ...more, ...HEADERS } });
const go = (path, more) => new Response(null, { status: 302, headers: { Location: path, 'Cache-Control': 'no-store', ...more, ...HEADERS } });
const choose = (lang) => ({ 'Set-Cookie': `lang=${lang}; Path=/; Max-Age=31536000; Secure; SameSite=Lax` });

const ALL_CODES = ['en', 'bn', ...Object.keys(LOCAL)];
const LOCAL_CODES = Object.keys(LOCAL);
const TWO_ONLY = new Set(['/blog', '/blog/hands-free-voice-typing-byok-ai', '/bangla-voice-typing', '/compare/voice-in', '/compare/wispr-flow', '/windows-voice-typing', '/mac-voice-typing', '/privacy', '/videos', '/contribute']);
const urlFor = (code, path) => SITE + (code === 'en' ? path || '/' : `/${code}${path}`);

function sitemapXml() {
  const cluster = (codes, path, withDefault) => {
    const alts = [
      ...codes.map((code) => `    <xhtml:link rel="alternate" hreflang="${hrefTag(code)}" href="${urlFor(code, path)}"/>`),
      ...(withDefault ? [`    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor('en', path)}"/>`] : []),
    ].join('\n');
    return codes.map((code) => `  <url>\n    <loc>${urlFor(code, path)}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n${alts}\n  </url>`).join('\n');
  };
  const blocks = [
    ...Object.keys(PAGES).map((path) => cluster(TWO_ONLY.has(path) ? ['en', 'bn'] : ALL_CODES, path, true)),
    cluster(LOCAL_CODES, '/voice-typing', false),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${blocks.join('\n')}\n</urlset>\n`;
}

const SITEMAP_XML = sitemapXml();

const LLMS_TXT = `# Kotha

> Free, open-source (MIT) voice typing app and Chrome extension by SoftNove. Speak in 39 languages and type directly into any text box or desktop program on Windows, macOS, Linux, and Chrome. No account, no ads, no subscription, and no server storage of voice or text.

## Key Links

- Homepage: https://kotha.softnove.com/
- Blog: https://kotha.softnove.com/blog
- Featured Post (Hands-Free Wake Word & BYOK AI): https://kotha.softnove.com/blog/hands-free-voice-typing-byok-ai
- Bangla Voice Typing Guide: https://kotha.softnove.com/bangla-voice-typing
- Windows Voice Typing: https://kotha.softnove.com/windows-voice-typing
- Mac Voice Typing: https://kotha.softnove.com/mac-voice-typing
- Kotha vs Voice In: https://kotha.softnove.com/compare/voice-in
- Kotha vs Wispr Flow: https://kotha.softnove.com/compare/wispr-flow
- Videos (setup, business, support, developers): https://kotha.softnove.com/videos
- Help & Troubleshooting: https://kotha.softnove.com/help
  - Mac: https://kotha.softnove.com/help/mac
  - Windows: https://kotha.softnove.com/help/windows
  - Linux: https://kotha.softnove.com/help/linux
  - Chrome: https://kotha.softnove.com/help/chrome
- Release Notes: https://kotha.softnove.com/releases
- Open Source / Developers: https://kotha.softnove.com/contribute
- GitHub Repository: https://github.com/roniahamed/kotha-voice-to-text
- Privacy Policy: https://kotha.softnove.com/privacy
- SoftNove Studio: https://softnove.com/

## Pricing & License

- Price: $0 (100% free forever, no paid tier, no word/time cap, no ads, no account required)
- License: MIT Open Source

## Platforms & Capabilities

- **Desktop App v1.8.6 (Rust + Tauri v2, ~5.2 MB, ~15–24 MB RAM — Windows 10/11, macOS Apple Silicon & Intel, Linux Ubuntu/Debian/Mint)**: Types directly at your cursor in every program (Word, Telegram, Notion, Gmail, Slack, code editors, terminals). Shortcuts: Alt+Space (⌥ Space on Mac) to start/stop, Esc to stop, Alt+Shift+L to switch languages, Alt+Shift+V to re-paste. Includes Hands-Free Wake Word Standby (“Hey Kotha” / “Kotha on” to start typing without shortcuts, “Kotha off” / “Kotha stop” to return to Standby), 11-language app interface, built-in Software Update Checker, draggable borderless floating mic bar, interactive voice commands (“Send now”, “Enter now”, “Undo last”), and optional user-owned free Groq/Gemini BYOK AI mode for 100+ languages.
- **Chrome Extension v1.8.6**: Adds a draggable microphone button to every text box (WhatsApp Web, Messenger, Gmail, ChatGPT, comments, forms), skips password fields, and shares the 4,208-word Bangla+English dictionary.
- **45+ Free / 100+ AI Languages**: English, Bangla, Banglish (Bangla spoken into English letters), Bangla+English mixed speech (recognizes 4,208 common English words spoken inside Bangla sentences), Hindi, Urdu, Arabic, Spanish, French, German, Japanese, Korean, Chinese (Simplified & Traditional), and more.
- **Automatic Punctuation & Voice Commands**: Adds language-appropriate marks (. ? ! । ؟ 。) on pauses or spoken commands, plus hands-free commands to stop, open Kotha, press Enter, or undo.
- **Privacy**: Kotha has no central server and never stores your voice, typed words, or optional BYOK API keys. Everything stays strictly on your device.

## Languages on Website

Available in 40 languages (\`/\` for English, \`/bn\` for Bangla, \`/{lang}\` and \`/{lang}/voice-typing\` for 38 additional languages).

## Related SoftNove Apps

- [Sumtiko](https://sumtiko.softnove.com/) — Free offline expense tracker and budget app
- [Monotiko](https://monotiko.softnove.com/) — Focus timer, app blocker, and phone lock for Android
- [BoiMix](https://boimix.com/) — Bangla online bookstore
`;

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
    if (pages && Object.hasOwn(pages, path)) return send(pages[path](code), 'text/html', { 'Content-Language': hrefTag(code), 'Cache-Control': 'public, max-age=300' });
    if (pages === LOCAL_PAGES && ['/blog', '/blog/hands-free-voice-typing-byok-ai', '/privacy', '/videos', '/contribute', '/compare/voice-in', '/compare/wispr-flow', '/windows-voice-typing', '/mac-voice-typing'].includes(path)) return go(path);
    if (!code && Object.hasOwn(PAGES, path)) {
      const inLanguage = (code) => (code === 'bn' || (Object.hasOwn(LOCAL_PAGES, path) && Object.hasOwn(LOCAL, code ?? '')) ? `/${code}${path}` : null);
      const chosen = url.searchParams.get('lang');
      // The other languages have a guide of their own. Only a choice leads there: a search for Bangla typing must reach this one.
      if (path === '/bangla-voice-typing' && Object.hasOwn(LOCAL, chosen ?? '')) return go(`/${chosen}/voice-typing`, choose(chosen));
      if (chosen === 'en' || inLanguage(chosen)) return go(inLanguage(chosen) ?? (path || '/'), choose(chosen));
      if (!isCrawler(request)) {
        // The visitor's own choice, then the browser's language and the country's.
        const lang = /(?:^|; )lang=([\w-]+)/.exec(request.headers.get('Cookie') ?? '')?.[1] ?? languageFor(request.cf?.country, request.headers.get('Accept-Language') ?? '');
        if (inLanguage(lang)) return go(inLanguage(lang));
      }
      return send(PAGES[path]('en'), 'text/html', { 'Content-Language': 'en', Vary: 'Accept-Language', 'Cache-Control': 'private, no-cache' });
    }
    switch (url.pathname) {
      case `/${INDEXNOW_KEY}.txt`:
        return send(INDEXNOW_KEY, 'text/plain', { 'Cache-Control': 'public, max-age=86400' });
      case '/robots.txt':
        return send(`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`, 'text/plain', { 'Cache-Control': 'public, max-age=3600' });
      case '/llms.txt':
        return send(LLMS_TXT, 'text/plain', { 'Cache-Control': 'public, max-age=3600' });
      case '/sitemap.xml':
        return send(SITEMAP_XML, 'application/xml', { 'Cache-Control': 'public, max-age=3600' });
      case '/latest.json': {
        const latest = RELEASES[0];
        return send(
          JSON.stringify({
            version: latest.version,
            date: latest.date,
            title: latest.title[0],
            titleBn: latest.title[1],
            releaseUrl: `${SITE}/releases#v${latest.version}`,
          }),
          'application/json',
          { 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' },
        );
      }
      default:
        return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', ...HEADERS } });
    }
  },
};
