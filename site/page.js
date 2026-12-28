const REPO = 'https://github.com/roniahamed/kotha-voice-to-text';
const LATEST = `${REPO}/releases/latest/download`;
const DOWNLOAD = `${LATEST}/kotha.zip`;
const SITE = 'https://kotha.softnove.com';
const EMAIL = 'support@softnove.com';

// Lucide icons, https://lucide.dev (ISC licence in public/fonts/LICENSES.txt)
const ICONS = {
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
const I = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

// What the speech service hears, and what Kotha types. Checked against the extension in test/writing.test.mjs.
export const EXAMPLES = [
  ['bn-BD', 'বাংলা + English', 'কাল অফিসে মিটিং আছে', 'কাল office-এ meeting আছে।'],
  ['bn-Latn', 'Banglish', 'তুমি কখন আসবে', 'Tumi kokhon asbe?'],
  ['en-US', 'English', 'are you free tomorrow', 'Are you free tomorrow?'],
  ['hi-IN', 'हिन्दी', 'तुम कब आओगे', 'तुम कब आओगे?'],
  ['ur-PK', 'اردو', 'آپ کب آئیں گے', 'آپ کب آئیں گے؟'],
  ['ja-JP', '日本語', '明日来ますか', '明日来ますか？'],
];
const LANGUAGES = 'বাংলা, Banglish, English, हिन्दी, اردو, العربية, தமிழ், తెలుగు, मराठी, ગુજરાતી, ಕನ್ನಡ, മലയാളം, नेपाली, සිංහල, فارسی, עברית, Türkçe, Español, Français, Deutsch, Português, Italiano, Nederlands, Svenska, Polski, Čeština, Română, Magyar, Ελληνικά, Русский, Українська, Bahasa Indonesia, Bahasa Melayu, Filipino, Tiếng Việt, ไทย, 日本語, 한국어, 中文, Kiswahili'.split(', ');

const bars = (count, height) => Array.from({ length: count }, (_, i) => `<i style="height:${Math.round(12 + height * Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.17 + 0.5)))}px"></i>`).join('');

const words = (lang) => (en, bn) => (lang === 'bn' ? bn : en);

// Sent by Sumtiko's contact.js to the support inbox that all SoftNove sites share.
const form = (t, first = '', label = t('Message', 'বার্তা'), last = '', send = t('Send message', 'বার্তা পাঠান')) => `<form id="contact-form" method="post" action="https://sumtiko.softnove.com/api/contact">
    <label hidden aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
    ${first}<label>${t('Your name', 'আপনার নাম')}<input name="name" autocomplete="name" required maxlength="80"></label>
    <label>${t('Your email', 'আপনার ইমেইল')}<input name="email" type="email" autocomplete="email" required maxlength="120"></label>
    <label>${label}<textarea name="message" rows="4" required maxlength="1000"></textarea></label>
    ${last}<button class="btn" id="contact-submit">${send}</button>
    <p id="contact-status" role="status" aria-live="polite"></p>
  </form>`;

/** The header, footer and head of every page. path is '' for the home page. Every phrase is t(English, Bangla), so the two languages can only differ in words. */
function shell(lang, path, { title, description, main, head = '' }) {
  const t = words(lang);
  const url = SITE + t(path || '/', `/bn${path}`);
  const home = path && t('/', '/bn');
  const ext = (href, label) => `<a class="link" href="${href}">${label} ${I('out')}</a>`;
  const nav = `<a href="${home}#features">${t('What it does', 'যা যা পারে')}</a><a href="${home}#install">${t('Install', 'ইনস্টল')}</a><a href="${home}#desktop">${t('Desktop app', 'ডেস্কটপ অ্যাপ')}</a><a href="${home}#questions">${t('Questions', 'প্রশ্ন')}</a><a href="${home}#review">${t('Review', 'রিভিউ')}</a><a href="${home}#contact">${t('Contact', 'যোগাযোগ')}</a>`;

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#0f3d32">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}${path || '/'}">
<link rel="alternate" hreflang="bn" href="${SITE}/bn${path}">
<link rel="alternate" hreflang="x-default" href="${SITE}${path || '/'}">
<link rel="icon" type="image/svg+xml" href="/brand/Kotha.svg">
<link rel="apple-touch-icon" href="/icon-128.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kotha">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${SITE}/img/og.png">
<meta name="twitter:card" content="summary_large_image">
${head}<link rel="preload" href="/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/kit.css">
<link rel="stylesheet" href="/site.css">
<script src="/kit.js"></script>
<script defer src="/site.js"></script>
</head>
<body class="kit" id="top">
<header class="top"><div class="wrap bar">
  <a class="brand" href="${home || '#top'}" aria-label="${t('Kotha home', 'Kotha-র প্রথম পাতা')}"><img class="symbol" src="/brand/Kotha.svg" width="39" height="39" alt="">Kotha</a>
  <nav aria-label="${t('Main', 'প্রধান মেনু')}">${nav}<a class="lang" href="${t(`/bn${path}`, `${path || '/'}?lang=en`)}" hreflang="${t('bn', 'en')}">${I('languages')} ${t('Bangla', 'English')}</a></nav>
  <div class="tools">
    <button class="round" id="theme-toggle" type="button" aria-label="${t('Dark mode', 'গাঢ় রং')}">${I('moon', 'moon')}${I('sun', 'sun')}</button>
    <softnove-bar><a class="btn small" href="https://accounts.softnove.com/account?ui_locales=${lang}">${t('Log in', 'লগইন')}</a></softnove-bar>
    <button class="round burger" id="menu" type="button" aria-expanded="false" aria-label="${t('Menu', 'মেনু')}">${I('menu')}</button>
  </div>
</div></header>
<main${path && ' class="wrap text"'}>
${main}</main>
<footer><div class="wrap">
  <div class="foot">
    <div><a class="brand" href="${home || '#top'}"><img class="symbol" src="/brand/Kotha.svg" width="39" height="39" alt="">Kotha</a><p>${t('Say it, and it’s written.', 'মুখে বলুন, লেখা হয়ে যাবে।')}</p></div>
    <div>${nav}</div>
    <div>${ext(t('https://softnove.com', 'https://softnove.com/bn'), 'SoftNove')}${ext('https://sumtiko.softnove.com/', 'Sumtiko')}${ext(t('https://monotiko.softnove.com/', 'https://monotiko.softnove.com/bn/'), 'Monotiko')}${ext('https://boimix.com', 'BoiMix')}<a href="${t('', '/bn')}/bangla-voice-typing">${t('Bangla voice typing guide', 'বাংলা ভয়েস টাইপিংয়ের নিয়ম')}</a><a href="${t('', '/bn')}/privacy">${t('Privacy policy', 'গোপনীয়তা নীতি')}</a></div>
  </div>
  <div class="between legal"><span>${t('© 2026 SoftNove', '© ২০২৬ SoftNove')}</span><a href="#top">${t('Back to top', 'উপরে যান')} ${I('up')}</a></div>
</div></footer>
<script defer src="https://sumtiko.softnove.com/contact.js"></script>
<script async src="https://accounts.softnove.com/bar.js"></script>
</body>
</html>`;
}

/** The home page. */
export function page(lang) {
  const t = words(lang);
  const url = t(`${SITE}/`, `${SITE}/bn`);
  const title = t('Kotha: free voice typing in any text box', 'Kotha (কথা): বাংলা ভয়েস টাইপিং, যেকোনো টেক্সট বক্সে');
  const description = t(
    'Free voice typing for Chrome, Mac, Windows and Linux. Speak, and your words are typed. Bangla, Banglish, English and 37 more languages.',
    'Chrome, Mac, Windows ও Linux-এ ফ্রি ভয়েস টাইপিং। মুখে বলুন, লেখা হয়ে যাবে। বাংলা, বাংলিশ, ইংরেজিসহ ৩৯টি ভাষায় চলে।');
  const download = `<a class="btn" href="${DOWNLOAD}">${I('download')}${t('Download for Chrome', 'Chrome-এর জন্য ডাউনলোড')}</a>`;
  const share = encodeURIComponent(t('Kotha types what you say, in any text box. Free: ', 'Kotha দিয়ে মুখে বললেই লেখা হয়ে যায়। একদম ফ্রি: ') + url);
  const head = `<script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Kotha', applicationCategory: 'BrowserApplication', operatingSystem: 'Chrome, macOS, Windows, Linux', url: `${SITE}/`, description, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, creator: { '@type': 'Organization', name: 'SoftNove', url: 'https://softnove.com/' } })}
</script>
`;

  return shell(lang, '', { title, description, head, main: `<section class="hero deep">
  <div class="hang" aria-hidden="true">${bars(80, 120)}</div>
  <div class="wrap split">
    <div class="intro">
      <h1>${t('Say it, and it’s written.', 'মুখে বলুন, লেখা হয়ে যাবে।')}</h1>
      <p>${t('Kotha puts a mic on the text box you are using. Click it and speak. Your words are typed right there, in chats, emails and forms.', 'যে টেক্সট বক্সে লিখছেন, Kotha তার কোণায় একটা মাইক দেখায়। ক্লিক করে কথা বলুন। চ্যাট, ইমেইল বা ফর্মে আপনার কথা সেখানেই লেখা হয়ে যাবে।')}</p>
      <div class="actions">${download}<a class="btn alt" href="#desktop">${t('Mac, Windows and Linux app', 'Mac, Windows ও Linux অ্যাপ')}</a></div>
      <small>${t('Free for everyone. No account needed, no ads.', 'সবার জন্য ফ্রি। অ্যাকাউন্ট লাগে না, বিজ্ঞাপনও নেই।')}</small>
    </div>
    <div class="demo">
      <div class="pick" role="group" aria-label="${t('Example language', 'নমুনার ভাষা')}">${EXAMPLES.map(([code, name, said, typed], i) => `<button type="button" aria-pressed="${i === 0}" data-said="${said}" data-typed="${typed}" lang="${code}">${name}</button>`).join('')}</div>
      <div class="listen"><div class="voice" aria-hidden="true">${bars(7, 40)}</div><div><small>${t('You say', 'আপনি বলেন')}</small><span id="said" dir="auto">${EXAMPLES[0][2]}</span></div></div>
      <div class="typed"><small>${t('Kotha types', 'Kotha লেখে')}</small><p id="typed" dir="auto" aria-live="polite">${EXAMPLES[0][3]}</p></div>
    </div>
  </div>
</section>

<section class="wrap space" id="features">
  <h2>${t('It writes the way you talk', 'আপনি যেভাবে বলেন, সেভাবেই লেখে')}</h2>
  <picture><source media="(prefers-reduced-motion:reduce)" srcset="/img/demo-still.webp"><img class="clip" src="/img/demo.webp" width="1440" height="741" loading="lazy" alt="${t('A chat. Spoken Bangla is typed into the message box, with the English words in English.', 'একটা চ্যাট। মুখে বলা বাংলা মেসেজ বক্সে লেখা হচ্ছে, ইংরেজি শব্দগুলো ইংরেজিতে।')}"></picture>
  <div class="does">${[
    [t('Works in any text box', 'যেকোনো টেক্সট বক্সে চলে'), t('WhatsApp Web, Messenger, Gmail, comments, search and forms. It never appears on password fields.', 'WhatsApp Web, Messenger, Gmail, কমেন্ট, সার্চ আর ফর্মে। পাসওয়ার্ডের ঘরে কখনো আসে না।')],
    [t('English words stay English', 'ইংরেজি শব্দ ইংরেজিতেই থাকে'), t('Speak Bangla with “meeting” or “office” in it, and those words are typed in English. It knows about 1,600 of them.', 'বাংলার মধ্যে “মিটিং” বা “অফিস” বললে meeting, office লেখা হয়। এমন প্রায় ১,৬০০ শব্দ Kotha চেনে।')],
    [t('Adds your punctuation', 'বিরাম চিহ্ন নিজেই বসায়'), t('Pause, and it adds the mark your language uses: . ? ! or । or ؟ or 。 You can also say “comma” or “question mark”.', 'বাক্য শেষে একটু থামলে দাঁড়ি, প্রশ্নচিহ্ন বা বিস্ময়চিহ্ন বসে যায়। মুখে “কমা” বা “উদ্ধৃতি শুরু” বললেও বসে। অন্য ভাষায় সেই ভাষার চিহ্ন বসে, যেমন ؟ আর 。')],
    [t('Starts in your language', 'আপনার দেশের ভাষায় শুরু হয়'), t('Hindi in India, Urdu in Pakistan, Japanese in Japan. You can change it while you speak.', 'বাংলাদেশে বাংলা, ভারতে হিন্দি, পাকিস্তানে উর্দু, জাপানে জাপানি। কথা বলতে বলতেও ভাষা বদলানো যায়।')],
    [t('No mouse needed', 'মাউস লাগে না'), t('Press <kbd>Ctrl</kbd> twice to start, and twice again to stop. <kbd>Alt</kbd> <kbd>Shift</kbd> <kbd>L</kbd> switches between your last two languages. If the mic is in the way, drag it.', '<kbd>Ctrl</kbd> দুবার চাপলে চালু, আবার দুবার চাপলে বন্ধ। <kbd>Alt</kbd> <kbd>Shift</kbd> <kbd>L</kbd> চাপলে শেষ দুই ভাষার মধ্যে বদলে যায়। মাইকটা টেনে যেখানে খুশি রাখা যায়।')],
    [t('Banglish too', 'বাংলিশেও লেখে'), t('Speak Bangla and get it in English letters: “আজকের কাজটা শেষ” becomes “Ajker kaj ta shesh.”', 'বাংলায় বলুন, ইংরেজি অক্ষরে লেখা হবে: “আজকের কাজটা শেষ” হয়ে যাবে “Ajker kaj ta shesh.”')],
  ].map(([h, p]) => `<article><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
  <ul class="tongues" aria-label="${t('Languages', 'ভাষা')}">${LANGUAGES.map((name) => `<li dir="auto">${name}</li>`).join('')}</ul>
</section>

<section class="wash" id="install"><div class="wrap space split">
  <div>
    <h2>${t('Install it in two minutes', 'দুই মিনিটে ইনস্টল')}</h2>
    <p>${t('Kotha is not in the Chrome Web Store yet, so you add it by hand. New versions do not arrive on their own: download again to update.', 'Kotha এখনো Chrome Web Store-এ নেই, তাই নিজে যোগ করতে হবে। নতুন ভার্সন নিজে থেকে আসবে না, আবার ডাউনলোড করে নিতে হবে।')}</p>
    <div class="actions">${download}</div>
  </div>
  <ol>
    <li>${t('Download the file and unzip it. Keep the folder: Chrome runs Kotha from there.', 'ফাইলটা ডাউনলোড করে আনজিপ করুন। ফোল্ডারটা মুছবেন না, Chrome ওখান থেকেই Kotha চালায়।')}</li>
    <li>${t('Open this address in Chrome:', 'Chrome-এ এই ঠিকানা খুলুন:')} <button id="copy" type="button" data-done="${t('Copied', 'কপি হয়েছে')}"><code>chrome://extensions</code> <span role="status">${t('Copy', 'কপি')}</span></button></li>
    <li>${t('Turn on <b>Developer mode</b> at the top right.', 'উপরে ডান দিকে <b>Developer mode</b> চালু করুন।')}</li>
    <li>${t('Choose <b>Load unpacked</b> and pick the unzipped folder.', '<b>Load unpacked</b>-এ ক্লিক করে আনজিপ করা ফোল্ডারটা দেখিয়ে দিন।')}</li>
    <li>${t('On the page that opens, click <b>Allow microphone</b>. That’s it.', 'যে পাতা খুলবে, সেখানে <b>Allow microphone</b> চাপুন। ব্যস।')}</li>
  </ol>
</div></section>

<section class="wrap space" id="desktop">
  <h2>${t('Type by voice in every program', 'কম্পিউটারের যেকোনো অ্যাপে মুখে বলে লিখুন')}</h2>
  <p>${t('The Kotha app keeps a small mic on your screen. Drag it anywhere. Click where you write, press the shortcut and speak: in Word, Telegram, Notes or a browser.', 'Kotha অ্যাপ চালু করলে স্ক্রিনে একটা ছোট মাইক থাকে, টেনে যেখানে খুশি রাখুন। যেখানে লিখবেন সেখানে ক্লিক করুন, শর্টকাট চেপে কথা বলুন। Word, Telegram, Notes বা ব্রাউজার, সবখানেই লেখা হবে।')}</p>
  <img class="clip" src="/img/desktop.webp" width="1440" height="821" loading="lazy" alt="${t('A letter in a writing program. The Kotha bar floats over it while spoken Bangla is typed.', 'একটা লেখার অ্যাপে চিঠি। উপরে Kotha-র বার ভাসছে, মুখে বলা বাংলা লেখা হচ্ছে।')}">
  <div class="does">${[
    ['Windows', t('Open the file. If Windows shows a blue warning, choose <b>More info</b>, then <b>Run anyway</b>. It uses Chrome, or the Edge you already have.', 'ফাইলটা খুলুন। Windows নীল সতর্কবার্তা দেখালে <b>More info</b>, তারপর <b>Run anyway</b> চাপুন। এটা Chrome দিয়ে চলে, না থাকলে কম্পিউটারের Edge দিয়ে।'), [['Kotha-windows.exe', t('Download for Windows', 'Windows-এর জন্য ডাউনলোড')]]],
    ['Mac', t('Drag Kotha to Applications and open it. If the Mac stops it, go to <b>System Settings</b>, <b>Privacy &amp; Security</b>, and choose <b>Open Anyway</b>. Then allow the microphone and <b>Accessibility</b>, which lets Kotha type. You need Chrome or Edge.', 'Kotha-কে Applications-এ টেনে এনে খুলুন। Mac আটকালে <b>System Settings</b>-এর <b>Privacy &amp; Security</b>-তে গিয়ে <b>Open Anyway</b> চাপুন। তারপর মাইক্রোফোন আর <b>Accessibility</b>-র অনুমতি দিন, এটা ছাড়া Kotha লিখতে পারে না। কম্পিউটারে Chrome বা Edge থাকতে হবে।'), [['Kotha-mac-arm64.dmg', t('For Apple chip (M1 and later)', 'Apple চিপ (M1 বা নতুন)')], ['Kotha-mac-x64.dmg', t('For Intel', 'Intel')]]],
    ['Linux', t('For Ubuntu, Debian and Mint. You need Chrome or Edge. In a Wayland session, which newer Ubuntu uses, Kotha copies your words and you paste them with <kbd>Ctrl</kbd> <kbd>V</kbd>.', 'Ubuntu, Debian ও Mint-এর জন্য। Chrome বা Edge থাকতে হবে। নতুন Ubuntu-র Wayland সেশনে Kotha লেখাটা কপি করে দেয়, <kbd>Ctrl</kbd> <kbd>V</kbd> চেপে বসাতে হয়।'), [['Kotha-linux.deb', t('Download for Linux', 'Linux-এর জন্য ডাউনলোড')]]],
    [t('How to use it', 'যেভাবে চালাবেন'), t('Press <kbd>Alt</kbd> <kbd>Shift</kbd> <kbd>K</kbd> to start and stop (<kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>K</kbd> on a Mac), or click the mic. After a minute without words the microphone turns off by itself. Right-click the mic for the language and other choices.', 'চালু বা বন্ধ করতে <kbd>Alt</kbd> <kbd>Shift</kbd> <kbd>K</kbd> চাপুন (Mac-এ <kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>K</kbd>), অথবা মাইকে ক্লিক করুন। এক মিনিট কথা না বললে মাইক্রোফোন নিজেই বন্ধ হয়ে যায়। ভাষা বদলাতে মাইকে ডান ক্লিক করুন।'), []],
  ].map(([h, p, files]) => `<article><h3>${h}</h3><p>${p}</p>${files.length ? `<div class="actions">${files.map(([name, label], i) => `<a class="btn${i ? ' alt' : ''}" href="${LATEST}/${name}">${I('download')}${label}</a>`).join('')}</div>` : ''}</article>`).join('')}</div>
</section>

<section class="wrap space ask" id="questions">
  <h2>${t('Questions', 'প্রশ্ন ও উত্তর')}</h2>
  ${[
    [t('Is it really free?', 'সত্যিই কি ফ্রি?'), t('Yes. There is no paid version, there are no ads, and you do not need an account.', 'হ্যাঁ। কোনো পেইড ভার্সন বা বিজ্ঞাপন নেই, অ্যাকাউন্টও লাগে না।')],
    [t('Where does my voice go?', 'আমার কণ্ঠ কোথায় যায়?'), t(`While you dictate, Chrome sends the audio to Google’s speech service to turn it into text. Kotha has no server and keeps neither your voice nor your words. <a class="link" href="/privacy">Privacy policy</a>`, `কথা বলার সময় Chrome অডিওটা Google-এর স্পিচ সার্ভিসে পাঠায়, সেখানে তা লেখা হয়। Kotha-র কোনো সার্ভার নেই। আপনার কণ্ঠ বা লেখা কিছুই জমা রাখে না। <a class="link" href="/bn/privacy">গোপনীয়তা নীতি</a>`)],
    [t('Why does Chrome say it can read data on all sites?', 'Chrome কেন বলে এটা সব সাইটের ডেটা পড়তে পারে?'), t('The mic has to appear in text boxes on every site. Kotha checks only the text box you are using, and listens only after you click the mic, the icon or the shortcut.', 'সব সাইটের টেক্সট বক্সে মাইক দেখাতে এই অনুমতি লাগে। Kotha শুধু আপনার ব্যবহার করা বক্সটা দেখে। মাইক, আইকন বা শর্টকাট চাপার আগে কিছু শোনে না।')],
    [t('Does it work on a phone or in Firefox?', 'মোবাইলে বা Firefox-এ চলে?'), t('Not on a phone. The extension is for Chrome on a computer. To type in Firefox, use the desktop app. Both need the internet.', 'মোবাইলে চলে না। এক্সটেনশনটা কম্পিউটারের Chrome-এর জন্য। Firefox-এ লিখতে ডেস্কটপ অ্যাপটা নিন। দুটোতেই ইন্টারনেট লাগে।')],
    [t('Why does my computer warn me about the desktop app?', 'ডেস্কটপ অ্যাপ খুলতে কম্পিউটার সতর্ক করে কেন?'), t(`Apple and Microsoft check only apps whose makers pay for a yearly certificate. Kotha is free and does not have one yet. <a class="link" href="${REPO}">Its code is public</a>, so anyone can check it.`, `Apple আর Microsoft যাচাই করে শুধু সেসব অ্যাপ, যাদের নির্মাতা প্রতি বছর টাকা দিয়ে সার্টিফিকেট নেয়। Kotha ফ্রি, এখনো সার্টিফিকেট নেই। <a class="link" href="${REPO}">এর কোড সবার জন্য খোলা</a>, যে কেউ দেখে নিতে পারে।`)],
  ].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
</section>

<section class="deep" id="review"><div class="wrap space">
  <h2>${t('Does Kotha help you?', 'Kotha কাজে লাগছে?')}</h2>
  <p>${t('It is free. If you like it, tell others. If something is wrong, tell us.', 'এটা ফ্রি। ভালো লাগলে অন্যদের জানান। কোনো সমস্যা হলে আমাদের জানান।')}</p>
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

export function privacy(lang) {
  const t = words(lang);
  return shell(lang, '/privacy', {
    title: t('Kotha privacy policy', 'Kotha-র গোপনীয়তা নীতি'),
    description: t('What Kotha does with your voice, your words and the messages you send us.', 'আপনার কণ্ঠ, লেখা আর আমাদের পাঠানো বার্তা নিয়ে Kotha কী করে।'),
    main: `<h1>${t('Privacy policy', 'গোপনীয়তা নীতি')}</h1>
<p>${t('Last updated 28 December 2026. This covers the Kotha extension, the desktop app and this website. Kotha is made by SoftNove.', 'সর্বশেষ হালনাগাদ ২৮ ডিসেম্বর ২০২৬। Kotha এক্সটেনশন, ডেস্কটপ অ্যাপ আর এই ওয়েবসাইট, সবগুলোর জন্য এই নীতি। Kotha বানিয়েছে SoftNove।')}</p>
${[
    [t('In short', 'সংক্ষেপে'), t('Kotha never keeps your voice or your words. Neither the extension nor the app has a server of ours behind it, no analytics and no ads, and we do not sell data.', 'Kotha আপনার কণ্ঠ বা লেখা কখনো জমা রাখে না। এক্সটেনশন বা অ্যাপের পেছনে আমাদের কোনো সার্ভার নেই, কোনো অ্যানালিটিক্স বা বিজ্ঞাপনও নেই। আমরা তথ্য বিক্রি করি না।')],
    [t('Your voice', 'আপনার কণ্ঠ'), t('Kotha uses the microphone only after you start dictation, and stops when you press Stop or Esc, or leave the tab. The desktop app also stops after a minute without words, and it listens through the Chrome or Edge on your computer. Your browser sends the audio to its own speech service to turn it into text: Google for Chrome, Microsoft for Edge. Their privacy policies apply to that audio.', 'আপনি চালু করার পরেই Kotha মাইক্রোফোন ব্যবহার করে। Stop বা Esc চাপলে, কিংবা ট্যাব ছেড়ে গেলে থেমে যায়। ডেস্কটপ অ্যাপ এক মিনিট কথা না শুনলেও থামে, আর শোনে আপনার কম্পিউটারের Chrome বা Edge দিয়ে। অডিওটা লেখায় বদলাতে ব্রাউজার তার নিজের স্পিচ সার্ভিসে পাঠায়: Chrome হলে Google, Edge হলে Microsoft। ওই অডিওর বেলায় তাদের গোপনীয়তা নীতি চলে।')],
    [t('Your words', 'আপনার লেখা'), t('The words go into the text box you chose, or to your clipboard if you press Copy. The desktop app types wherever your cursor is, so look at the cursor before you speak. On Linux, and when typing is not allowed, it uses the clipboard. Kotha does not send your words anywhere.', 'লেখাটা আপনার বেছে নেওয়া টেক্সট বক্সে যায়, আর Copy চাপলে ক্লিপবোর্ডে। ডেস্কটপ অ্যাপ লেখে যেখানে কার্সর আছে সেখানে, তাই বলার আগে কার্সরটা দেখে নিন। Linux-এ, আর লেখার অনুমতি না থাকলে, অ্যাপটা ক্লিপবোর্ড ব্যবহার করে। Kotha আপনার লেখা আর কোথাও পাঠায় না।')],
    [t('The sites you visit', 'আপনি যেসব সাইটে যান'), t('Kotha runs on the pages you visit so it can show the mic and type into the text box you are using. To add a space where needed, it checks the character before the cursor. It does not collect page content or browsing history.', 'মাইক দেখাতে আর আপনার ব্যবহার করা টেক্সট বক্সে লিখতে Kotha সব পাতায় চলে। দরকারে ফাঁকা জায়গা বসাতে কার্সরের আগের অক্ষরটা দেখে। পাতার লেখা বা ব্রাউজিংয়ের ইতিহাস সংগ্রহ করে না।')],
    [t('What stays on your computer', 'আপনার কম্পিউটারে যা থাকে'), t('The languages you chose, and where you put the mic: on which site for the extension, on your screen for the app. Removing the extension deletes what it kept. Until you choose one, Kotha picks the main language of your country from the computer’s time zone, without storing or sending it.', 'আপনার বেছে নেওয়া ভাষা আর মাইকটা কোথায় রেখেছেন: এক্সটেনশনে কোন সাইটে, অ্যাপে স্ক্রিনের কোথায়। এক্সটেনশন সরালে তার রাখা তথ্য মুছে যায়। আপনি ভাষা বাছার আগে Kotha কম্পিউটারের টাইম জোন দেখে দেশের প্রধান ভাষা বেছে নেয়। টাইম জোনটা জমা রাখে না, কোথাও পাঠায়ও না।')],
    [t('This website', 'এই ওয়েবসাইট'), t('If you choose English or the dark look, your browser remembers it. The site guesses your first language from your country and browser. The menu at the top comes from accounts.softnove.com, the login our apps share. Kotha does not need it. Cloudflare runs the site.', 'আপনি ইংরেজি বা গাঢ় রং বেছে নিলে আপনার ব্রাউজার সেটা মনে রাখে। দেশ আর ব্রাউজার দেখে সাইটটা প্রথম ভাষা ঠিক করে। উপরের মেনুটা আসে accounts.softnove.com থেকে, যা আমাদের সব অ্যাপের লগইন। Kotha চালাতে লগইন লাগে না। সাইটটা চলে Cloudflare-এ।')],
    [t('Messages and reviews', 'বার্তা ও রিভিউ'), t('When you write to us or send a review here, we receive your name, email and text. They are kept in SoftNove’s support inbox and sent to our email, so we can read them and answer. We show a review on this site only if you allowed it, and never with your email. Write to us if you want yours deleted.', 'এখান থেকে বার্তা বা রিভিউ পাঠালে আপনার নাম, ইমেইল আর লেখাটা আমরা পাই। পড়তে ও উত্তর দিতে তা SoftNove-এর সাপোর্ট ইনবক্সে থাকে, আর আমাদের ইমেইলেও আসে। আপনি অনুমতি দিলে তবেই রিভিউ এই সাইটে দেখাব, ইমেইল কখনো দেখাব না। মুছে ফেলতে চাইলে আমাদের লিখুন।')],
    [t('Contact', 'যোগাযোগ'), `<a class="link" href="mailto:${EMAIL}">${I('mail')}${EMAIL}</a>`],
  ].map(([h, p]) => `<h2>${h}</h2>\n<p>${p}</p>`).join('\n')}
`,
  });
}

export function review(lang) {
  const t = words(lang);
  const stars = `<fieldset><legend>${t('How is Kotha for you?', 'Kotha আপনার কেমন লাগছে?')}</legend>${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="stars" value="${n}" required aria-label="${t(`${n} out of 5`, `৫-এ ${'১২৩৪৫'[n - 1]}`)}">${I('star')}</label>`).join('')}</fieldset>
    `;
  const show = `<label class="allow"><input type="checkbox" name="show">${t('You may show my name and review on this site.', 'আমার নাম ও রিভিউ এই সাইটে দেখাতে পারেন।')}</label>
    `;
  return shell(lang, '/review', {
    title: t('Review Kotha', 'Kotha নিয়ে রিভিউ লিখুন'),
    description: t('Tell us how Kotha works for you. No account needed.', 'Kotha কেমন চলছে, আমাদের জানান। কোনো অ্যাকাউন্ট লাগে না।'),
    main: `<h1>${t('Write a review', 'রিভিউ লিখুন')}</h1>
<p>${t('Tell us what works and what does not. You do not need an account, and we never show your email.', 'কী ভালো লাগছে আর কী লাগছে না, দুটোই লিখুন। কোনো অ্যাকাউন্ট লাগে না। আপনার ইমেইল কাউকে দেখাব না।')}</p>
${form(t, stars, t('Your review', 'আপনার রিভিউ'), show, t('Send review', 'রিভিউ পাঠান'))}
`,
  });
}

/** Answers "how do I type Bangla by voice", for people who search for it and do not know Kotha yet. */
export function guide(lang) {
  const t = words(lang);
  const home = t('/', '/bn');
  const list = (items) => `<ol>${items.map((x) => `<li>${x}</li>`).join('')}</ol>`;
  return shell(lang, '/bangla-voice-typing', {
    title: t('How to type Bangla by voice on a computer or phone', 'বাংলা ভয়েস টাইপিং: কম্পিউটার ও মোবাইলে মুখে বলে লেখার নিয়ম'),
    description: t(
      'Three free ways to type Bangla by speaking: in Google Docs, in any text box in Chrome, and on an Android phone. With steps and fixes for common problems.',
      'মুখে বলে বাংলা লেখার তিনটি ফ্রি উপায়: Google Docs-এ, Chrome-এর যেকোনো টেক্সট বক্সে আর Android মোবাইলে। ধাপে ধাপে নিয়ম ও সাধারণ সমস্যার সমাধান।'),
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
<p>${t('Always read the text once before you send it. Names and numbers are where mistakes happen most.', 'পাঠানোর আগে লেখাটা একবার পড়ে নিন। নাম আর সংখ্যায় ভুল বেশি হয়।')}</p>
<div class="actions"><a class="btn" href="${home}#install">${t('Get Kotha for free', 'ফ্রিতে Kotha নিন')}</a></div>
`,
  });
}
