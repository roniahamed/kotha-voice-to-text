import { ENGLISH, LOCAL } from './languages.js';
import { more } from './local-texts.js';
import { RELEASES } from './releases.js';

const REPO = 'https://github.com/roniahamed/kotha-voice-to-text';
// Counts the download, once an hour for each internet address, and goes on to the newest file on GitHub.
const LATEST = 'https://accounts.softnove.com/download';
const SITE = 'https://kotha.softnove.com';
export const EMAIL = 'support@softnove.com';

// Lucide icons, https://lucide.dev (ISC licence in public/fonts/LICENSES.txt)
const ICONS = {
  windows: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
  mac: '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
  linux: '<path d="M12 19h8"/><path d="m4 17 6-6-6-6"/>',
  chrome: '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
  up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  out: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  menu: '<path d="M4 5h16M4 12h16M4 19h16"/>',
  mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
  chat: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
  star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  languages: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
};
export const I = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

// What the speech service hears, and what Kotha types. Checked against the extension in test/writing.test.mjs.
export const EXAMPLES = [
  ['bn-BD', 'বাংলা + English', 'কাল অফিসে মিটিং আছে', 'কাল office-এ meeting আছে।'],
  ['bn-Latn', 'Banglish', 'তুমি কখন আসবে', 'Tumi kokhon asbe?'],
  ['en-US', 'English', 'are you free tomorrow', 'Are you free tomorrow?'],
  ['hi-IN', 'हिन्दी', 'तुम कब आओगे', 'तुम कब आओगे?'],
  ['ur-PK', 'اردو', 'آپ کب آئیں گے', 'آپ کب آئیں گے؟'],
  ['ja-JP', '日本語', '明日来ますか', '明日来ますか？'],
];
const LANGUAGES = [['bn', 'বাংলা'], ['en', 'English'], ...Object.entries(LOCAL).map(([code, { name }]) => [code, name])];

const example = (code) => { const { speech, name, said, typed } = LOCAL[code]; return [speech, name, said, typed]; };
const bars = (count, height) => Array.from({ length: count }, (_, i) => `<i style="height:${Math.round(12 + height * Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.17 + 0.5)))}px"></i>`).join('');

/** t(English, Bangla) gives the phrase in the page's language. Other languages look up the English. */
export const words = (lang) => (LOCAL[lang] ? LOCAL[lang].t : (en, bn) => (lang === 'bn' ? bn : en));

// Sent by Sumtiko's contact.js to the support inbox that all SoftNove sites share.
export const form = (t, first = '', label = t('Message', 'বার্তা'), last = '', send = t('Send message', 'বার্তা পাঠান')) => `<form id="contact-form" method="post" action="https://sumtiko.softnove.com/api/contact">
    <label hidden aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
    ${first}<label>${t('Your name', 'আপনার নাম')}<input name="name" autocomplete="name" required maxlength="80"></label>
    <label>${t('Your email', 'আপনার ইমেইল')}<input name="email" type="email" autocomplete="email" required maxlength="120"></label>
    <label>${label}<textarea name="message" rows="4" required maxlength="1000"></textarea></label>
    ${last}<button class="btn" id="contact-submit">${send}</button>
    <p id="contact-status" role="status" aria-live="polite"></p>
  </form>`;

const FORM_SAYS = {
  sending: 'Sending…',
  received: 'Message received. Thank you!',
  failed: 'Could not send it. Check your email address and try again in a little while.',
  unsure: 'Could not tell whether it arrived. Check your internet, or write to us by email.',
};

const hrefTag = (code) => ({ zh: 'zh-Hans', 'zh-tw': 'zh-Hant' }[code] ?? code);
const ALL_LANG_TAGS = LANGUAGES.map(([code]) => hrefTag(code));
const ORG_LD = { '@type': 'Organization', '@id': 'https://softnove.com/#organization', name: 'SoftNove', url: 'https://softnove.com/', logo: { '@type': 'ImageObject', url: 'https://softnove.com/icon-512.png', width: 512, height: 512 }, sameAs: ['https://www.facebook.com/softnove', 'https://www.youtube.com/@softnove', 'https://www.linkedin.com/company/softnove'] };
const appSchema = (lang, description) => `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  ORG_LD,
  { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Kotha', inLanguage: ALL_LANG_TAGS, publisher: { '@id': 'https://softnove.com/#organization' } },
  { '@type': 'SoftwareApplication', '@id': `${SITE}${lang === 'en' ? '/' : `/${lang}`}#app`, name: 'Kotha', applicationCategory: 'BrowserApplication', operatingSystem: 'Chrome, macOS, Windows, Linux', softwareVersion: RELEASES[0].version, url: `${SITE}${lang === 'en' ? '/' : `/${lang}`}`, image: `${SITE}/img/share.jpg`, description, isAccessibleForFree: true, license: 'https://opensource.org/licenses/MIT', inLanguage: ALL_LANG_TAGS, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, creator: { '@id': 'https://softnove.com/#organization' } },
] })}\n</script>\n`;
export const articleSchema = (lang, path, headline, description) => `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline, description, url: `${SITE}${lang === 'en' ? path : `/${lang}${path}`}`, inLanguage: hrefTag(lang), image: `${SITE}/img/share.jpg`, author: ORG_LD, publisher: ORG_LD })}\n</script>\n`;

/** The header, footer and head of every page. path is '' for the home page. Every phrase is t(English, Bangla), so the two languages can only differ in words. */
export function shell(lang, path, { title, description, main, head = '' }) {
  const t = words(lang);
  const address = (code) => SITE + (code === 'en' ? path || '/' : `/${code}${path}`);
  const guide = path === '/bangla-voice-typing';
  const article = guide || path === '/voice-typing' || path === '/blog' || path.startsWith('/blog/') || path.startsWith('/compare/') || path === '/windows-voice-typing' || path === '/mac-voice-typing';
  const two = guide || ['/blog', '/blog/hands-free-voice-typing-byok-ai', '/privacy', '/contribute', '/videos', '/compare/voice-in', '/compare/wispr-flow', '/windows-voice-typing', '/mac-voice-typing'].includes(path); // Only in English and Bangla. The guide of the other languages is /voice-typing, about their own.
  const codes = two ? ['en', 'bn'] : path === '/voice-typing' ? Object.keys(LOCAL) : LANGUAGES.map(([code]) => code);
  // What site.js puts in place of the English messages of Sumtiko's contact.js.
  const says = LOCAL[lang] ? Object.entries(FORM_SAYS).map(([name, english]) => ` data-${name}="${more(lang, english)}"`).join('') : '';
  const base = lang === 'en' ? '' : `/${lang}`;
  const url = address(lang);
  const home = path && (base || '/');
  const langTag = hrefTag(lang);
  const suffix = lang === 'en' ? '' : lang;
  const softnove = `https://softnove.com/${suffix}`;
  const sumtiko = `https://sumtiko.softnove.com/${suffix}`;
  const monotiko = `https://monotiko.softnove.com/${lang === 'en' ? '' : `${lang}/`}`;
  const breadcrumb = path ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Kotha', item: `${SITE}${base || '/'}` }, { '@type': 'ListItem', position: 2, name: title, item: url }] })}</script>\n` : '';
  const ext = (href, label) => `<a class="link" href="${href}">${label} ${I('out')}</a>`;
  const nav = `<a href="${home}#features">${t('What it does', 'যা যা পারে')}</a><a href="${home}#install">${t('Install', 'ইনস্টল')}</a><a href="${base}/releases">${t('What’s new', 'নতুন কী')}</a>${LOCAL[lang] ? '' : `<a href="${base}/blog">${t('Blog', 'ব্লগ')}</a>`}<a href="${home}#questions">${t('Questions', 'প্রশ্ন')}</a><a href="${base}/help">${t('Help', 'সমাধান')}</a><a href="${home}#review">${t('Review', 'রিভিউ')}</a><a href="${home}#contact">${t('Contact', 'যোগাযোগ')}</a>`;

  return `<!doctype html>
<html lang="${LOCAL[lang]?.speech ?? lang}"${['ar', 'fa', 'he', 'ur'].includes(lang) ? ' dir="rtl"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta http-equiv="content-language" content="${langTag}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0f3d32">
<link rel="canonical" href="${url}">
${codes.map((code) => `<link rel="alternate" hreflang="${hrefTag(code)}" href="${address(code)}">`).join('\n')}
${path === '/voice-typing' ? '' : `<link rel="alternate" hreflang="x-default" href="${SITE}${path || '/'}">`}
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png?v=2">
<link rel="shortcut icon" href="/favicon.ico?v=2">
<link rel="icon" type="image/svg+xml" href="/brand/Kotha.svg?v=2">
<link rel="apple-touch-icon" href="/icon-192.png?v=2">
<meta property="og:type" content="${article ? 'article' : 'website'}">
<meta property="og:site_name" content="Kotha">
<meta property="og:locale" content="${langTag.replace('-', '_')}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${SITE}/img/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${title}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${SITE}/img/share.jpg">
${breadcrumb}${head}<link rel="preload" href="/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/kit.css">
<link rel="stylesheet" href="/site.css">
<script src="/kit.js"></script>
<script defer src="/site.js"></script>
</head>
<body class="kit" id="top"${says}>
<header class="top"><div class="wrap bar">
  <a class="brand" href="${home || '#top'}" aria-label="${t('Kotha home', 'Kotha-র প্রথম পাতা')}"><img class="symbol" src="/brand/Kotha.svg" width="39" height="39" alt="">Kotha</a>
  <nav aria-label="${t('Main', 'প্রধান মেনু')}">${nav}${two ? `<a class="lang" href="${t(`/bn${path}`, path)}" data-lang="${t('bn', 'en')}" hreflang="${t('bn', 'en')}">${I('languages')} ${t('Bangla', 'English')}</a>` : `<a class="lang" href="#languages">${I('languages')} ${t('Languages', 'ভাষা')}</a>`}</nav>
  <div class="tools">
    <button class="round" id="theme-toggle" type="button" aria-label="${t('Dark mode', 'গাঢ় রং')}">${I('moon', 'moon')}${I('sun', 'sun')}</button>
    <softnove-bar><a class="btn small" href="https://accounts.softnove.com/account?ui_locales=${lang}">${lang === 'bn' ? 'লগইন' : 'Log in'}</a></softnove-bar>
    <button class="round burger" id="menu" type="button" aria-expanded="false" aria-label="${t('Menu', 'মেনু')}">${I('menu')}</button>
  </div>
</div></header>
<main${path && ' class="wrap text"'}>
${main}${path && (guide || !two) ? tongues(t, path === '/voice-typing' ? '/bangla-voice-typing' : path, lang) : ''}</main>
<footer><div class="wrap">
  <div class="foot">
    <div><a class="brand" href="${home || '#top'}"><img class="symbol" src="/brand/Kotha.svg" width="39" height="39" alt="">Kotha</a><p>${t('Say it, and it’s written.', 'মুখে বলুন, লেখা হয়ে যাবে।')}</p></div>
    <div>${nav}</div>
    <div>${ext(softnove, 'SoftNove')}${ext(sumtiko, 'Sumtiko')}${ext(monotiko, 'Monotiko')}${ext('https://boimix.com', 'BoiMix')}${LOCAL[lang] ? `<a href="${base}/voice-typing">${more(lang, 'How to type by voice')}</a>` : `<a href="${base}/blog">${t('Blog', 'ব্লগ')}</a><a href="${base}/bangla-voice-typing">${t('Bangla voice typing guide', 'বাংলা ভয়েস টাইপিংয়ের নিয়ম')}</a><a href="${base}/windows-voice-typing">${t('Windows voice typing', 'Windows ভয়েস টাইপিং')}</a><a href="${base}/mac-voice-typing">${t('Mac voice typing', 'Mac ভয়েস টাইপিং')}</a><a href="${base}/compare/voice-in">${t('Kotha vs Voice In', 'Kotha বনাম Voice In')}</a><a href="${base}/compare/wispr-flow">${t('Kotha vs Wispr Flow', 'Kotha বনাম Wispr Flow')}</a><a href="${base}/videos">${t('Videos', 'ভিডিও')}</a><a href="${base}/contribute">${t('For developers', 'ডেভেলপারদের জন্য')}</a>`}<a href="${base}/report">${t('Report a problem', 'সমস্যা জানান')}</a><a href="${LOCAL[lang] ? '' : base}/privacy">${t('Privacy policy', 'গোপনীয়তা নীতি')}</a></div>
  </div>
  <div class="between legal"><span>${t('© 2026 SoftNove', '© ২০২৬ SoftNove')}</span><a href="#top">${t('Back to top', 'উপরে যান')} ${I('up')}</a></div>
</div></footer>
<script defer src="https://sumtiko.softnove.com/contact.js"></script>
<script async src="https://accounts.softnove.com/bar.js"></script>
</body>
</html>`;
}

const SPEAK = (t, mac) => t(`Click where you write, press ${mac ? '<kbd>⌥</kbd> <kbd>Space</kbd>' : '<kbd>Alt</kbd> <kbd>Space</kbd>'} and speak. Press <kbd>Esc</kbd> or say “Kotha stop” to finish.`, `যেখানে লিখবেন সেখানে ক্লিক করুন, ${mac ? '<kbd>⌥</kbd> <kbd>Space</kbd>' : '<kbd>Alt</kbd> <kbd>Space</kbd>'} চেপে কথা বলুন। থামতে <kbd>Esc</kbd> চাপুন বা মুখে “কথা স্টপ” বলুন।`);

const keys = (...names) => names.map((name) => `<kbd>${name}</kbd>`).join(' ');
const TOGGLE = (t) => t('Start and stop', 'চালু ও বন্ধ');
const ESC = (t) => [keys('Esc'), t('Stop', 'বন্ধ')];
const MOUSE = (t, where) => [t('Click the Kotha icon', 'Kotha-র আইকনে ক্লিক'), `${t('Language, settings and your own shortcut', 'ভাষা, সেটিংস আর নিজের পছন্দের শর্টকাট')}${where}`];

const copyButton = (copy, copied) => `<button id="copy" type="button" data-done="${copied}"><code>chrome://extensions</code> <span role="status">${copy}</span></button>`;

/** The ways to install Kotha, one tab each. */
const WAYS = (t) => [
  { id: 'windows', name: 'Windows', sub: t('In every program', 'যেকোনো অ্যাপে'), title: t('Kotha for Windows (Rust · ~5 MB)', 'Windows-এর জন্য Kotha (Rust · ~৫ MB)'),
    text: t('Lightweight native Rust app (~24 MB RAM) that types in every program. Works 100% free with zero API key, or add your own free Groq/Gemini key for 100+ languages.', 'হালকা নেটিভ Rust অ্যাপ (~২৪ MB RAM), কম্পিউটারের যেকোনো অ্যাপে লেখে। কোনো API Key ছাড়াই ফ্রি, চাইলে নিজের ফ্রি Groq/Gemini Key দিয়ে ১০০+ ভাষা ও AI মোড চালাতে পারবেন।'),
    files: [['Kotha-windows.exe', t('Download for Windows', 'Windows-এর জন্য ডাউনলোড')]],
    need: t('Windows 10 or 11. Zero-key mode uses Edge or Chrome; optional Groq/Gemini mode works anywhere.', 'Windows 10 বা 11। জিরো-কী মোড Edge বা Chrome দিয়ে চলে; অপশনাল Groq/Gemini মোড যেকোনো পিসিতে চলে।'),
    steps: [
      t('Open the file you downloaded.', 'ডাউনলোড করা ফাইলটা খুলুন।'),
      t('If a blue warning appears, choose <b>More info</b>, then <b>Run anyway</b>.', 'নীল সতর্কবার্তা এলে <b>More info</b>, তারপর <b>Run anyway</b> চাপুন।'),
      t('Follow the 1-minute Quick Setup checklist, test your mic, and choose your preferred app language.', '১ মিনিটের Quick Setup চেকলিস্ট দেখে মাইক টেস্ট করুন এবং পছন্দের অ্যাপের ভাষা বেছে নিন।'),
      SPEAK(t),
    ],
    shortcuts: [
      [keys('Alt', 'Space'), TOGGLE(t)],
      ESC(t),
      [keys('Alt', 'Shift', 'L'), t('Cycle your favorite languages while speaking', 'কথা বলার সময় পছন্দের ভাষায় সুইচ')],
      [keys('Alt', 'Shift', 'V'), t('Re-paste your last dictation', 'শেষ লেখাটা আবার পেস্ট')],
      [t('Voice commands', 'ভয়েস কমান্ড'), t('Say “Kotha stop”, “Kotha open”, “Send now”, or “Undo last”', 'মুখে বলুন “কথা স্টপ”, “কথা ওপেন”, “সেন্ড নাও” বা “মুছে ফেলো”')],
      MOUSE(t, t('. The icon is beside the clock, sometimes behind the ^ arrow.', '। আইকনটা ঘড়ির পাশে, কখনো ^ তীরের ভেতরে।')),
    ] },
  { id: 'mac', name: 'Mac', sub: t('In every program', 'যেকোনো অ্যাপে'), title: t('Kotha for Mac (Rust · ~5 MB)', 'Mac-এর জন্য Kotha (Rust · ~৫ MB)'),
    text: t('Ultra-light native Rust app (~5.2 MB, ~24 MB RAM) with direct CoreGraphics Unicode typing in every Mac app. Zero API key needed, plus optional free Groq/Gemini AI mode.', 'খুবই হালকা নেটিভ Rust অ্যাপ (~৫.২ MB, ~২৪ MB RAM), যেকোনো Mac অ্যাপে সরাসরি লেখে। কোনো API Key ছাড়াই ফ্রি, সাথে অপশনাল ফ্রি Groq/Gemini AI মোড।'),
    files: [['Kotha-mac-arm64.dmg', t('Apple chip (M1 or later)', 'Apple চিপ (M1 বা নতুন)')], ['Kotha-mac-x64.dmg', 'Intel']],
    need: t('macOS 11+. Uses Chrome or Edge in Zero-Key mode. Not sure of your chip? Check <b>Apple menu → About This Mac</b>.', 'macOS 11+। জিরো-কী মোডে Chrome বা Edge লাগে। কোন চিপ জানা না থাকলে <b>Apple মেনু → About This Mac</b> দেখুন।'),
    steps: [
      t('Open the file and drag Kotha to <b>Applications</b>. Then open it from there.', 'ফাইলটা খুলে Kotha-কে <b>Applications</b>-এ টেনে আনুন। তারপর সেখান থেকে খুলুন।'),
      t('If the Mac stops it, open <b>System Settings</b>, then <b>Privacy &amp; Security</b>, and choose <b>Open Anyway</b>.', 'Mac আটকালে <b>System Settings</b> থেকে <b>Privacy &amp; Security</b>-তে গিয়ে <b>Open Anyway</b> চাপুন।'),
      t('In Quick Setup, allow <b>Accessibility</b> (auto-type) and <b>Microphone</b>, then test your voice in the live pad.', 'Quick Setup থেকে <b>Accessibility</b> (অটো-টাইপ) ও <b>Microphone</b> অনুমতি দিয়ে লাইভ প্যাডে টেস্ট করুন।'),
      SPEAK(t, true),
    ],
    shortcuts: [
      [keys('⌥', 'Space'), TOGGLE(t)],
      ESC(t),
      [keys('⌥', '⇧', 'L'), t('Cycle your favorite languages while speaking', 'কথা বলার সময় পছন্দের ভাষায় সুইচ')],
      [keys('⌥', '⇧', 'V'), t('Re-paste your last dictation', 'শেষ লেখাটা আবার পেস্ট')],
      [t('Voice commands', 'ভয়েস কমান্ড'), t('Say “Kotha stop”, “Kotha open”, “Send now”, or “Undo last”', 'মুখে বলুন “কথা স্টপ”, “কথা ওপেন”, “সেন্ড নাও” বা “মুছে ফেলো”')],
      MOUSE(t, t('. The icon is in the menu bar at the top.', '। আইকনটা উপরের মেনু বারে।')),
    ] },
  { id: 'linux', name: 'Linux', sub: t('In every program', 'যেকোনো অ্যাপে'), title: t('Kotha for Linux (Rust · ~5 MB)', 'Linux-এর জন্য Kotha (Rust · ~৫ MB)'),
    text: t('Lightweight native Rust .deb package for Ubuntu, Debian and Mint (X11 & Wayland). Free Zero-Key mode plus optional Groq/Gemini AI mode.', 'Ubuntu, Debian ও Mint-এর (X11 ও Wayland) জন্য হালকা নেটিভ Rust .deb প্যাকেজ। ফ্রি জিরো-কী মোড এবং অপশনাল Groq/Gemini AI মোড।'),
    files: [['Kotha-linux.deb', t('Download for Linux', 'Linux-এর জন্য ডাউনলোড')]],
    need: t('64-bit Intel or AMD Linux with Chrome or Edge (plus <code>xdotool</code> on X11 or <code>wtype</code> on Wayland).', '৬৪-বিট Intel বা AMD Linux, Chrome বা Edge (X11-এ <code>xdotool</code> বা Wayland-এ <code>wtype</code>)।'),
    steps: [
      t('Open the file and choose <b>Install</b>, or run <code>sudo apt install ./Kotha-linux.deb</code>.', 'ফাইলটা খুলে <b>Install</b> চাপুন, অথবা <code>sudo apt install ./Kotha-linux.deb</code> চালান।'),
      t('Click where you write, then press <kbd>Alt</kbd> <kbd>Space</kbd>, or click the floating Kotha mic bar. Speak, then press <kbd>Esc</kbd> or say “Kotha stop”.', 'যেখানে লিখবেন সেখানে ক্লিক করে <kbd>Alt</kbd> <kbd>Space</kbd> চাপুন অথবা ভাসমান মাইক বারে ক্লিক করুন। থামতে <kbd>Esc</kbd> চাপুন বা “কথা স্টপ” বলুন।'),
      t('On Wayland, install <code>wtype</code> (or allow remote input) so Kotha can type directly at your cursor.', 'Wayland-এ সরাসরি কার্সরে লেখার জন্য <code>wtype</code> ইনস্টল করুন বা রিমোট ইনপুট অনুমতি দিন।'),
    ],
    shortcuts: [
      [keys('Alt', 'Space'), TOGGLE(t)],
      ESC(t),
      [keys('Alt', 'Shift', 'L'), t('Cycle your favorite languages while speaking', 'কথা বলার সময় পছন্দের ভাষায় সুইচ')],
      [t('Voice commands', 'ভয়েস কমান্ড'), t('Say “Kotha stop”, “Kotha open”, “Send now”, or “Undo last”', 'মুখে বলুন “কথা স্টপ”, “কথা ওপেন”, “সেন্ড নাও” বা “মুছে ফেলো”')],
      MOUSE(t, t('. You can also drag the floating mic bar anywhere on screen.', '। ভাসমান মাইক বারটা স্ক্রিনের যেকোনো জায়গায় টেনে রাখা যায়।')),
    ] },
  { id: 'chrome', name: 'Chrome', sub: t('Only in the browser', 'শুধু ব্রাউজারে'), title: t('Kotha for Chrome (v1.8.2)', 'Chrome-এর জন্য Kotha (v1.8.2)'),
    text: t('Updated to v1.8.2 with 4,208 mixed English words and duplicate-phrase protection. Puts a draggable mic on every text box in Chrome on any computer.', 'v1.8.2-তে আপডেট হয়েছে: ৪,২০৮টি মিশ্র ইংরেজি শব্দ ও ডুপ্লিকেট-মুক্ত লেখা। যেকোনো কম্পিউটারের Chrome-এ প্রতিটা টেক্সট বক্সে মাইক দেখায়।'),
    files: [['kotha.zip', t('Download for Chrome', 'Chrome-এর জন্য ডাউনলোড')]],
    need: t('Chrome 116 or later.', 'Chrome 116 বা তার পরের ভার্সন।'),
    steps: [
      t('Unzip the file. Keep the folder: Chrome runs Kotha from there.', 'ফাইলটা আনজিপ করুন। ফোল্ডারটা মুছবেন না, Chrome ওখান থেকেই Kotha চালায়।'),
      `${t('Open this address in Chrome:', 'Chrome-এ এই ঠিকানা খুলুন:')} ${copyButton(t('Copy', 'কপি'), t('Copied', 'কপি হয়েছে'))}`,
      t('Turn on <b>Developer mode</b> at the top right.', 'উপরে ডান দিকে <b>Developer mode</b> চালু করুন।'),
      t('Choose <b>Load unpacked</b> and pick the unzipped folder.', '<b>Load unpacked</b>-এ ক্লিক করে আনজিপ করা ফোল্ডারটা দেখিয়ে দিন।'),
      t('On the page that opens, click <b>Allow microphone</b>.', 'যে পাতা খুলবে, সেখানে <b>Allow microphone</b> চাপুন।'),
    ],
    shortcuts: [
      [keys('Ctrl', 'Ctrl'), t('Press twice to start and stop, in a text box', 'পরপর দুবার চাপলে টেক্সট বক্সে চালু ও বন্ধ')],
      [`${keys('Alt', 'Shift', 'V')}<small>${t('On a Mac', 'Mac-এ')} ${keys('⌥', '⇧', 'V')}</small>`, t('Start and stop, anywhere in Chrome', 'Chrome-এর যেকোনো জায়গায় চালু ও বন্ধ')],
      [`${keys('Alt', 'Shift', 'L')}<small>${t('On a Mac', 'Mac-এ')} ${keys('⌥', '⇧', 'L')}</small>`, t('Switch between your last two languages while speaking', 'কথা বলার সময় শেষ দুই ভাষার মধ্যে বদল')],
      ESC(t),
    ] },
];

const hero = (h1, lead, download, free, pick, says, types, examples) => `<section class="hero deep">
  <div class="hang" aria-hidden="true">${bars(80, 120)}</div>
  <div class="wrap split">
    <div class="intro">
      <h1>${h1}</h1>
      <p>${lead}</p>
      <div class="actions"><a class="btn" href="#install">${I('download')}${download}</a></div>
      <small>${free}</small>
    </div>
    <div class="demo">
      <div class="pick" role="group" aria-label="${pick}">${examples.map(([code, name, said, typed], i) => `<button type="button" aria-pressed="${i === 0}" data-said="${said}" data-typed="${typed}" lang="${code}">${name}</button>`).join('')}</div>
      <div class="listen"><div class="voice" aria-hidden="true">${bars(7, 40)}</div><div><small>${says}</small><span id="said" dir="auto">${examples[0][2]}</span></div></div>
      <div class="typed"><small>${types}</small><p id="typed" dir="auto" aria-live="polite">${examples[0][3]}</p></div>
    </div>
  </div>
</section>`;

/** Every language as a direct canonical link to its own page. */
const tongues = (t, path = '/', current = '') => `<nav class="tongues" id="languages" aria-label="${t('Languages', 'ভাষা')}">${LANGUAGES.map(([code, name]) => {
  const href = path === '/' ? (code === 'en' ? '/' : `/${code}`)
    : path === '/bangla-voice-typing' ? (code === 'en' ? '/bangla-voice-typing' : code === 'bn' ? '/bn/bangla-voice-typing' : `/${code}/voice-typing`)
      : (code === 'en' ? path : `/${code}${path}`);
  return `<a href="${href}" data-lang="${code}" lang="${LOCAL[code]?.speech ?? code}" dir="auto"${code === current ? ' aria-current="page"' : ''}>${name}</a>`;
}).join('')}</nav>`;

/** The app's bar over a page of writing, in the visitor's language. */
const screen = (code, _name, said, typed) => `<div class="screen" lang="${code}" aria-hidden="true"><div class="listen"><div class="voice">${bars(7, 40)}</div><span dir="auto">${said}</span></div><p class="typed" dir="auto">${typed}</p></div>`;

/** A film from store/video, with its words on the picture. Only in Bangla and English. */
const film = (name, lang, label) => `<div class="clip player"><video controls playsinline preload="none" width="1920" height="1080" poster="/video/${name}-${lang === 'bn' ? 'bn' : 'en'}.webp" src="/video/${name}-${lang === 'bn' ? 'bn' : 'en'}.mp4" aria-label="${label}"></video><button type="button" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z"/></svg></button></div>`;

/** The home page in English and Bangla. */
export function page(lang) {
  const t = words(lang);
  const examples = lang === 'bn' ? EXAMPLES : [...EXAMPLES.filter(([code]) => code === 'en-US'), ...['es', 'hi', 'ar', 'ja'].map(example), EXAMPLES[0]];
  const url = t(`${SITE}/`, `${SITE}/bn`);
  const title = t('Free Voice Typing in 39 Languages | Kotha', 'বাংলা ভয়েস টাইপিং (ফ্রি) — যেকোনো টেক্সট বক্সে | Kotha');
  const description = t(
    'Free voice typing for Chrome, Mac, Windows and Linux. Speak, and your words are typed. English, Spanish, Hindi, Arabic, Japanese, Bangla and 33 more languages.',
    'Chrome, Mac, Windows ও Linux-এ ফ্রি ভয়েস টাইপিং। মুখে বলুন, লেখা হয়ে যাবে। বাংলা, বাংলিশ, ইংরেজিসহ ৩৯টি ভাষায় চলে।');
  const share = encodeURIComponent(t('Kotha types what you say, in any text box. Free: ', 'Kotha দিয়ে মুখে বললেই লেখা হয়ে যায়। একদম ফ্রি: ') + url);
  const head = appSchema(lang, description);

  return shell(lang, '', { title, description, head, main: `${hero(t('Say it, and it’s written.', 'মুখে বলুন, লেখা হয়ে যাবে।'),
    t('Kotha puts a mic on the text box you are using. Click it and speak. Your words are typed right there, in chats, emails and forms.', 'যে টেক্সট বক্সে লিখছেন, Kotha তার কোণায় একটা মাইক দেখায়। ক্লিক করে কথা বলুন। চ্যাট, ইমেইল বা ফর্মে আপনার কথা সেখানেই লেখা হয়ে যাবে।'),
    t('Download Kotha', 'Kotha ডাউনলোড করুন'), t('In 39 languages, for Windows, Mac, Linux and Chrome. Free, with no account and no ads.', '৩৯টি ভাষায়, Windows, Mac, Linux ও Chrome-এ চলে। একদম ফ্রি, অ্যাকাউন্ট বা বিজ্ঞাপন নেই।'),
    t('Example language', 'নমুনার ভাষা'), t('You say', 'আপনি বলেন'), t('Kotha types', 'Kotha লেখে'), examples)}

<section class="wrap film">${film('kotha', lang, t('Film: what Kotha is and how it works', 'ভিডিও: Kotha কী আর কীভাবে কাজ করে'))}<p><a class="link" href="${t('', '/bn')}/videos">${t('More videos: setup, business, support and developers', 'আরও ভিডিও: ইনস্টল, ব্যবসা, সাপোর্ট ও ডেভেলপার')}</a></p></section>

<section class="wrap space" id="features">
  <h2>${t('It writes the way you talk', 'আপনি যেভাবে বলেন, সেভাবেই লেখে')}</h2>
  ${lang === 'bn' ? `<picture><source media="(prefers-reduced-motion:reduce)" srcset="/img/demo-still.webp"><img class="clip" src="/img/demo.webp" width="1440" height="741" loading="lazy" alt="${t('A chat. Spoken Bangla is typed into the message box, with the English words in English.', 'একটা চ্যাট। মুখে বলা বাংলা মেসেজ বক্সে লেখা হচ্ছে, ইংরেজি শব্দগুলো ইংরেজিতে।')}"></picture>` : ''}
  <div class="does">${[
    ...t([[t('Starts in your language', 'আপনার দেশের ভাষায় শুরু হয়'), t('Hindi in India, Urdu in Pakistan, Japanese in Japan. You can change it while you speak — and pick from 11 interface languages in the desktop app.', 'বাংলাদেশে বাংলা, ভারতে হিন্দি, পাকিস্তানে উর্দু, জাপানে জাপানি। কথা বলতে বলতেও ভাষা বদলানো যায়, আর ডেস্কটপ অ্যাপের গাইড ও মেনু ১১ ভাষায় চলে।')], [t('Works in any text box', 'যেকোনো টেক্সট বক্সে চলে'), t('WhatsApp Web, Messenger, Gmail, comments, search and forms. It never appears on password fields.', 'WhatsApp Web, Messenger, Gmail, কমেন্ট, সার্চ আর ফর্মে। পাসওয়ার্ডের ঘরে কখনো আসে না।')]], [[t('Works in any text box', 'যেকোনো টেক্সট বক্সে চলে'), t('WhatsApp Web, Messenger, Gmail, comments, search and forms. It never appears on password fields.', 'WhatsApp Web, Messenger, Gmail, কমেন্ট, সার্চ আর ফর্মে। পাসওয়ার্ডের ঘরে কখনো আসে না।')], [t('English words stay English', 'ইংরেজি শব্দ ইংরেজিতেই থাকে'), t('Speak Bangla with “meeting” or “office” in it, and those words are typed in English. It knows 4,208 of them, the same in Chrome and in the Mac, Windows and Linux apps.', 'বাংলার মধ্যে “মিটিং” বা “অফিস” বললে meeting, office লেখা হয়। এমন ৪,২০৮টা শব্দ Kotha চেনে, Chrome-এ আর Mac, Windows, Linux অ্যাপে একই।')]]),
    [t('Adds your punctuation', 'বিরাম চিহ্ন নিজেই বসায়'), t('Pause, and it adds the mark your language uses: . ? ! or । or ؟ or 。 You can also say “comma” or “question mark”.', 'বাক্য শেষে একটু থামলে দাঁড়ি, প্রশ্নচিহ্ন বা বিস্ময়চিহ্ন বসে যায়। মুখে “কমা” বা “উদ্ধৃতি শুরু” বললেও বসে। অন্য ভাষায় সেই ভাষার চিহ্ন বসে, যেমন ؟ আর 。')],
    ...t([[t('Bangla with English in it', 'ইংরেজি শব্দ ইংরেজিতেই থাকে'), t('Speak Bangla with “meeting” or “office” in it, and those words are typed in English. It knows 4,208 of them, the same in Chrome and in the Mac, Windows and Linux apps.', 'বাংলার মধ্যে “মিটিং” বা “অফিস” বললে meeting, office লেখা হয়। এমন ৪,২০৮টা শব্দ Kotha চেনে, Chrome-এ আর Mac, Windows, Linux অ্যাপে একই।')]], [[t('Starts in your language', 'আপনার দেশের ভাষায় শুরু হয়'), t('Hindi in India, Urdu in Pakistan, Japanese in Japan. You can change it while you speak — and pick from 11 interface languages in the desktop app.', 'বাংলাদেশে বাংলা, ভারতে হিন্দি, পাকিস্তানে উর্দু, জাপানে জাপানি। কথা বলতে বলতেও ভাষা বদলানো যায়, আর ডেস্কটপ অ্যাপের গাইড ও মেনু ১১ ভাষায় চলে।')]]),
    [t('Voice commands & shortcuts', 'ভয়েস কমান্ড ও শর্টকাট'), t('Desktop: press <kbd>Alt</kbd> <kbd>Space</kbd> to start, <kbd>Esc</kbd> to stop, or say “Kotha stop”, “Send now”, “Kotha open”, or “Undo last”. Chrome: press <kbd>Ctrl</kbd> twice.', 'ডেস্কটপে <kbd>Alt</kbd> <kbd>Space</kbd> চেপে শুরু, <kbd>Esc</kbd> চেপে বন্ধ—অথবা মুখে বলুন “কথা স্টপ”, “সেন্ড নাও”, “কথা ওপেন” বা “মুছে ফেলো”। Chrome-এ <kbd>Ctrl</kbd> দুবার।')],
    [t('Banglish & optional free AI', 'বাংলিশ ও অপশনাল ফ্রি AI'), t('Speak Bangla in English letters (“Ajker kaj ta shesh.”), or add your own free Groq/Gemini key in the desktop app for 100+ languages & AI polish.', 'বাংলায় বলুন, বাংলিশে লেখা হবে (“Ajker kaj ta shesh.”)। আর ডেস্কটপ অ্যাপে ফ্রি Groq/Gemini Key দিলে ১০০+ ভাষা ও AI ক্লিনআপ পাবেন।')],
  ].map(([h, p]) => `<article><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
  ${tongues(t, '/', lang)}
</section>

<section class="wrap space" id="desktop">
  <h2>${t('Built in Rust: type by voice in every program (~5 MB)', 'Rust-এ তৈরি: যেকোনো অ্যাপে মুখে বলে লিখুন (~৫ MB)')}</h2>
  <p>${t('The Kotha v1.8.2 desktop app is built natively in Rust + Tauri v2 (~5.2 MB bundle, ~24 MB RAM). It waits quietly in your menu bar or tray. Press <kbd>Alt</kbd> <kbd>Space</kbd> (<kbd>⌥</kbd> <kbd>Space</kbd> on Mac), speak naturally in Word, WhatsApp, Notion, Mail, Slack, or VS Code, and press <kbd>Esc</kbd> or say “Kotha stop” when done. Works 100% free with zero API key, or add your own free Groq/Gemini key locally for 100+ languages and AI cleanup.', 'Kotha v1.8.2 ডেস্কটপ অ্যাপটি নেটিভ Rust + Tauri v2 দিয়ে তৈরি (~৫.২ MB, ~২৪ MB RAM)। এটি চুপচাপ মেনু বার বা ট্রে-তে থাকে। <kbd>Alt</kbd> <kbd>Space</kbd> (Mac-এ <kbd>⌥</kbd> <kbd>Space</kbd>) চেপে Word, WhatsApp, Notion, Mail, Slack বা VS Code-এ কথা বলুন, আর থামতে <kbd>Esc</kbd> চাপুন বা “কথা স্টপ” বলুন। কোনো API Key ছাড়াই ফ্রি, চাইলে নিজের ফ্রি Groq/Gemini Key দিয়ে ১০০+ ভাষা ও AI ক্লিনআপ চালাতে পারবেন।')}</p>
  ${lang === 'bn' ? `<img class="clip" src="/img/desktop.webp" width="1440" height="821" loading="lazy" alt="${t('A letter in a writing program. The Kotha bar shows at the top of the screen while spoken Bangla is typed.', 'একটা লেখার অ্যাপে চিঠি। স্ক্রিনের উপরে Kotha-র বার ভাসছে, মুখে বলা বাংলা লেখা হচ্ছে।')}">` : screen(...examples[0])}
</section>

<section class="wash" id="install"><div class="wrap space">
  <h2>${t('Where do you want to type?', 'কোথায় লিখতে চান?')}</h2>
  <p>${t('Choose your computer, or only Chrome.', 'আপনার কম্পিউটার বেছে নিন, অথবা শুধু Chrome।')}</p>
  <p id="phone" hidden>${t('You are on a phone. Kotha runs on a computer, so open kotha.softnove.com there.', 'আপনি এখন ফোনে আছেন। Kotha কম্পিউটারে চলে, তাই কম্পিউটার থেকে kotha.softnove.com খুলুন।')}</p>
  <fieldset class="where" data-yours="${t('Your computer', 'আপনার কম্পিউটার')}"><legend>${t('Where to install Kotha', 'Kotha কোথায় ইনস্টল করবেন')}</legend>${WAYS(t).map(({ id, name, sub }, i) => `<label><input type="radio" name="where" value="${id}"${i ? '' : ' checked'}>${I(id)}<b>${name}</b><small>${sub}</small></label>`).join('')}</fieldset>
  ${WAYS(t).map(({ id, title, text, files, need, steps, shortcuts }) => `<div class="way split ${id}">
    <div><h3>${title}</h3><p>${text}</p>
      <div class="actions">${files.map(([file, label], i) => `<a class="btn${i ? ' alt' : ''}" href="${LATEST}/${file}">${I('download')}${label}</a>`).join('')}</div>
      <small>${need}</small>
      <a class="link" href="${t('', '/bn')}/help/${id}">${t('Something not working?', 'কোনো সমস্যা হচ্ছে?')}</a></div>
    <ol>${steps.map((step) => `<li>${step}</li>`).join('')}</ol>
    <div class="keys"><h4>${t('Shortcuts', 'শর্টকাট')}</h4><dl>${shortcuts.map(([press, does]) => `<div><dt>${press}</dt><dd>${does}</dd></div>`).join('')}</dl></div>
  </div>`).join('\n  ')}
  <h3>${t('Or watch how it is done', 'অথবা ভিডিওতে দেখে নিন')}</h3>
  ${film('guide', lang, t('Film: how to set up Kotha', 'ভিডিও: Kotha কীভাবে চালু করবেন'))}
</div></section>

<section class="wrap space ask" id="questions">
  <h2>${t('Questions', 'প্রশ্ন ও উত্তর')}</h2>
  ${[
    [t('Is it really free?', 'সত্যিই কি ফ্রি?'), t('Yes. There is no paid version, there are no ads, and you do not need an account.', 'হ্যাঁ। কোনো পেইড ভার্সন বা বিজ্ঞাপন নেই, অ্যাকাউন্টও লাগে না।')],
    [t('Where does my voice go?', 'আমার কণ্ঠ কোথায় যায়?'), t(`While you dictate, Chrome sends the audio to Google’s speech service to turn it into text. Kotha has no server and keeps neither your voice nor your words. <a class="link" href="/privacy">Privacy policy</a>`, `কথা বলার সময় Chrome অডিওটা Google-এর স্পিচ সার্ভিসে পাঠায়, সেখানে তা লেখা হয়। Kotha-র কোনো সার্ভার নেই। আপনার কণ্ঠ বা লেখা কিছুই জমা রাখে না। <a class="link" href="/bn/privacy">গোপনীয়তা নীতি</a>`)],
    [t('Why does Chrome say it can read data on all sites?', 'Chrome কেন বলে এটা সব সাইটের ডেটা পড়তে পারে?'), t('The mic has to appear in text boxes on every site. Kotha checks only the text box you are using, and listens only after you click the mic, the icon or the shortcut.', 'সব সাইটের টেক্সট বক্সে মাইক দেখাতে এই অনুমতি লাগে। Kotha শুধু আপনার ব্যবহার করা বক্সটা দেখে। মাইক, আইকন বা শর্টকাট চাপার আগে কিছু শোনে না।')],
    [t('Does it work on a phone or in Firefox?', 'মোবাইলে বা Firefox-এ চলে?'), t('Not on a phone. The extension is for Chrome on a computer. To type in Firefox, use the desktop app. Both need the internet.', 'মোবাইলে চলে না। এক্সটেনশনটা কম্পিউটারের Chrome-এর জন্য। Firefox-এ লিখতে ডেস্কটপ অ্যাপটা নিন। দুটোতেই ইন্টারনেট লাগে।')],
    [t('Why does my computer warn me about the desktop app?', 'ডেস্কটপ অ্যাপ খুলতে কম্পিউটার সতর্ক করে কেন?'), t(`Apple and Microsoft check only apps whose makers pay for a yearly certificate. Kotha is free and does not have one yet. Its code is public, so anyone can check it.`, `Apple আর Microsoft যাচাই করে শুধু সেসব অ্যাপ, যাদের নির্মাতা প্রতি বছর টাকা দিয়ে সার্টিফিকেট নেয়। Kotha ফ্রি, এখনো সার্টিফিকেট নেই। এর কোড সবার জন্য খোলা, যে কেউ দেখে নিতে পারে।`)],
    [t('Can I help improve Kotha?', 'Kotha-র উন্নতিতে আমি কি সাহায্য করতে পারি?'), t(`Yes. Kotha is open source under the MIT licence. Add missing words, fix a mark in your language, or change the code, and send it to us on GitHub. We check it, and it reaches everyone in the next version. <a class="link" href="/contribute">How to contribute</a>`, `হ্যাঁ। Kotha ওপেন সোর্স, MIT লাইসেন্সে। বাদ পড়া শব্দ যোগ করুন, আপনার ভাষার বিরাম চিহ্ন ঠিক করুন বা কোড বদলে GitHub-এ আমাদের পাঠান। আমরা দেখে নিলে পরের ভার্সনে সবার কাছে পৌঁছে যায়। <a class="link" href="/bn/contribute">কীভাবে সাহায্য করবেন</a>`)],
  ].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
</section>

<section class="deep" id="review"><div class="wrap space">
  <h2>${t('Does Kotha help you?', 'Kotha কাজে লাগছে?')}</h2>
  <p>${t('It is free. If you like it, tell others. If something is wrong, <a class="link" href="/report">tell us</a>.', 'এটা ফ্রি। ভালো লাগলে অন্যদের জানান। কোনো সমস্যা হলে <a class="link" href="/bn/report">আমাদের জানান</a>।')}</p>
  <div class="actions">
    <a class="btn" href="${t('', '/bn')}/review">${t('Write a review', 'রিভিউ লিখুন')}</a>
    <a class="btn alt" href="${REPO}">${t('Star it on GitHub', 'GitHub-এ স্টার দিন')}</a>
    <a class="btn alt" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}">${t('Share on Facebook', 'Facebook-এ শেয়ার')}</a>
    <a class="btn alt" href="https://wa.me/?text=${share}">${t('Share on WhatsApp', 'WhatsApp-এ শেয়ার')}</a>
  </div>
</div></section>

<section class="wash" id="contact"><div class="wrap space split">
  <div>
    <h2>${t('Contact us', 'আমাদের সাথে যোগাযোগ')}</h2>
    <p>${t('Send a question, a problem or an idea. We usually answer within one working day.', 'প্রশ্ন, সমস্যা বা পরামর্শ পাঠান। সাধারণত এক কর্মদিবসের মধ্যে উত্তর দিই।')}</p>
    <a class="link" href="mailto:${EMAIL}">${I('mail')}${EMAIL}</a>
    <a class="link" href="https://wa.me/8801616092707">${I('chat')}${t('WhatsApp: +880 1616-092707', 'WhatsApp-এ লিখুন: +880 1616-092707')}</a>
  </div>
  ${form(t)}
</div></section>
` });
}

// *Buttons* and {keys} in languages.js.
export const rich = (text) => text.replace(/&/g, '&amp;').replace(/\*(.+?)\*/g, '<b>$1</b>').replace(/~(.+?)~/g, '<code>$1</code>').replace(/\{(Ctrl|Alt|Shift|Esc|K|S|V)\}/g, '<kbd>$1</kbd>');

/** The home page in every other language: the same parts, without what is only about Bangla. */
export function local(lang) {
  const [name, tagline, h1, lead, download, free, says, types, , , , , , , , talk, ...rest] = ENGLISH;
  const t = (english) => rich(LOCAL[lang].t(english));
  const [box, boxText, marks, marksText, start, startText, mouse, mouseText, every, everyText, whereTo, phone, yours, all, only, need, open, warning, allow, speak, macOpen, macStop, linuxOpen, linuxAsk, unzip, address, developer, load, microphone, copy, copied, voice, voiceText, onPhone, onPhoneText, warn, warnText, helps, tell, write] = rest;
  const examples = [example(lang), EXAMPLES[2], ...['es', 'hi', 'ar', 'ja'].filter((code) => code !== lang).slice(0, 3).map(example)];
  const keysFor = (mac) => t(speak).replace('<kbd>K</kbd>', mac ? keys('⌥', 'Space') : keys('Alt', 'Space'));
  const ways = [
    ['windows', 'Windows', all, [['Kotha-windows.exe', 'Windows']], [t(open), t(warning), t(allow), keysFor()]],
    ['mac', 'Mac', all, [['Kotha-mac-arm64.dmg', 'Apple (M1+)'], ['Kotha-mac-x64.dmg', 'Intel']], [t(macOpen), t(macStop), t(allow), keysFor(true)]],
    ['linux', 'Linux', all, [['Kotha-linux.deb', 'Linux']], [t(linuxOpen), t(linuxAsk), keysFor()]],
    ['chrome', 'Chrome', only, [['kotha.zip', 'Chrome']], [t(unzip), `${t(address)} ${copyButton(t(copy), t(copied))}`, t(developer), t(load), t(microphone), t(mouseText)]],
  ];
  const share = encodeURIComponent(`Kotha: ${LOCAL[lang].t(name)} ${SITE}/${lang}`);
  return shell(lang, '', { title: `${t(name)} | Kotha`, description: t(tagline), head: appSchema(lang, t(tagline)), main: `${hero(t(h1), t(lead), t(download), t(free), t('Languages'), t(says), t(types), examples)}

<section class="wrap film">${film('kotha', lang, 'Kotha (English)')}</section>

<section class="wrap space" id="features">
  <h2>${t(talk)}</h2>
  <div class="does">${[[start, startText], [box, boxText], [marks, marksText], [mouse, mouseText]].map(([h, p]) => `<article><h3>${t(h)}</h3><p>${t(p)}</p></article>`).join('')}</div>
  ${tongues(t, '/', lang)}
</section>

<section class="wrap space" id="desktop">
  <h2>${t(every)}</h2>
  <p>${t(everyText)}</p>
  ${screen(...examples[0])}
</section>

<section class="wash" id="install"><div class="wrap space">
  <h2>${t(whereTo)}</h2>
  <p id="phone" hidden>${t(phone)}</p>
  <fieldset class="where" data-yours="${t(yours)}"><legend>${t(whereTo)}</legend>${ways.map(([id, name, sub], i) => `<label><input type="radio" name="where" value="${id}"${i ? '' : ' checked'}>${I(id)}<b>${name}</b><small>${t(sub)}</small></label>`).join('')}</fieldset>
  ${ways.map(([id, name, , files, steps]) => `<div class="way split ${id}">
    <div><h3>Kotha · ${name}</h3>
      <div class="actions">${files.map(([file, label], i) => `<a class="btn${i ? ' alt' : ''}" href="${LATEST}/${file}">${I('download')}${label}</a>`).join('')}</div>
      <small>${t(need)}</small>
      <a class="link" href="/${lang}/help/${id}">${t('Help')}</a></div>
    <ol>${steps.map((step) => `<li>${step}</li>`).join('')}</ol>
  </div>`).join('\n  ')}
</div></section>

<section class="wrap space ask" id="questions">
  <h2>${t('Questions')}</h2>
  ${[[voice, voiceText], [onPhone, onPhoneText], [warn, warnText]].map(([q, a]) => `<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('')}
</section>

<section class="deep" id="review"><div class="wrap space">
  <h2>${t(helps)}</h2>
  <p>${t(tell)}</p>
  <div class="actions">
    <a class="btn" href="https://wa.me/?text=${share}">WhatsApp</a>
    <a class="btn alt" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${SITE}/${lang}`)}">Facebook</a>
    <a class="btn alt" href="${REPO}">GitHub</a>
  </div>
</div></section>

<section class="wash" id="contact"><div class="wrap space split">
  <div>
    <h2>${t('Contact')}</h2>
    <p>${t(write)}</p>
    <a class="link" href="mailto:${EMAIL}">${I('mail')}${EMAIL}</a>
  </div>
  ${form(t)}
</div></section>
` });
}

export function privacy(lang) {
  const t = words(lang);
  return shell(lang, '/privacy', {
    title: t('Kotha privacy policy', 'Kotha-র গোপনীয়তা নীতি'),
    description: t('What Kotha does with your voice, your words and the messages you send us.', 'আপনার কণ্ঠ, লেখা আর আমাদের পাঠানো বার্তা নিয়ে Kotha কী করে।'),
    main: `<h1>${t('Privacy policy', 'গোপনীয়তা নীতি')}</h1>
<p>${t('Last updated 31 December 2026. This covers the Kotha extension, the Rust desktop app and this website. Kotha is made by SoftNove.', 'সর্বশেষ হালনাগাদ ৩১ ডিসেম্বর ২০২৬। Kotha এক্সটেনশন, Rust ডেস্কটপ অ্যাপ আর এই ওয়েবসাইট, সবগুলোর জন্য এই নীতি। Kotha বানিয়েছে SoftNove।')}</p>
${[
    [t('In short', 'সংক্ষেপে'), t('Kotha never keeps your voice or your words on any SoftNove server. Neither the extension nor the app has analytics or ads, and if you choose to add your own free Groq or Gemini API key, it stays strictly in your local config file on your computer.', 'Kotha আপনার কণ্ঠ বা লেখা কখনো SoftNove-এর কোনো সার্ভারে জমা রাখে না। এক্সটেনশন বা অ্যাপে কোনো অ্যানালিটিক্স বা বিজ্ঞাপন নেই। আপনি চাইলে নিজের ফ্রি Groq বা Gemini API Key যোগ করতে পারেন—সেটি শুধুমাত্র আপনার কম্পিউটারের লোকাল ফাইলেই থাকে।')],
    [t('Your voice', 'আপনার কণ্ঠ'), t('Kotha uses the microphone only after you start dictation, and stops when you press Stop or Esc, or leave the tab. The desktop app also stops after a minute without words, and it listens through the Chrome or Edge on your computer. Your browser sends the audio to its own speech service to turn it into text: Google for Chrome, Microsoft for Edge. Their privacy policies apply to that audio.', 'আপনি চালু করার পরেই Kotha মাইক্রোফোন ব্যবহার করে। Stop বা Esc চাপলে, কিংবা ট্যাব ছেড়ে গেলে থেমে যায়। ডেস্কটপ অ্যাপ এক মিনিট কথা না শুনলেও থামে, আর শোনে আপনার কম্পিউটারের Chrome বা Edge দিয়ে। অডিওটা লেখায় বদলাতে ব্রাউজার তার নিজের স্পিচ সার্ভিসে পাঠায়: Chrome হলে Google, Edge হলে Microsoft। ওই অডিওর বেলায় তাদের গোপনীয়তা নীতি চলে।')],
    [t('Your words', 'আপনার লেখা'), t('The words go into the text box you chose, or to your clipboard if you press Copy. The desktop app types wherever your cursor is, so look at the cursor before you speak. On Linux, and when typing is not allowed, it uses the clipboard. Kotha does not send your words anywhere.', 'লেখাটা আপনার বেছে নেওয়া টেক্সট বক্সে যায়, আর Copy চাপলে ক্লিপবোর্ডে। ডেস্কটপ অ্যাপ লেখে যেখানে কার্সর আছে সেখানে, তাই বলার আগে কার্সরটা দেখে নিন। Linux-এ, আর লেখার অনুমতি না থাকলে, অ্যাপটা ক্লিপবোর্ড ব্যবহার করে। Kotha আপনার লেখা আর কোথাও পাঠায় না।')],
    [t('The sites you visit', 'আপনি যেসব সাইটে যান'), t('Kotha runs on the pages you visit so it can show the mic and type into the text box you are using. To add a space where needed, it checks the character before the cursor. It does not collect page content or browsing history.', 'মাইক দেখাতে আর আপনার ব্যবহার করা টেক্সট বক্সে লিখতে Kotha সব পাতায় চলে। দরকারে ফাঁকা জায়গা বসাতে কার্সরের আগের অক্ষরটা দেখে। পাতার লেখা বা ব্রাউজিংয়ের ইতিহাস সংগ্রহ করে না।')],
    [t('What stays on your computer', 'আপনার কম্পিউটারে যা থাকে'), t('The languages you chose, where you put the mic on a site or the bar on your screen, and whether you finished setting up the app. Removing the extension deletes what it kept. Until you choose one, Kotha picks the main language of your country from the computer’s time zone, without storing or sending it.', 'আপনার বেছে নেওয়া ভাষা, কোন সাইটে মাইকটা আর স্ক্রিনে বারটা কোথায় রেখেছেন, আর অ্যাপ সেট করা শেষ কি না। এক্সটেনশন সরালে তার রাখা তথ্য মুছে যায়। আপনি ভাষা বাছার আগে Kotha কম্পিউটারের টাইম জোন দেখে দেশের প্রধান ভাষা বেছে নেয়। টাইম জোনটা জমা রাখে না, কোথাও পাঠায়ও না।')],
    [t('Updates', 'আপডেট'), t('The desktop app asks GitHub, where its versions are kept, whether there is a new one: when it starts and every six hours. As with any download, GitHub sees your internet address. Nothing about you or your words is sent.', 'নতুন ভার্সন এসেছে কি না জানতে ডেস্কটপ অ্যাপ চালু হওয়ার সময় আর প্রতি ছয় ঘণ্টায় GitHub-এ খোঁজ নেয়, ভার্সনগুলো সেখানেই থাকে। যেকোনো ডাউনলোডের মতোই GitHub আপনার ইন্টারনেট ঠিকানা দেখতে পায়। আপনার বা আপনার লেখার কোনো তথ্য পাঠানো হয় না।')],
    [t('This website', 'এই ওয়েবসাইট'), t('If you choose a language or the dark look, your browser remembers it. The site guesses your first language from your country and browser. The menu at the top comes from accounts.softnove.com, the login our apps share. Kotha does not need it. When you download Kotha here, we count it. To count one internet address only once an hour, we keep a scrambled form of the address and delete it within about a day. Cloudflare runs the site.', 'আপনি কোনো ভাষা বা গাঢ় রং বেছে নিলে আপনার ব্রাউজার সেটা মনে রাখে। দেশ আর ব্রাউজার দেখে সাইটটা প্রথম ভাষা ঠিক করে। উপরের মেনুটা আসে accounts.softnove.com থেকে, যা আমাদের সব অ্যাপের লগইন। Kotha চালাতে লগইন লাগে না। এখান থেকে Kotha ডাউনলোড করলে আমরা সেটা গুনি। একই ইন্টারনেট ঠিকানা থেকে এক ঘণ্টায় একবারই গুনতে ঠিকানাটার একটা সাংকেতিক রূপ রাখি, আর প্রায় এক দিনের মধ্যে মুছে ফেলি। সাইটটা চলে Cloudflare-এ।')],
    [t('Messages and reviews', 'বার্তা ও রিভিউ'), t('When you write to us or send a review here, we receive your name, email and text. A problem report also has the device and the details you put in the form. They are kept in SoftNove’s support inbox and sent to our email, so we can read them and answer. We show a review on this site only if you allowed it, and never with your email. Write to us if you want yours deleted.', 'এখান থেকে বার্তা বা রিভিউ পাঠালে আপনার নাম, ইমেইল আর লেখাটা আমরা পাই। সমস্যার রিপোর্টে ফর্মে দেওয়া ডিভাইসের নাম আর তথ্যও থাকে। পড়তে ও উত্তর দিতে তা SoftNove-এর সাপোর্ট ইনবক্সে থাকে, আর আমাদের ইমেইলেও আসে। আপনি অনুমতি দিলে তবেই রিভিউ এই সাইটে দেখাব, ইমেইল কখনো দেখাব না। মুছে ফেলতে চাইলে আমাদের লিখুন।')],
    [t('Contact', 'যোগাযোগ'), `<a class="link" href="mailto:${EMAIL}">${I('mail')}${EMAIL}</a>`],
  ].map(([h, p]) => `<h2>${h}</h2>\n<p>${p}</p>`).join('\n')}
`,
  });
}

/** What is new in each version. */
export function releases(lang) {
  const t = words(lang);
  const day = (date) => new Intl.DateTimeFormat(t('en-GB', 'bn-BD'), { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
  return shell(lang, '/releases', {
    title: t('What’s new in Kotha', 'Kotha-য় নতুন কী এলো'),
    description: t('Every version of Kotha and what changed in it.', 'Kotha-র প্রতিটা ভার্সন, আর তাতে কী কী বদলেছে।'),
    main: `<h1>${t('What’s new', 'নতুন কী এলো')}</h1>
<p>${t('Every version of Kotha, newest first.', 'Kotha-র সব ভার্সন, নতুনটা সবার আগে।')}</p>
${RELEASES.map(({ version, date, title, picture, still, items }, i) => `<article class="release" id="v${version}">
  <header><b>${version}</b><time datetime="${date}">${day(date)}</time>${i ? '' : `<a class="btn small" href="${t('/', '/bn')}#install">${I('download')}${t('Download', 'ডাউনলোড')}</a>`}</header>
  <div><h2>${t(...title)}</h2>${picture ? `<picture>${still ? `<source media="(prefers-reduced-motion:reduce)" srcset="/img/${still}">` : ''}<img class="clip" src="/img/${picture}" width="1440" height="${picture === 'demo-still.webp' ? 741 : 821}" loading="lazy" alt=""></picture>` : ''}
    <dl>${items.map(([name, text]) => `<div><dt>${t(...name)}</dt><dd>${t(...text)}</dd></div>`).join('')}</dl></div>
</article>`).join('\n')}
`,
  });
}

export const stars = (t) => `<fieldset><legend>${t('How is Kotha for you?', 'Kotha আপনার কেমন লাগছে?')}</legend>${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="stars" value="${n}" required aria-label="${t('{N} out of 5', '৫-এ {N}').replace('{N}', t(String(n), '১২৩৪৫'[n - 1]))}">${I('star')}</label>`).join('')}</fieldset>
    `;
export const mayShow = (t) => `<label class="allow"><input type="checkbox" name="show">${t('You may show my name and review on this site.', 'আমার নাম ও রিভিউ এই সাইটে দেখাতে পারেন।')}</label>
    `;

export function review(lang) {
  const t = words(lang);
  return shell(lang, '/review', {
    title: t('Review Kotha', 'Kotha নিয়ে রিভিউ লিখুন'),
    description: t('Tell us how Kotha works for you. No account needed.', 'Kotha কেমন চলছে, আমাদের জানান। কোনো অ্যাকাউন্ট লাগে না।'),
    main: `<h1>${t('Write a review', 'রিভিউ লিখুন')}</h1>
<p>${t('Tell us what works and what does not. You do not need an account, and we never show your email.', 'কী ভালো লাগছে আর কী লাগছে না, দুটোই লিখুন। কোনো অ্যাকাউন্ট লাগে না। আপনার ইমেইল কাউকে দেখাব না।')}</p>
${form(t, stars(t), t('Your review', 'আপনার রিভিউ'), mayShow(t), t('Send review', 'রিভিউ পাঠান'))}
`,
  });
}

/** The films besides the main one, and who each is for. */
const FILMS = (t) => [
  ['kotha', t('What Kotha is', 'Kotha কী'), t('What it does and how it works, in a minute and a half.', 'কী করে আর কীভাবে কাজ করে, দেড় মিনিটে।')],
  ['guide', t('How to set it up', 'কীভাবে চালু করবেন'), t('Download, install and first words on Windows, Mac, Linux and Chrome.', 'Windows, Mac, Linux ও Chrome-এ ডাউনলোড, ইনস্টল আর প্রথম ব্যবহার।')],
  ['business', t('For business owners', 'ব্যবসায়ীদের জন্য'), t('Answer customers, write quotations and leave notes for your team by speaking.', 'মুখে বলে কাস্টমারের উত্তর, কোটেশন আর টিমের জন্য নোট লেখা।')],
  ['replies', t('For support and marketing teams', 'সাপোর্ট ও মার্কেটিং টিমের জন্য'), t('Get through a full inbox by talking, and draft captions and ads the same way.', 'মুখে বলে ইনবক্সের রিপ্লাই দেওয়া, ক্যাপশন আর বিজ্ঞাপনের খসড়া লেখা।')],
  ['developers', t('For developers', 'ডেভেলপারদের জন্য'), t(`Use the code in your own work and help build Kotha. <a class="link" href="/contribute">How to contribute</a>`, `কোডটা নিজের কাজে লাগান, আর Kotha বানাতে সাহায্য করুন। <a class="link" href="/bn/contribute">কীভাবে সাহায্য করবেন</a>`)],
];

/** Every film on one page. Only in English and Bangla, like the films. */
export function videos(lang) {
  const t = words(lang);
  const videoTag = lang === 'bn' ? 'bn' : 'en';
  const head = `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': FILMS(t).map(([name, title, text]) => ({ '@type': 'VideoObject', name: title, description: text.replace(/<[^>]+>/g, ''), thumbnailUrl: `${SITE}/video/${name}-${videoTag}.webp`, contentUrl: `${SITE}/video/${name}-${videoTag}.mp4`, uploadDate: '2026-12-30', inLanguage: videoTag, publisher: ORG_LD })) })}\n</script>\n`;
  return shell(lang, '/videos', {
    title: t('Kotha videos: see it, set it up, use it at work', 'Kotha-র ভিডিও: দেখুন, চালু করুন, কাজে লাগান'),
    description: t('Short films about Kotha, the free voice typing app: what it is, how to set it up, and how businesses, support teams and developers use it.', 'ফ্রি ভয়েস টাইপিং অ্যাপ Kotha নিয়ে ছোট ছোট ভিডিও: এটা কী, কীভাবে চালু করবেন, আর ব্যবসা, সাপোর্ট টিম ও ডেভেলপারদের কী কাজে লাগে।'),
    head,
    main: `<h1>${t('Videos', 'ভিডিও')}</h1>
<p>${t('Each one is about a minute long. They are also <a class="link" href="/bn/videos">in Bangla</a>.', 'প্রতিটা মিনিটখানেকের। <a class="link" href="/videos" data-lang="en">ইংরেজিতেও</a> আছে।')}</p>
${FILMS(t).map(([name, title, text]) => `<h2 id="${name}">${title}</h2>
<p>${text}</p>
${film(name, lang, title)}`).join('\n')}
<div class="actions"><a class="btn" href="${t('/', '/bn')}#install">${t('Get Kotha for free', 'ফ্রিতে Kotha নিন')}</a></div>
`,
  });
}

/** For people who want to use the code or send a change. CONTRIBUTING.md in the repository says the same, shorter. */
export function contribute(lang) {
  const t = words(lang), base = t('', '/bn');
  const file = (path) => `<a class="link" href="${REPO}/blob/main/${path}"><code>${path}</code></a>`;
  const list = (tag, items) => `<${tag}>${items.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;
  return shell(lang, '/contribute', {
    title: t('Kotha for developers: open source voice typing', 'ডেভেলপারদের জন্য Kotha: ওপেন সোর্স ভয়েস টাইপিং'),
    description: t('Kotha is free, open source voice typing under the MIT licence. Use the code in your own product, run it without a build step, and send a change.', 'Kotha ফ্রি, ওপেন সোর্স ভয়েস টাইপিং, MIT লাইসেন্সে। কোড নিজের প্রোডাক্টে ব্যবহার করুন, build ছাড়াই চালান, আর আপনার বদল পাঠান।'),
    main: `<h1>${t('Help build Kotha', 'Kotha বানাতে সাহায্য করুন')}</h1>
<p>${t('Kotha is free and open source. You can use its code in your own work, and you can make Kotha better for everyone. You do not have to be a programmer.', 'Kotha ফ্রি আর ওপেন সোর্স। এর কোড নিজের কাজে লাগাতে পারেন, আবার সবার জন্য Kotha-কে আরও ভালো করতেও পারেন। প্রোগ্রামার না হলেও চলবে।')}</p>
${film('developers', lang, t('Film: Kotha for developers', 'ভিডিও: ডেভেলপারদের জন্য Kotha'))}
<div class="actions"><a class="btn" href="${REPO}">${t('Open the code on GitHub', 'GitHub-এ কোড দেখুন')}</a><a class="btn alt" href="${base}/report">${t('Tell us what went wrong', 'কী ভুল হলো, জানান')}</a></div>
<h2>${t('Use it in your own work', 'নিজের কাজে ব্যবহার')}</h2>
${list('ul', [
    t('The licence is MIT. Change the code, share it, and put it in your own product, also a paid one. Keep the licence text with it.', 'লাইসেন্স MIT। কোড বদলান, শেয়ার করুন, নিজের প্রোডাক্টে বসান, পেইড হলেও। শুধু লাইসেন্সের লেখাটা সাথে রাখুন।'),
    t(`The rules for punctuation in 39 languages are in one file, ${file('extension/writing.js')}. It is plain JavaScript and needs nothing else.`, `৩৯ ভাষার বিরাম চিহ্নের নিয়ম একটা ফাইলেই আছে, ${file('extension/writing.js')}। সাধারণ JavaScript, আর কিছু লাগে না।`),
    t('While you code, the desktop app types commit messages, documentation and prompts wherever your cursor is.', 'কোড করার সময় ডেস্কটপ অ্যাপ commit message, documentation আর prompt লিখে দেয়, কার্সর যেখানে সেখানেই।'),
  ])}
<h2>${t('Run it', 'চালিয়ে দেখুন')}</h2>
${list('ol', [
    t(`Clone the code: <code>git clone ${REPO}</code>`, `কোড clone করুন: <code>git clone ${REPO}</code>`),
    t('Open <code>chrome://extensions</code>, turn on <b>Developer mode</b>, choose <b>Load unpacked</b> and pick the <code>extension</code> folder. There is no build step.', '<code>chrome://extensions</code> খুলে <b>Developer mode</b> চালু করুন, <b>Load unpacked</b> চেপে <code>extension</code> ফোল্ডারটা দেখিয়ে দিন। কোনো build লাগে না।'),
    t('For the Rust + Tauri v2 desktop app: <code>cd desktop</code>, <code>npm install</code>, then <code>npm run dev</code> (requires Rust toolchain). Run <code>cd desktop/src-tauri && cargo test --release</code> for unit tests.', 'Rust + Tauri v2 ডেস্কটপ অ্যাপের জন্য: <code>cd desktop</code>, <code>npm install</code>, তারপর <code>npm run dev</code> (Rust ইনস্টল থাকতে হবে)। ইউনিট টেস্টের জন্য <code>cd desktop/src-tauri && cargo test --release</code> চালান।'),
  ])}
<h2>${t('Good places to start', 'শুরু করার মতো কাজ')}</h2>
${list('ul', [
    t(`<b>A word is missing:</b> add it to ${file('extension/english-words.js')}.`, `<b>কোনো ইংরেজি শব্দ বাদ পড়েছে:</b> ${file('extension/english-words.js')}-এ যোগ করুন।`),
    t(`<b>A mark is wrong in your language:</b> change ${file('extension/writing.js')} and add your sentence to the tests.`, `<b>আপনার ভাষায় কোনো চিহ্ন ভুল বসে:</b> ${file('extension/writing.js')} ঠিক করে টেস্টে আপনার বাক্যটা যোগ করুন।`),
    t(`<b>A text on this website reads badly:</b> correct it in ${file('site/page.js')}.`, `<b>এই সাইটের কোনো লেখা ঠিক নেই:</b> ${file('site/page.js')}-এ ঠিক করুন।`),
    t(`<b>You do not write code:</b> <a class="link" href="/report">tell us</a> what you said, what Kotha typed, and what you expected.`, `<b>কোড লেখেন না:</b> আপনি কী বললেন, Kotha কী লিখল আর কী হওয়ার কথা ছিল, <a class="link" href="/bn/report">আমাদের জানান</a>।`),
  ])}
<h2>${t('Send your change', 'আপনার বদল পাঠান')}</h2>
${list('ol', [
    t('Fork the repository and make a branch.', 'Repository fork করে একটা branch বানান।'),
    t('Make one change. Small ones are checked sooner.', 'একবারে একটা বদল করুন। ছোট হলে তাড়াতাড়ি দেখা যায়।'),
    t('Run <code>npm install</code> and <code>npm test</code>. The tests use a fake speech engine, so your microphone stays off.', '<code>npm install</code> আর <code>npm test</code> চালান। টেস্টে নকল স্পিচ ইঞ্জিন চলে, তাই আপনার মাইক্রোফোন চালু হয় না।'),
    t('Open a pull request and say what is better now, with an example. The tests run again by themselves on Mac, Windows and Linux.', 'Pull request খুলে উদাহরণসহ লিখুন কী ভালো হলো। Mac, Windows আর Linux-এ টেস্ট নিজে থেকেই আবার চলে।'),
  ])}
<p>${t('We read every change. Once it is merged, it reaches everyone in the next version.', 'প্রতিটা বদল আমরা পড়ে দেখি। Merge হলে পরের ভার্সনে সবার কাছে পৌঁছে যায়।')}</p>
<h2>${t('Two rules', 'দুটো নিয়ম')}</h2>
${list('ul', [
    t('<b>Never test with the real speech service.</b> It sends the sound of your room to Google.', '<b>আসল স্পিচ সার্ভিস দিয়ে টেস্ট করবেন না।</b> সেটা আপনার ঘরের আওয়াজ Google-এ পাঠায়।'),
    t('<b>Kotha stays private.</b> We do not accept accounts, tracking, advertising, or code that sends words anywhere.', '<b>Kotha ব্যক্তিগত থাকবে।</b> অ্যাকাউন্ট, ট্র্যাকিং, বিজ্ঞাপন বা লেখা কোথাও পাঠায় এমন কোড আমরা নিই না।'),
  ])}
`,
  });
}

/** Answers "how do I type Bangla by voice", for people who search for it and do not know Kotha yet. */
export function guide(lang) {
  const t = words(lang);
  const home = t('/', '/bn');
  const list = (items) => `<ol>${items.map((x) => `<li>${x}</li>`).join('')}</ol>`;
  const title = t('How to type Bangla by voice on a computer or phone', 'বাংলা ভয়েস টাইপিং: কম্পিউটার ও মোবাইলে মুখে বলে লেখার নিয়ম');
  const description = t(
    'Three free ways to type Bangla by speaking: in Google Docs, in any text box in Chrome, and on an Android phone. With steps and fixes for common problems.',
    'মুখে বলে বাংলা লেখার তিনটি ফ্রি উপায়: Google Docs-এ, Chrome-এর যেকোনো টেক্সট বক্সে আর Android মোবাইলে। ধাপে ধাপে নিয়ম ও সাধারণ সমস্যার সমাধান।');
  return shell(lang, '/bangla-voice-typing', {
    title,
    description,
    head: articleSchema(lang, '/bangla-voice-typing', title, description),
    main: `<h1>${t('How to type Bangla by voice', 'বাংলা ভয়েস টাইপিং করার নিয়ম')}</h1>
<p>${t('You can type Bangla by speaking, without learning a keyboard layout and without paying. Which way suits you depends on where you write:', 'কিবোর্ড না শিখে, টাকা খরচ না করেও মুখে বলে বাংলা লেখা যায়। কোন উপায়টা আপনার জন্য ভালো, তা নির্ভর করে আপনি কোথায় লেখেন:')}</p>
<ul>
<li>${t('<b>A long document on a computer:</b> Google Docs.', '<b>কম্পিউটারে বড় লেখা:</b> Google Docs।')}</li>
<li>${t('<b>Chats, emails, comments and forms on a computer:</b> a Chrome extension such as Kotha, which we make.', '<b>কম্পিউটারে চ্যাট, ইমেইল, কমেন্ট বা ফর্ম:</b> Chrome এক্সটেনশন, যেমন আমাদের বানানো Kotha।')}</li>
<li>${t('<b>Anything on an Android phone:</b> the Gboard keyboard.', '<b>Android মোবাইলে যেকোনো লেখা:</b> Gboard কিবোর্ড।')}</li>
</ul>
<h2>${t('1. In Google Docs', '১. Google Docs-এ')}</h2>
${list([
    t('Open a document at docs.google.com in Chrome.', 'Chrome-এ docs.google.com থেকে একটা ডকুমেন্ট খুলুন।'),
    t('In the menu, choose <b>Tools</b>, then <b>Voice typing</b>.', 'মেনু থেকে <b>Tools</b>, তারপর <b>Voice typing</b> বেছে নিন।'),
    t('Above the microphone, change the language to Bangla (Bangladesh) or Bangla (India).', 'মাইক্রোফোনের উপরে ভাষা বদলে বাংলা (বাংলাদেশ) বা বাংলা (ভারত) করুন।'),
    t('Click the microphone and speak. Click it again to stop.', 'মাইক্রোফোনে ক্লিক করে কথা বলুন। থামতে আবার ক্লিক করুন।'),
  ])}
<p>${t('It works only inside Google Docs and the speaker notes of Google Slides. To use the text in a chat or an email, you have to copy it over.', 'এটা শুধু Google Docs আর Google Slides-এর স্পিকার নোটে চলে। চ্যাট বা ইমেইলে লাগলে লেখাটা কপি করে নিতে হয়।')}</p>
<h2>${t('2. In any text box in Chrome', '২. Chrome-এর যেকোনো টেক্সট বক্সে')}</h2>
<p>${t('Kotha is a free Chrome extension that puts a mic on the text box you are using: WhatsApp Web, Messenger, Gmail, comments and forms.', 'Kotha একটা ফ্রি Chrome এক্সটেনশন। আপনি যে টেক্সট বক্সে লিখছেন, তার কোণায় একটা মাইক দেখায়: WhatsApp Web, Messenger, Gmail, কমেন্ট বা ফর্ম।')}</p>
${list([
    t(`<a class="link" href="${home}#install">Install Kotha</a>. It takes about two minutes, because it is not in the Chrome Web Store yet.`, `<a class="link" href="${home}#install">Kotha ইনস্টল করুন</a>। এখনো Chrome Web Store-এ নেই, তাই মিনিট দুয়েক লাগে।`),
    t('Click a text box, then the mic on its corner. Pressing <kbd>Ctrl</kbd> twice does the same.', 'টেক্সট বক্সে ক্লিক করুন, তারপর কোণার মাইকে। <kbd>Ctrl</kbd> দুবার চাপলেও হবে।'),
    t('Speak. Your words are typed there. Press <kbd>Esc</kbd> to finish.', 'কথা বলুন, লেখা ওখানেই হয়ে যাবে। শেষ হলে <kbd>Esc</kbd> চাপুন।'),
  ])}
<p>${t('English words inside a Bangla sentence, such as meeting or office, are typed in English. You can also get Bangla in English letters, the way many people chat.', 'বাংলার মধ্যে “মিটিং” বা “অফিস” বললে ইংরেজিতে meeting, office লেখা হয়। চাইলে পুরো কথাটা বাংলিশেও লেখা যায়, যেমন “Tumi kokhon asbe?”')}</p>
<h2>${t('3. On an Android phone', '৩. Android মোবাইলে')}</h2>
${list([
    t('Install Gboard from Google Play if your phone does not have it, and make it your keyboard.', 'ফোনে Gboard না থাকলে Google Play থেকে নিন, আর সেটাকে কিবোর্ড হিসেবে বেছে নিন।'),
    t('In the settings of Gboard, open <b>Languages</b> and add Bangla.', 'Gboard-এর সেটিংসে <b>Languages</b> খুলে বাংলা যোগ করুন।'),
    t('Open any app, switch the keyboard to Bangla, tap the microphone and speak.', 'যেকোনো অ্যাপে কিবোর্ড বাংলায় নিন, মাইক্রোফোনে চাপ দিয়ে কথা বলুন।'),
  ])}
<h2>${t('If it does not work', 'কাজ না করলে')}</h2>
<ul>
<li>${t('<b>Nothing is typed:</b> check that the browser or app may use the microphone, and that no other program is using it.', '<b>কিছুই লেখা হচ্ছে না:</b> ব্রাউজার বা অ্যাপের মাইক্রোফোন ব্যবহারের অনুমতি আছে কি না দেখুন। অন্য কোনো প্রোগ্রাম মাইক্রোফোন ব্যবহার করছে কি না, তাও দেখুন।')}</li>
<li>${t('<b>The words come out in English:</b> the language is still set to English. Change it to Bangla before you speak.', '<b>ইংরেজিতে লেখা হচ্ছে:</b> ভাষা এখনো ইংরেজিতে আছে। কথা বলার আগে বাংলা করে নিন।')}</li>
<li>${t('<b>Many mistakes:</b> move closer to the microphone, turn off the fan or music, and speak in whole sentences.', '<b>অনেক ভুল হচ্ছে:</b> মাইক্রোফোনের কাছে আসুন, ফ্যান বা গান বন্ধ করুন, আর পুরো বাক্য বলুন।')}</li>
<li>${t('<b>It stops halfway:</b> check your internet connection. Google Docs and Kotha both need it.', '<b>মাঝপথে থেমে যাচ্ছে:</b> ইন্টারনেট দেখুন। Google Docs আর Kotha, দুটোতেই ইন্টারনেট লাগে।')}</li>
</ul>
<p>${t('More fixes for Kotha: <a class="link" href="/help">choose your computer</a>.', 'Kotha-র আরও সমাধান: <a class="link" href="/bn/help">আপনার কম্পিউটার বেছে নিন</a>।')}</p>
<p>${t('Always read the text once before you send it. Names and numbers are where mistakes happen most.', 'পাঠানোর আগে লেখাটা একবার পড়ে নিন। নাম আর সংখ্যায় ভুল বেশি হয়।')}</p>
<div class="actions"><a class="btn" href="${home}#install">${t('Get Kotha for free', 'ফ্রিতে Kotha নিন')}</a></div>
`,
  });
}
