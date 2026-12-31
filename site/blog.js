import { I, shell, words } from './page.js';

const SITE = 'https://kotha.softnove.com';
const ORG_LD = {
  '@type': 'Organization',
  '@id': 'https://softnove.com/#organization',
  name: 'SoftNove',
  url: 'https://softnove.com/',
  logo: { '@type': 'ImageObject', url: 'https://softnove.com/icon-512.png', width: 512, height: 512 },
  sameAs: ['https://www.facebook.com/softnove', 'https://www.youtube.com/@softnove', 'https://www.linkedin.com/company/softnove'],
};

const table = (headers, rows) => `<div class="tbl-wrap"><table class="cmp"><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([label, ...cells]) => `<tr><th>${label}</th>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const list = (tag, items) => `<${tag}>${items.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;

function blogPostingSchema(lang, path, headline, description, datePublished, dateModified) {
  const url = `${SITE}${lang === 'en' ? path : `/${lang}${path}`}`;
  return `<script type="application/ld+json">\n${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline,
    description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    inLanguage: lang,
    datePublished,
    dateModified,
    image: `${SITE}/img/share.jpg`,
    author: ORG_LD,
    publisher: ORG_LD,
  })}\n</script>\n`;
}

const POST_PATH = '/blog/hands-free-voice-typing-byok-ai';

export function blogIndex(lang) {
  const t = words(lang);
  const base = t('', '/bn');
  const title = t('Kotha Blog: Voice Typing Guides, Releases & Comparisons', 'Kotha ব্লগ: ভয়েস টাইপিং গাইড, নতুন রিলিজ ও তুলনা');
  const description = t(
    'Guides, release breakdowns, and comparisons for Kotha, the free open-source Rust voice typing app for Mac, Windows, Linux, and Chrome.',
    'Mac, Windows, Linux ও Chrome-এর ফ্রি ওপেন-সোর্স Rust ভয়েস টাইপিং অ্যাপ Kotha-র নতুন রিলিজ, হ্যান্ডস-ফ্রি ভয়েস কমান্ড গাইড এবং অন্যান্য অ্যাপের সাথে তুলনা।',
  );
  return shell(lang, '/blog', {
    title,
    description,
    main: `<h1>${t('Kotha Blog', 'Kotha ব্লগ')}</h1>
<p>${t(
      'Release notes, voice typing comparisons, and practical setup guides from the SoftNove team.',
      'SoftNove টিমের নতুন রিলিজ বিশ্লেষণ, ভয়েস টাইপিং তুলনা এবং ব্যবহারিক গাইড।',
    )}</p>
<div class="blog-list">
  <article class="blog-card">
    <p class="blog-meta"><time datetime="2026-12-31">${t('December 31, 2026', '৩১ ডিসেম্বর ২০২৬')}</time> · ${t('5 min read', '৫ মিনিট পড়া')} · ${t('Release & Comparison', 'রিলিজ ও তুলনা')}</p>
    <h2><a href="${base}${POST_PATH}">${t(
      'Kotha v1.8.6: Hands-Free Wake Word Dictation and Private BYOK AI in a 5.2 MB Rust App',
      'Kotha v1.8.6: কিবোর্ড না ছুঁয়েই “কথা অন” ও “কথা অফ” বলে বাংলা-ইংরেজি টাইপিং, নিজের API Key-তে ১০০% প্রাইভেট AI',
    )}</a></h2>
    <p>${t(
      'Start and stop typing purely by voice without pressing Alt+Space, plug in your own free Groq or Gemini API key locally for 100+ languages, and see how Kotha compares to Wispr Flow, Voice In, and Google Docs.',
      'Alt+Space ছাড়াই শুধু মুখে বলে লেখা অন-অফ করুন, নিজের ফ্রি Groq বা Gemini API Key দিয়ে ১০০+ ভাষায় প্রাইভেট AI ক্লিনআপ চালান, আর Wispr Flow ও অন্যান্য অ্যাপের সাথে বাস্তব তুলনা দেখুন।',
    )}</p>
    <p><a class="link" href="${base}${POST_PATH}">${t('Read article', 'পুরো ব্লগ পড়ুন')}</a></p>
  </article>
</div>
<h2>${t('Guides & comparisons', 'গাইড ও তুলনা')}</h2>
${list('ul', [
      `<a class="link" href="${base}/compare/wispr-flow">${t('Kotha vs Wispr Flow', 'Kotha বনাম Wispr Flow')}</a>`,
      `<a class="link" href="${base}/compare/voice-in">${t('Kotha vs Voice In', 'Kotha বনাম Voice In')}</a>`,
      `<a class="link" href="${base}/bangla-voice-typing">${t('How to type Bangla by voice', 'বাংলা ভয়েস টাইপিংয়ের নিয়ম')}</a>`,
      `<a class="link" href="${base}/windows-voice-typing">${t('Free voice typing for Windows 10 & 11', 'Windows 10 ও 11-এ ফ্রি ভয়েস টাইপিং')}</a>`,
      `<a class="link" href="${base}/mac-voice-typing">${t('Free voice typing for Mac', 'Mac-এ ফ্রি ভয়েস টাইপিং')}</a>`,
    ])}
`,
  });
}

export function blogHandsFreePost(lang) {
  const t = words(lang);
  const base = t('', '/bn');
  const home = t('/', '/bn');
  const title = t(
    'Kotha v1.8.6: Hands-Free Voice Typing & Free BYOK AI (Free Wispr Flow Alternative)',
    'Kotha v1.8.6: Alt+Space ছাড়াই মুখে বলে বাংলা-ইংরেজি টাইপিং ও ফ্রি BYOK AI (Wispr Flow-এর ফ্রি বিকল্প)',
  );
  const description = t(
    'A 5.2 MB native Rust app that starts and stops dictation by voice ("Hey Kotha" / "Kotha off"), supports your own free Groq or Gemini API key locally, and stays free on Mac, Windows, and Linux.',
    'মাত্র ৫.২ MB নেটিভ Rust অ্যাপে এখন “হে কথা” বা “কথা অন” বললেই টাইপিং শুরু, আর “কথা অফ” বললেই বন্ধ। নিজের ফ্রি Groq/Gemini API Key দিয়ে ১০০% প্রাইভেট AI ভয়েস টাইপিং। দেখুন Wispr Flow ও অন্যান্য অ্যাপের সাথে তুলনা।',
  );

  return shell(lang, POST_PATH, {
    title,
    description,
    head: blogPostingSchema(lang, POST_PATH, title, description, '2026-12-31', '2026-12-31'),
    main: `<p class="blog-meta"><a class="link" href="${base}/blog">${t('Blog', 'ব্লগ')}</a> · <time datetime="2026-12-31">${t('December 31, 2026', '৩১ ডিসেম্বর ২০২৬')}</time> · ${t('5 min read', '৫ মিনিট পড়া')}</p>
<h1>${t(
      'Kotha v1.8.6: Hands-Free Wake Word Dictation and Private BYOK AI in a 5.2 MB Rust App',
      'Kotha v1.8.6: কিবোর্ড না ছুঁয়েই “কথা অন” ও “কথা অফ” বলে বাংলা-ইংরেজি টাইপিং, নিজের API Key-তে ১০০% প্রাইভেট AI',
    )}</h1>
<p>${t(
      'Two things slow down everyday voice typing on a computer: pressing a shortcut every time you start or pause speaking, and dealing with dictation apps that require monthly subscriptions, consume 250 to 400 MB of RAM, and store your spoken drafts on their cloud servers.',
      'কম্পিউটারে বাংলা আর ইংরেজি মিশিয়ে দ্রুত লিখতে গেলে সবচেয়ে বড় ঝামেলা হয় দুটো জায়গায়: প্রতিবার শর্টকাট চেপে মাইক অন-অফ করা, আর বাংলার মাঝে ইংরেজি শব্দ বললে সেগুলো বাংলা বানানে ভেঙে যাওয়া। তার ওপর বাজারে থাকা বেশিরভাগ ভালো AI ডিক্টেশন অ্যাপই মাসিক সাবস্ক্রিপশন চায়, ২৫০ থেকে ৪০০ MB RAM দখল করে, এবং আপনার সব কথা নিজেদের ক্লাউড সার্ভারে জমা রাখে।',
    )}</p>
<p>${t(
      'SoftNove rebuilt its open-source voice typing app <strong>Kotha</strong> from Electron into native <strong>Rust and Tauri v2</strong>. The desktop app is now 5.2 MB (3.5 MB Mac DMG, 2.2 MB Windows installer, 3.3 MB Linux .deb) and uses roughly 15 to 24 MB of RAM in the background. With v1.8.5 and v1.8.6, you can start and stop dictation purely by voice, bring your own free AI key locally, and type across Mac, Windows, Linux, and Chrome.',
      'SoftNove-এর ওপেন-সোর্স ভয়েস রাইটিং অ্যাপ <strong>Kotha</strong> আগের Electron ফ্রেমওয়ার্ক বাদ দিয়ে পুরোপুরি নতুন করে <strong>Rust ও Tauri v2</strong>-এ তৈরি করা হয়েছে। এখন পুরো অ্যাপটির সাইজ মাত্র ৫.২ MB (Mac DMG ৩.৫ MB, Windows ইনস্টলার ২.২ MB, Linux <code>.deb</code> ৩.৩ MB) এবং ব্যাকগ্রাউন্ডে RAM খরচ মাত্র ১৫ থেকে ২৪ MB। নতুন v1.8.5 ও v1.8.6 রিলিজে কিবোর্ড না ছুঁয়েই মুখে বলে লেখা অন-অফ করা, নিজের ফ্রি API Key-তে প্রাইভেট AI চালানো এবং আরও নির্ভুল ভয়েস কমান্ড যুক্ত হয়েছে।',
    )}</p>
<div class="actions"><a class="btn" href="${home}#install">${I('download')}${t('Download Kotha free', 'ফ্রিতে Kotha ডাউনলোড করুন')}</a><a class="btn alt" href="${base}/releases">${t('See full release notes', 'সব রিলিজ নোট দেখুন')}</a></div>

<h2>${t('What is new in Kotha v1.8.2 through v1.8.6', 'নতুন রিলিজে (v1.8.2 থেকে v1.8.6) যা যা যুক্ত হয়েছে')}</h2>
${list('ol', [
      t(
        '<strong>Hands-Free Wake Word Standby (no Alt+Space needed):</strong> Turn on Hands-Free Wake Word in Studio, Settings, or the menu bar. Kotha waits in silent Standby without typing normal conversation. Put your cursor in any app, say "Hey Kotha" or "Kotha on" to start typing in under 300ms, and say "Kotha off" or "Kotha stop" to return to Standby.',
        '<strong>হ্যান্ডস-ফ্রি ওয়েক ওয়ার্ড স্ট্যান্ডবাই (Alt+Space ছাড়াই কন্ট্রোল):</strong> স্টুডিও, সেটিংস বা মেনু বার থেকে Hands-Free Wake Word চালু রাখলে Kotha নীরব স্ট্যান্ডবাইয়ে অপেক্ষা করে। স্বাভাবিক কথা বললে কোথাও কিছু টাইপ হয় না। যেকোনো অ্যাপে কার্সর রেখে শুধু “হে কথা” বা “কথা অন” বললেই ৩০০ মিলিসেকেন্ডের কম সময়ে ডিক্টেশন চালু হয়, এবং “কথা অফ” বা “কথা স্টপ” বললেই লেখা থেমে আবার স্ট্যান্ডবাইয়ে চলে যায়।',
      ),
      t(
        '<strong>Bring Your Own Free API Key (BYOK AI Mode):</strong> Kotha still runs unlimited and free with zero API key. If you want 100+ languages, automatic language detection, filler word removal, and context-aware cleanup, add your own free Groq key (around 8 hours/day of Whisper Turbo on the free tier) or Google Gemini key. Your key, dictionary, and history stay in your local config file and never touch a SoftNove server.',
        '<strong>নিজের ফ্রি API Key ব্যবহারের সুবিধা (BYOK AI মোড):</strong> কোনো API Key ছাড়াই Kotha আগের মতোই আনলিমিটেড ফ্রি চলে। তবে আপনি চাইলে নিজের ফ্রি Groq (দিনে প্রায় ৮ ঘণ্টা পর্যন্ত ফ্রি Whisper Turbo) অথবা Google Gemini API Key যুক্ত করে ১০০+ ভাষা, অটো ল্যাঙ্গুয়েজ ডিটেকশন, filler word রিমুভাল এবং কনটেক্সট-ভিত্তিক AI ক্লিনআপ চালাতে পারবেন। আপনার API Key, ব্যক্তিগত ডিকশনারি ও হিস্ট্রি শুধুমাত্র আপনার নিজের কম্পিউটারের কনফিগ ফাইলেই থাকে। SoftNove-এর কোনো সেন্ট্রাল সার্ভারে কিছুই পাঠানো হয় না।',
      ),
      t(
        '<strong>4,208 English words inside Bangla and phonetic command accuracy (v1.8.6):</strong> Both the desktop app and Chrome extension share 4,208 everyday and technical English words so mixed speech types accurately. In v1.8.6, we also added phonetic tolerances for common Google Speech mishearings so commands like Send now, Enter now, and Kotha stop trigger reliably even when speech recognition slightly bends the wording.',
        '<strong>বাংলার মাঝে ৪,২০৮টি ইংরেজি শব্দ ও Google Speech ভয়েস কমান্ড ফিক্স (v1.8.6):</strong> ডেস্কটপ অ্যাপ ও Chrome এক্সটেনশন দুটোতেই এখন ৪,২০৮টি দৈনন্দিন ও টেকনিক্যাল ইংরেজি শব্দ সিঙ্ক করা আছে। পাশাপাশি v1.8.6-এ Google Speech-এর বাংলা ফোনেটিক ভুল-শোনা (যেমন “সেন্ড নাও”-কে “সেন্ট নাও”, “এন্টার নাও”-কে “ইন্টার নাউ”, বা “কথা স্টপ”-কে “কথা stock” / “কথা স্টক” শোনা) সরাসরি সাপোর্ট করা হয়েছে, যেন ভয়েস কমান্ড মিস না হয়।',
      ),
      t(
        '<strong>11-language app interface and built-in Software Update Checker:</strong> Switch Kotha menus and setup guides across 11 languages (including Arabic RTL). Settings, the sidebar, and the menu bar now include a Refresh / Check for Updates button with 6-hour background checks and 1-click signed installer downloads.',
        '<strong>১১ ভাষায় অ্যাপ ইন্টারফেস ও বিল্ট-ইন আপডেট চেকার:</strong> বাংলা ও ইংরেজিসহ ১১টি আন্তর্জাতিক ভাষায় (আরবি RTL সহ) পুরো অ্যাপের গাইড ও মেনু ব্যবহার করা যায়। সেটিংস, সাইডবার ও মেনু বারে নতুন Refresh / Check for Updates বাটন যুক্ত হয়েছে, যা প্রতি ৬ ঘণ্টা পরপর নতুন ভার্সন চেক করে এবং ১ ক্লিকে সাইন্ড ইনস্টলার নামিয়ে ওপেন করে দেয়।',
      ),
      t(
        '<strong>Native typing on macOS, Windows, and Linux:</strong> Put your cursor in Chrome, WhatsApp, Notion, Word, Slack, or VS Code and speak. On macOS, the floating mic pill is now completely borderless and can be dragged anywhere on screen.',
        '<strong>macOS, Windows ও Linux-এ নেটিভ টাইপিং:</strong> Chrome, WhatsApp, Notion, Word, Slack, বা VS Code, যেকোনো অ্যাপে কার্সর রাখলেই লেখা ওঠে। macOS-এ ফ্লোটিং মাইক বারটি এখন সম্পূর্ণ বর্ডার-মুক্ত এবং স্ক্রিনের যেকোনো জায়গায় ড্র্যাগ করে রাখা যায়।',
      ),
    ])}

<h2>${t('Hands-free voice commands without touching the keyboard', 'কিবোর্ড ছাড়াই যেভাবে ভয়েস কমান্ড কাজ করে')}</h2>
<p>${t(
      'When Kotha wakes from Standby, it automatically strips the wake phrase so it never lands in your message. If you say "Kotha on the meeting starts at five" in one breath, Kotha types only "the meeting starts at five".',
      'Kotha-তে বাংলা ও ইংরেজি দুই ভাষাতেই ভয়েস কমান্ড কাজ করে। স্ট্যান্ডবাই থেকে জেগে ওঠার সময় Kotha নিজে থেকেই ওয়েক-ফ্রেজটি বাদ দিয়ে দেয়। যেমন, আপনি যদি এক নিশ্বাসে বলেন “কথা অন আজকের মিটিং পাঁচটায়”, তাহলে আপনার টেক্সট বক্সে “কথা অন” উঠবে না, শুধু “আজকের মিটিং পাঁচটায়” লেখা উঠবে।',
    )}</p>
${table(
      [t('Action', 'যা করতে চান'), t('Voice commands', 'বাংলা ভয়েস কমান্ড'), t('Notes', 'ইংরেজি ভয়েস কমান্ড')],
      [
        [
          t('Start typing from Standby', 'লেখা শুরু করা (স্ট্যান্ডবাই থেকে)'),
          t('Hey Kotha, Kotha on, Kotha open, Start Kotha', 'হে কথা, কথা অন, কথা ওপেন, কথা চালু, লেখা অন'),
          t('Wakes in under 300ms and strips the wake phrase', 'Hey Kotha, Kotha on, Kotha open, Start Kotha'),
        ],
        [
          t('Stop typing and return to Standby', 'লেখা বন্ধ করে স্ট্যান্ডবাইয়ে ফেরা'),
          t('Kotha off, Kotha stop, Hey Kotha off, Stop dictation', 'কথা অফ, কথা স্টপ, কথা বন্ধ করো, কথা থামো, লেখা অফ'),
          t('Works standalone or at the end of a sentence', 'Kotha off, Kotha stop, Hey Kotha off, Stop dictation'),
        ],
        [
          t('Open the Kotha window', 'Kotha অ্যাপের উইন্ডো খোলা'),
          t('Open Kotha app, Show Kotha', 'কথা অ্যাপ ওপেন, অ্যাপ খোলো'),
          t('Brings Studio and Settings to the front', 'Open Kotha app, Show Kotha'),
        ],
        [
          t('Send message (press Enter)', 'মেসেজ পাঠানো (Enter চাপা)'),
          t('Send now, Enter now, Press enter, Submit now', 'সেন্ড নাও, সেন্ট নাও, ইন্টার নাউ, সেন্ড করো, পাঠিয়ে দাও'),
          t('Great for WhatsApp, Messenger, Slack, and AI chats', 'Send now, Enter now, Press enter, Submit now'),
        ],
        [
          t('Undo last phrase', 'শেষ লেখা মুছে ফেলা (Undo)'),
          t('Undo last, Delete last', 'মুছে ফেলো, আনডু করো, শেষটা মুছো'),
          t('Triggers native Undo in the active app', 'Undo last, Delete last'),
        ],
        [
          t('New line or paragraph', 'নতুন লাইন বা প্যারাগ্রাফ'),
          t('New line, New paragraph', 'নতুন লাইন, নতুন প্যারাগ্রাফ'),
          t('Inserts line breaks while dictating', 'New line, New paragraph'),
        ],
      ],
    )}
<p>${t(
      'You can still press <kbd>Esc</kbd> anytime to stop typing and return to Standby, or use <kbd>Alt</kbd> <kbd>Space</kbd> (<kbd>⌥</kbd> <kbd>Space</kbd> on Mac) whenever you prefer a keyboard shortcut.',
      'পাশাপাশি ডিক্টেশন চলাকালীন যেকোনো মুহূর্তে <kbd>Esc</kbd> চাপলেও লেখা থেমে স্ট্যান্ডবাইয়ে ফিরে যাবে, আর <kbd>Alt</kbd> <kbd>Space</kbd> (Mac-এ <kbd>⌥</kbd> <kbd>Space</kbd>) শর্টকাটও আগের মতোই কাজ করবে।',
    )}</p>

<h2>${t('Zero-Key Free mode vs BYOK AI mode: your data stays local', 'নিজের API Key (BYOK) বনাম জিরো-কী মোড: আপনার ডেটা আপনার কাছেই')}</h2>
<p>${t(
      'Kotha requires no account and no login. You choose how it runs based on your workflow:',
      'অনেক ইউজার চিন্তিত থাকেন যে ভয়েস টাইপিং অ্যাপ তাদের অফিসিয়াল ইমেইল, চ্যাট বা কোডের নোটস কোথায় সংরক্ষণ করছে। Kotha-তে কোনো অ্যাকাউন্ট তৈরি করতে হয় না এবং লগইন করার প্রয়োজন পড়ে না। আপনি নিজের চাহিদামতো দুইভাবে অ্যাপটি চালাতে পারেন:',
    )}</p>
${list('ul', [
      t(
        '<strong>Free Instant (Zero-Key) mode:</strong> Works right after installation with no API key and no credit card. You get fast streaming dictation in 45+ languages, 4,208 mixed English words for Bangla, automatic punctuation, and hands-free voice commands.',
        '<strong>Free Instant (Zero-Key) মোড:</strong> ইনস্টল করার সাথে সাথেই কাজ করে। কোনো API Key বা ক্রেডিট কার্ড লাগে না। ৪৫+ ভাষায় দ্রুত স্ট্রিমিং টাইপিং, ৪,২০৮ ইংরেজি শব্দ সাপোর্ট, অটো দাঁড়ি-কমা এবং হ্যান্ডস-ফ্রি ভয়েস কমান্ড সবই ফ্রিতে পাওয়া যায়।',
      ),
      t(
        '<strong>BYOK Free AI mode (Groq or Gemini):</strong> If you want 100+ languages with automatic language detection, filler word removal (um, uh), and email or coding cleanup, paste your own free Groq or Gemini key inside Engine & Privacy. Requests go straight from your computer to Groq or Google with no SoftNove server in the middle. You can also turn on Zero-Retention Privacy mode to prevent local history from being saved to disk.',
        '<strong>BYOK Free AI মোড (Groq বা Gemini):</strong> আপনি যদি ১০০+ ভাষায় অটো ল্যাঙ্গুয়েজ ডিটেকশন, um/uh ধরনের filler word বাদ দেওয়া, ইমেইল বা কোডিং স্টাইলে লেখা গুছিয়ে নেওয়া চান, তাহলে Engine & Privacy ট্যাবে গিয়ে নিজের ফ্রি Groq বা Gemini API Key বসিয়ে নিতে পারেন। আপনার কী সরাসরি আপনার ডিভাইস থেকে Groq বা Google-এর API-তে কল করে, মাঝখানে SoftNove-এর কোনো সার্ভার থাকে না। চাইলে Zero-Retention Privacy মোড অন করে লোকাল ডিস্কেও হিস্ট্রি সেভ হওয়া বন্ধ রাখতে পারবেন।',
      ),
    ])}

<h2>${t('How Kotha compares to Wispr Flow, Voice In, and Google Docs', 'অন্যান্য জনপ্রিয় ভয়েস টাইপিং অ্যাপের সাথে তুলনা')}</h2>
<p>${t(
      'Here is a direct comparison based on verified platform support, pricing, and architecture:',
      'বাজারে থাকা জনপ্রিয় টুলগুলোর সাথে বাস্তব তথ্য ও ফিচারের ভিত্তিতে Kotha v1.8.6-এর তুলনা নিচে দেওয়া হলো:',
    )}</p>
${table(
      [t('Feature', 'বৈশিষ্ট্য'), 'Kotha v1.8.6 (SoftNove)', 'Wispr Flow', 'Voice In', 'Google Docs Voice Typing'],
      [
        [
          t('Price & limits', 'মূল্য ও সীমা'),
          t('$0 forever (MIT open source), unlimited words', 'আজীবন ফ্রি (MIT ওপেন সোর্স), আনলিমিটেড শব্দ'),
          t('Free word cap, then monthly subscription', 'ফ্রি শব্দ-সীমা শেষ হলে মাসিক সাবস্ক্রিপশন'),
          t('Freemium (paid Plus for commands & extra features)', 'ফ্রিমিয়াম (ভয়েস কমান্ড ও বাড়তি ফিচারে পেইড Plus)'),
          t('Free, inside Google Docs only', 'ফ্রি, তবে শুধু Google Docs-এ'),
        ],
        [
          t('App size & RAM', 'অ্যাপ সাইজ ও RAM'),
          t('~5.2 MB native Rust, ~15 to 24 MB RAM', '~৫.২ MB নেটিভ Rust, ~১৫ থেকে ২৪ MB RAM'),
          t('~250+ MB Electron, ~250 to 400 MB RAM', '~২৫০+ MB Electron, ~২৫০ থেকে ৪০০ MB RAM'),
          t('Chrome extension only (no desktop app)', 'Chrome এক্সটেনশন (ডেস্কটপ অ্যাপ নেই)'),
          t('Browser tab dependent', 'ব্রাউজার ট্যাব নির্ভর'),
        ],
        [
          t('Platforms', 'প্ল্যাটফর্ম সাপোর্ট'),
          t('macOS, Windows, Linux (.deb), and Chrome', 'macOS, Windows, Linux (.deb) এবং Chrome'),
          t('macOS, Windows, iOS (no Linux)', 'macOS, Windows, iOS (Linux নেই)'),
          t('Chrome and Edge browsers only', 'শুধু Chrome ও Edge ব্রাউজার'),
          t('Google Docs in Chrome only', 'শুধু Chrome-এ Google Docs'),
        ],
        [
          t('Hands-free wake word', 'হ্যান্ডস-ফ্রি ওয়েক ওয়ার্ড'),
          t('Built-in ("Hey Kotha" / "Kotha on" and "Kotha off")', 'আছে (“হে কথা” / “কথা অন” ও “কথা অফ”)'),
          t('Shortcut and hold-to-talk based', 'শর্টকাট / হোল্ড-টু-টক নির্ভর'),
          t('Selected commands in paid Plus', 'পেইড Plus-এ নির্দিষ্ট কমান্ড'),
          t('Manual mic click required', 'ম্যানুয়ালি মাইক ক্লিক করতে হয়'),
        ],
        [
          t('Mixed Bangla + English & Banglish', 'বাংলা + ইংরেজি মিশ্র ও বাংলিশ'),
          t('4,208 English words + Banglish mode built in', '৪,২০৮ ইংরেজি শব্দ + বাংলিশ মোড বিল্ট-ইন'),
          t('General multilingual, no Banglish mode', 'সাধারণ মাল্টিল্যাঙ্গুয়েজ, আলাদা বাংলিশ মোড নেই'),
          t('Limited mixed-word spelling', 'সীমিত, মিশ্র ইংরেজি বানান ভাঙতে পারে'),
          t('Types English words in Bangla script', 'বাংলায় ইংরেজি শব্দ বাংলা অক্ষরে ওঠে'),
        ],
        [
          t('Account & privacy', 'অ্যাকাউন্ট ও প্রাইভেসি'),
          t('No account, no central server, local BYOK key', 'অ্যাকাউন্ট নেই, নিজস্ব সার্ভার নেই, BYOK লোকাল কী'),
          t('Account required, cloud processing', 'অ্যাকাউন্ট বাধ্যতামূলক, ক্লাউড প্রসেসিং'),
          t('Account needed for sync and Plus', 'সিঙ্ক ও Plus-এর জন্য অ্যাকাউন্ট লাগে'),
          t('Google account required', 'Google অ্যাকাউন্ট প্রয়োজন'),
        ],
      ],
    )}

<h3>${t('When Kotha is the right choice', 'কখন Kotha আপনার জন্য সবচেয়ে ভালো পছন্দ')}</h3>
<p>${t(
      'Choose Kotha if you want unlimited voice typing across Windows, Mac, or Linux without a monthly subscription or heavy Electron memory usage. It is especially helpful if you mix English technical terms into Bangla, write in Banglish, or want AI cleanup using your own free Groq or Gemini key without handing your drafts to a third-party account.',
      'আপনি যদি প্রতি মাসে সাবস্ক্রিপশন না দিয়ে Windows, Mac বা Linux-এর যেকোনো অ্যাপে হালকা রিসোর্স খরচে লিখতে চান, তাহলে Kotha সরাসরি সেই কাজটি করে। বিশেষ করে যারা বাংলায় কথা বলার সময় স্বাভাবিকভাবে ইংরেজি শব্দ ব্যবহার করেন, অথবা বাংলিশে দ্রুত চ্যাট করেন, তাদের জন্য ৪,২০৮ শব্দের বিল্ট-ইন ম্যাপিং সময় বাঁচায়। আর যারা প্রাইভেসির কারণে ক্লাউড অ্যাকাউন্ট এড়িয়ে চলেন কিন্তু ভালো AI ক্লিনআপ চান, তাদের জন্য নিজস্ব ফ্রি Groq বা Gemini API Key ব্যবহারের সুবিধাটি সবচেয়ে নিরাপদ সমাধান।',
    )}</p>
<p>${t(
      'On the other hand, if you use a locked-down office laptop or Chromebook that allows only Chrome Web Store extensions, Voice In may be simpler. If you need an iOS mobile keyboard synced with desktop today, Wispr Flow covers that now (Kotha mobile is next on our roadmap).',
      'অন্যদিকে আপনার যদি এমন অফিস ল্যাপটপ বা Chromebook থাকে যেখানে ডেস্কটপ অ্যাপ ইনস্টল করা নিষেধ এবং শুধু Chrome Web Store থেকে এক্সটেনশন নেওয়া যায়, সেক্ষেত্রে Voice In সহজ হতে পারে। অথবা আপনার যদি ডেস্কটপের সাথে সিঙ্ক করা iOS মোবাইল কিবোর্ড এখনই প্রয়োজন হয়, তবে Wispr Flow দেখতে পারেন (Kotha-র মোবাইল অ্যাপের কাজ পরবর্তী ধাপে শুরু হচ্ছে)।',
    )}</p>

<h2>${t('Get started in 1 minute', 'যেভাবে শুরু করবেন (১ মিনিটে সেটআপ)')}</h2>
${list('ol', [
      t(
        `Download the installer for your system from <a class="link" href="${home}#install">kotha.softnove.com</a>: Mac (Apple Silicon or Intel), Windows, Linux (.deb), or the Chrome extension (kotha.zip).`,
        `<a class="link" href="${home}#install">kotha.softnove.com</a> থেকে আপনার ডিভাইসের ফাইল নামান: Mac (Apple Silicon বা Intel), Windows, Linux (<code>.deb</code>), অথবা Chrome এক্সটেনশন (<code>kotha.zip</code>)।`,
      ),
      t(
        'Open Kotha and complete the Quick Setup checklist for auto-paste permission (Accessibility on macOS) and microphone access.',
        'অ্যাপটি খুলে Quick Setup চেকলিস্টে অটো-টাইপ পারমিশন (macOS-এ Accessibility) ও মাইক্রোফোন অনুমতি দিয়ে দিন।',
      ),
      t(
        'To dictate without touching the keyboard, turn on <strong>Hands-Free Wake Word</strong> on the Studio screen. Place your cursor in any app, say "Kotha on", and say "Kotha off" when done.',
        'কিবোর্ড ছাড়াই ব্যবহার করতে চাইলে Studio পেজের <strong>Hands-Free Wake Word</strong> টগলটি অন করুন। এরপর যেকোনো অ্যাপে কার্সর রেখে বলুন “কথা অন”, কথা বলা শেষে বলুন “কথা অফ”।',
      ),
      t(
        'For 100+ languages and AI cleanup, open <strong>Engine & Privacy</strong>, add your own free Groq or Gemini API key, and click Save.',
        '১০০+ ভাষা ও AI ক্লিনআপ চাইলে <strong>Engine & Privacy</strong> ট্যাবে গিয়ে নিজের ফ্রি Groq বা Gemini API Key যুক্ত করে Save চাপুন।',
      ),
    ])}
<div class="actions"><a class="btn" href="${home}#install">${I('download')}${t('Download Kotha v1.8.6', 'Kotha v1.8.6 ডাউনলোড করুন')}</a><a class="btn alt" href="https://github.com/roniahamed/kotha-voice-to-text">${t('Inspect source on GitHub', 'GitHub-এ সোর্স কোড দেখুন')}</a></div>

<section class="ask">
<h2>${t('Frequently asked questions', 'সচরাচর জিজ্ঞাসিত প্রশ্ন')}</h2>
<details><summary><span>${t('Does Kotha require an API key or subscription?', 'Kotha ব্যবহার করতে কি কোনো API Key বা টাকা লাগে?')}</span></summary><p>${t('No. Kotha works unlimited and free right after installation in Zero-Key Free Instant mode. Adding your own free Groq or Gemini API key is optional for 100+ language AI cleanup.', 'না। Kotha ইনস্টল করার সাথে সাথেই Zero-Key Free Instant মোডে আনলিমিটেড ফ্রি চলে। আপনি শুধু অতিরিক্ত ১০০+ ভাষা ও AI রি-রাইট চাইলে নিজের ফ্রি Groq বা Gemini API Key বসাতে পারবেন।')}</p></details>
<details><summary><span>${t('Will Hands-Free Wake Word type my normal conversations?', 'Hands-Free Wake Word চালু রাখলে কি আমার সাধারণ কথাও টাইপ হয়ে যাবে?')}</span></summary><p>${t('No. While in Standby mode, Kotha never types into any app. Dictation begins only when you say a wake phrase such as "Hey Kotha" or "Kotha on", and stops when you say "Kotha off" or "Kotha stop".', 'না। স্ট্যান্ডবাই মোডে Kotha কোনো অ্যাপে কিছু টাইপ করে না। শুধুমাত্র আপনি “হে কথা”, “কথা অন”, বা “Hey Kotha” বললে তবেই টাইপিং চালু হয়, এবং “কথা অফ” বা “Kotha stop” বললে আবার স্ট্যান্ডবাইয়ে চলে যায়।')}</p></details>
<details><summary><span>${t('Does Kotha store my voice or text on SoftNove servers?', 'Kotha কি আমার ভয়েস বা লেখা SoftNove-এর সার্ভারে জমা রাখে?')}</span></summary><p>${t('No. Kotha has no central database or account system. Your settings, custom dictionary, optional API key, and local history remain on your computer.', 'না। Kotha-র নিজস্ব কোনো সেন্ট্রাল ডেটাবেজ বা অ্যাকাউন্ট সিস্টেম নেই। আপনার সেটিংস, কাস্টম ডিকশনারি, API Key ও লোকাল হিস্ট্রি কেবল আপনার কম্পিউটারেই থাকে।')}</p></details>
<details><summary><span>${t('Do older Kotha installs (v1.5 to v1.8.1) update cleanly?', 'আগে থেকে পুরোনো Kotha (v1.5 থেকে v1.8.1) ইনস্টল করা থাকলে কি অটো-আপডেট হবে?')}</span></summary><p>${t('Yes. Starting with v1.8.3, macOS builds are signed with the official SoftNove Kotha certificate, and update bridges are included for Windows and Linux. You can also click Refresh inside Settings to check for updates anytime.', 'হ্যাঁ। v1.8.3 থেকে পরবর্তী সব macOS বিল্ড অফিসিয়াল SoftNove Kotha সার্টিফিকেট দিয়ে সাইন্ড, এবং Windows ও Linux-এর জন্যও আপডেট ব্রিজ যুক্ত আছে। নতুন ভার্সনে সরাসরি অ্যাপের ভেতর থেকেই Refresh বাটনে ক্লিক করে আপডেট চেক করা যায়।')}</p></details>
</section>
`,
  });
}
