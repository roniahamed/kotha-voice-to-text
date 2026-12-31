import { articleSchema, I, shell, words } from './page.js';

const LATEST = 'https://accounts.softnove.com/download';
const table = (headers, rows) => `<div class="tbl-wrap"><table class="cmp"><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([label, ...cells]) => `<tr><th>${label}</th>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const list = (tag, items) => `<${tag}>${items.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;

function relatedLinks(t, base, current) {
  const links = [
    ['/blog/hands-free-voice-typing-byok-ai', t('Kotha v1.8.6: Hands-Free Wake Word & BYOK AI', 'Kotha v1.8.6: হ্যান্ডস-ফ্রি ভয়েস কমান্ড ও BYOK AI')],
    ['/compare/voice-in', t('Kotha vs Voice In', 'Kotha বনাম Voice In')],
    ['/compare/wispr-flow', t('Kotha vs Wispr Flow', 'Kotha বনাম Wispr Flow')],
    ['/windows-voice-typing', t('Voice typing for Windows', 'Windows-এ ভয়েস টাইপিং')],
    ['/mac-voice-typing', t('Voice typing for Mac', 'Mac-এ ভয়েস টাইপিং')],
    ['/bangla-voice-typing', t('How to type Bangla by voice', 'বাংলা ভয়েস টাইপিংয়ের নিয়ম')],
  ].filter(([path]) => path !== current);
  return `<h2>${t('More guides & comparisons', 'আরও গাইড ও তুলনা')}</h2>
${list('ul', links.map(([path, label]) => `<a class="link" href="${base}${path}">${label}</a>`))}`;
}

export function compareVoiceIn(lang) {
  const t = words(lang);
  const base = t('', '/bn');
  const home = t('/', '/bn');
  const title = t('Kotha vs Voice In: Free Voice Typing Comparison (2026)', 'Kotha বনাম Voice In: ফ্রি ভয়েস টাইপিংয়ের তুলনা (২০২৬)');
  const description = t(
    'Compare Kotha and Voice In for Chrome and desktop dictation: pricing, desktop app support, Bangla and 39-language support, account requirements, and privacy.',
    'Chrome ও ডেস্কটপ ভয়েস টাইপিংয়ের জন্য Kotha বনাম Voice In-এর তুলনা: খরচ, ডেস্কটপ অ্যাপ সাপোর্ট, বাংলা ও ৩৯ ভাষা, অ্যাকাউন্ট এবং গোপনীয়তা।',
  );
  return shell(lang, '/compare/voice-in', {
    title,
    description,
    head: articleSchema(lang, '/compare/voice-in', title, description),
    main: `<h1>${t('Kotha vs Voice In', 'Kotha বনাম Voice In')}</h1>
<p>${t(
      '<strong>Short answer:</strong> Both Kotha and Voice In let you dictate into web text boxes, but Kotha is 100% free and open source (MIT), works system-wide outside Chrome on Windows, Mac, and Linux, and handles mixed Bangla + English speech and Banglish without daily limits or an account. Voice In is a polished Chrome Web Store extension with paid Plus features such as custom voice commands.',
      '<strong>সংক্ষেপে:</strong> Kotha এবং Voice In দুটো দিয়েই ব্রাউজারের টেক্সট বক্সে মুখে বলে লেখা যায়। তবে Kotha সম্পূর্ণ ফ্রি ও ওপেন সোর্স (MIT), Chrome-এর বাইরেও Windows, Mac ও Linux-এর যেকোনো অ্যাপে চলে, এবং কোনো অ্যাকাউন্ট বা দৈনিক সীমা ছাড়াই বাংলা, ইংরেজি, মিশ্র বাংলা+ইংরেজি ও বাংলিশে লেখে। অন্যদিকে Voice In সরাসরি Chrome Web Store-এ পাওয়া যায় এবং এর পেইড Plus প্ল্যানে কাস্টম ভয়েস কমান্ড আছে।',
    )}</p>
<h2>${t('Side-by-side comparison', 'পাশাপাশি তুলনা')}</h2>
${table(
      [t('Feature', 'বৈশিষ্ট্য'), 'Kotha', 'Voice In'],
      [
        [t('Pricing', 'খরচ'), t('$0 forever (no paid tier, no ads)', 'সম্পূর্ণ ফ্রি (কোনো পেইড প্ল্যান বা বিজ্ঞাপন নেই)'), t('Freemium (free tier + paid Plus plan)', 'ফ্রিমিয়াম (ফ্রি লিমিট + পেইড Plus প্ল্যান)')],
        [t('Desktop apps (outside Chrome)', 'ডেস্কটপ অ্যাপ (Chrome-এর বাইরে)'), t('Yes — Windows, Mac, Linux (types in Word, Telegram, Notion, code editors)', 'হ্যাঁ — Windows, Mac ও Linux-এ Word, Telegram, Notion, কোড এডিটরেও লেখে'), t('Browser extension only (Chrome & Edge)', 'শুধু ব্রাউজার এক্সটেনশন (Chrome ও Edge)')],
        [t('Open source', 'ওপেন সোর্স'), t('Yes (MIT licence on GitHub)', 'হ্যাঁ (GitHub-এ MIT লাইসেন্স)'), t('Proprietary', 'ক্লোজড সোর্স')],
        [t('Account required', 'অ্যাকাউন্ট লাগে?'), t('No account required', 'কোনো অ্যাকাউন্ট লাগে না'), t('Account needed for Plus / sync', 'Plus ও সিঙ্কের জন্য অ্যাকাউন্ট লাগে')],
        [t('Languages', 'ভাষা'), t('39 languages + Bangla/English mixed + Banglish', '৩৯টি ভাষা + বাংলা-ইংরেজি মিশ্র কথা + বাংলিশ'), t('50+ languages in Chrome', 'Chrome-এ ৫০+ ভাষা')],
        [t('Automatic punctuation', 'স্বয়ংক্রিয় বিরাম চিহ্ন'), t('Built in for all 39 languages', '৩৯টি ভাষাতেই স্বয়ংক্রিয় বিরাম চিহ্ন'), t('Available on supported languages', 'নির্দিষ্ট ভাষায় উপলব্ধ')],
        [t('Chrome installation', 'Chrome ইনস্টলেশন'), t('Unpacked ZIP download (or use Desktop app)', 'ZIP ডাউনলোড করে Load unpacked (অথবা সরাসরি ডেস্কটপ অ্যাপ)'), t('1-click from Chrome Web Store', 'Chrome Web Store থেকে ১-ক্লিকে')],
        [t('Server storage of words', 'সার্ভারে লেখা জমা রাখা'), t('None — Kotha has no server behind it', 'না — Kotha-র নিজস্ব কোনো সার্ভার নেই'), t('Uses browser speech engine; Plus syncs settings', 'ব্রাউজার স্পিচ ইঞ্জিন ব্যবহার করে; Plus-এ সেটিংস সিঙ্ক হয়')],
      ],
    )}
<h2>${t('When to choose Kotha', 'কখন Kotha বেছে নেবেন')}</h2>
${list('ul', [
      t('You want completely free, unlimited dictation with no subscription or upgrade prompts.', 'আপনি কোনো সাবস্ক্রিপশন বা লিমিট ছাড়াই সম্পূর্ণ ফ্রি ভয়েস টাইপিং চান।'),
      t('You write outside the browser too — in Microsoft Word, Telegram, Slack, Notion, or VS Code.', 'আপনি শুধু ব্রাউজার নয়, Word, Telegram, Notion বা কোড এডিটরেও মুখে বলে লিখতে চান।'),
      t('You speak Bangla with natural English words mixed in, or chat in Banglish.', 'আপনি বাংলা বাক্যের মধ্যে স্বাভাবিকভাবে ইংরেজি শব্দ বলেন বা বাংলিশে চ্যাট করেন।'),
      t('You want open-source code you can inspect on GitHub with zero account sign-up.', 'আপনি অ্যাকাউন্ট ছাড়াই ওপেন-সোর্স সফটওয়্যার ব্যবহার করতে চান।'),
    ])}
<h2>${t('When Voice In might fit better', 'কখন Voice In ভালো হতে পারে')}</h2>
${list('ul', [
      t('You are on a locked-down work Chromebook or computer that only allows Chrome Web Store extensions.', 'আপনি এমন অফিস কম্পিউটার বা Chromebook ব্যবহার করেন যেখানে শুধু Chrome Web Store থেকে এক্সটেনশন ইনস্টল করা যায়।'),
      t('You rely on paid custom voice-macro shortcuts across specific enterprise web portals.', 'আপনার নির্দিষ্ট কর্পোরেট ওয়েব পোর্টালে পেইড কাস্টম ভয়েস ম্যাক্রো দরকার।'),
    ])}
<div class="actions"><a class="btn" href="${home}#install">${I('download')}${t('Download Kotha free', 'ফ্রিতে Kotha ডাউনলোড করুন')}</a><a class="btn alt" href="${base}/windows-voice-typing">${t('Windows setup', 'Windows গাইড')}</a></div>
${relatedLinks(t, base, '/compare/voice-in')}
`,
  });
}

export function compareWisprFlow(lang) {
  const t = words(lang);
  const base = t('', '/bn');
  const home = t('/', '/bn');
  const title = t('Kotha vs Wispr Flow: Free Open-Source Dictation Alternative (2026)', 'Kotha বনাম Wispr Flow: ফ্রি ওপেন-সোর্স ভয়েস টাইপিং বিকল্প (২০২৬)');
  const description = t(
    'Looking for a free Wispr Flow alternative? Compare Kotha and Wispr Flow across price, Windows/Mac/Linux support, privacy, Bangla support, and dictation style.',
    'Wispr Flow-এর ফ্রি বিকল্প খুঁজছেন? খরচ, Windows/Mac/Linux সাপোর্ট, গোপনীয়তা ও বাংলা ভয়েস টাইপিংয়ে Kotha এবং Wispr Flow-এর তুলনা দেখুন।',
  );
  return shell(lang, '/compare/wispr-flow', {
    title,
    description,
    head: articleSchema(lang, '/compare/wispr-flow', title, description),
    main: `<h1>${t('Kotha vs Wispr Flow', 'Kotha বনাম Wispr Flow')}</h1>
<p>${t(
      '<strong>Short answer:</strong> Wispr Flow is a paid Electron-based AI dictation tool (~250+ MB RAM) that requires a monthly subscription and account. Kotha v1.8.6 is a 100% free, open-source (MIT), native Rust desktop app (~5.2 MB, ~15–24 MB RAM) for Windows, Mac, Linux, and Chrome. It works out of the box with zero API key, includes Hands-Free Wake Word (“Hey Kotha” / “Kotha off”) and voice commands, and lets you plug in your own free Groq or Gemini key locally for 100+ language AI cleanup — with no subscription, no word cap, and no central server storing your words.',
      '<strong>সংক্ষেপে:</strong> Wispr Flow একটি পেইড Electron-ভিত্তিক AI ডিক্টেশন অ্যাপ (~২৫০+ MB RAM), যার জন্য অ্যাকাউন্ট ও মাসিক সাবস্ক্রিপশন লাগে। অন্যদিকে Kotha v1.8.6 সম্পূর্ণ ফ্রি ও ওপেন সোর্স (MIT), নেটিভ Rust-এ তৈরি (~৫.২ MB, ~১৫–২৪ MB RAM) যা Windows, Mac, Linux ও Chrome-এ চলে। এটি কোনো API Key ছাড়াই ফ্রিতে চলে, আছে হ্যান্ডস-ফ্রি ওয়েক ওয়ার্ড (“কথা অন” / “কথা অফ”) ও ভয়েস কমান্ড, এবং চাইলে নিজের ফ্রি Groq/Gemini Key দিয়ে ১০০+ ভাষা ও AI ক্লিনআপ পাওয়া যায়—কোনো মাসিক ফি বা শব্দ-সীমা ছাড়াই।',
    )}</p>
<h2>${t('Side-by-side comparison', 'পাশাপাশি তুলনা')}</h2>
${table(
      [t('Feature', 'বৈশিষ্ট্য'), 'Kotha (v1.8.6 Rust)', 'Wispr Flow'],
      [
        [t('Pricing', 'খরচ'), t('$0 forever — unlimited words (Free Zero-Key + optional Free BYOK AI)', 'আজীবন ফ্রি — আনলিমিটেড শব্দ (জিরো-কী ফ্রি + অপশনাল ফ্রি BYOK AI)'), t('Free word cap, then paid monthly/annual subscription', 'ফ্রি শব্দ-সীমা শেষ হলে মাসিক বা বার্ষিক সাবস্ক্রিপশন')],
        [t('App size & RAM', 'অ্যাপ সাইজ ও RAM'), t('~5.2 MB native Rust app · ~24 MB RAM', '~৫.২ MB নেটিভ Rust অ্যাপ · ~২৪ MB RAM'), t('~250+ MB Electron app · ~250–400 MB RAM', '~২৫০+ MB Electron অ্যাপ · ~২৫০–৪০০ MB RAM')],
        [t('Platforms', 'প্ল্যাটফর্ম'), t('Windows, Mac (Apple Silicon & Intel), Linux (.deb), Chrome', 'Windows, Mac, Linux (.deb) এবং Chrome'), t('Mac, Windows, iOS (no Linux desktop)', 'Mac, Windows, iOS (Linux ডেস্কটপ নেই)')],
        [t('Account & cloud storage', 'অ্যাকাউন্ট ও ক্লাউড ডেটা'), t('No account, no SoftNove server, keys & history stay 100% local', 'অ্যাকাউন্ট লাগে না, আমাদের সার্ভারে কোনো ডেটা থাকে না'), t('Account required; cloud AI processing', 'অ্যাকাউন্ট বাধ্যতামূলক; ক্লাউড AI প্রসেসিং')],
        [t('Voice commands & AI cleanup', 'ভয়েস কমান্ড ও AI ক্লিনআপ'), t('Hands-free voice commands (“Kotha stop”, “Send now”, “Undo last”) + optional free Groq/Gemini AI cleanup', 'ভয়েস কমান্ড (“কথা স্টপ”, “সেন্ড নাও”, “মুছে ফেলো”) + অপশনাল ফ্রি Groq/Gemini AI ক্লিনআপ'), t('AI rewrites, removes fillers, and reformats tone', 'AI নিজে থেকে বাক্য গুছিয়ে ও রি-রাইট করে')],
        [t('Bangla + English mixed & Banglish', 'মিশ্র বাংলা-ইংরেজি ও বাংলিশ'), t('Built specifically for mixed Bangla+English (4,208 words) & Banglish', 'বাংলা বাক্যে ৪,২০৮ ইংরেজি শব্দ ও বাংলিশের জন্য বিশেষভাবে তৈরি'), t('General multilingual support without Banglish mode', 'সাধারণ মাল্টিল্যাঙ্গুয়েজ সাপোর্ট; আলাদা বাংলিশ মোড নেই')],
      ],
    )}
<h2>${t('When to choose Kotha', 'কখন Kotha আপনার জন্য সেরা')}</h2>
${list('ul', [
      t('You do not want another monthly subscription just to speak into your computer.', 'শুধু মুখে বলে লেখার জন্য আপনি প্রতি মাসে সাবস্ক্রিপশন ফি দিতে চান না।'),
      t('You use Linux (Ubuntu, Debian, Mint) alongside Windows or Mac.', 'আপনি Windows বা Mac-এর পাশাপাশি Linux (Ubuntu, Debian, Mint) ব্যবহার করেন।'),
      t('You want your exact words typed without an AI altering your phrasing or saving drafts in a cloud account.', 'আপনি চান AI যেন আপনার কথার মানে বদলে না দেয় এবং কোনো অ্যাকাউন্টে ডেটা জমা না রাখে।'),
      t('You write in Bangla, Banglish, Hindi, Urdu, Arabic, or switch between two languages constantly.', 'আপনি বাংলা, বাংলিশ, হিন্দি, উর্দু বা আরবিতে লেখেন অথবা দুই ভাষার মধ্যে দ্রুত সুইচ করেন।'),
    ])}
<h2>${t('When Wispr Flow might fit better', 'কখন Wispr Flow ভালো হতে পারে')}</h2>
${list('ul', [
      t('You want heavy AI rewriting that turns rough spoken ramblings into formal polished emails automatically.', 'আপনি চান এলোমেলো কথাকে AI নিজে থেকেই ফরমাল ইমেইলে রূপান্তর করে দিক।'),
      t('You specifically want an iOS mobile keyboard synced with your desktop snippets.', 'আপনার ডেস্কটপের সাথে সিঙ্ক করা iOS মোবাইল কিবোর্ড দরকার।'),
    ])}
<div class="actions"><a class="btn" href="${home}#install">${I('download')}${t('Get Kotha free', 'ফ্রিতে Kotha নিন')}</a><a class="btn alt" href="${base}/contribute">${t('Inspect source on GitHub', 'GitHub-এ কোড দেখুন')}</a></div>
${relatedLinks(t, base, '/compare/wispr-flow')}
`,
  });
}

export function windowsVoiceTyping(lang) {
  const t = words(lang);
  const base = t('', '/bn');
  const title = t('Free Voice Typing for Windows 10 & 11 (Any App, 39 Languages) | Kotha', 'Windows 10 ও 11-এ ফ্রি ভয়েস টাইপিং (যেকোনো অ্যাপে, ৩৯ ভাষা) | Kotha');
  const description = t(
    'Download Kotha free for Windows 10 and 11. Type by voice in Word, Gmail, Telegram, Notion, and every desktop app in 39 languages including Bangla and English.',
    'Windows 10 ও 11-এর জন্য ফ্রি Kotha ডাউনলোড করুন। Word, Gmail, Telegram, Notion সহ যেকোনো অ্যাপে বাংলা, ইংরেজি ও ৩৯টি ভাষায় মুখে বলে লিখুন।',
  );
  return shell(lang, '/windows-voice-typing', {
    title,
    description,
    head: articleSchema(lang, '/windows-voice-typing', title, description),
    main: `<h1>${t('Free voice typing for Windows 10 &amp; 11', 'Windows 10 ও 11-এ ফ্রি ভয়েস টাইপিং')}</h1>
<p>${t(
      'Kotha for Windows is a free, open-source native Rust dictation app (~5 MB, ~24 MB RAM) that types wherever your cursor is — Microsoft Word, Excel, Gmail, WhatsApp Web, Telegram, Slack, Notion, or VS Code. Press <kbd>Alt</kbd> <kbd>Space</kbd>, speak in 45+ free (or 100+ AI) languages, and press <kbd>Esc</kbd> or say “Kotha stop” when done.',
      'Windows-এর জন্য Kotha একটি ফ্রি, ওপেন সোর্স নেটিভ Rust ভয়েস টাইপিং অ্যাপ (~৫ MB, ~২৪ MB RAM), যা আপনার কার্সর যেখানেই থাকুক সেখানেই লেখে — Word, Gmail, WhatsApp, Telegram, Notion কিংবা কোড এডিটর। <kbd>Alt</kbd> <kbd>Space</kbd> চেপে কথা বলুন, শেষ হলে <kbd>Esc</kbd> চাপুন বা “কথা স্টপ” বলুন।',
    )}</p>
<div class="actions"><a class="btn" href="${LATEST}/Kotha-windows.exe">${I('download')}${t('Download for Windows (.exe)', 'Windows-এর জন্য ডাউনলোড (.exe)')}</a><a class="btn alt" href="${base}/help/windows">${t('Windows troubleshooting', 'Windows সমস্যার সমাধান')}</a></div>
<h2>${t('Kotha vs built-in Windows Voice Typing (Win + H)', 'Kotha বনাম Windows-এর নিজস্ব ভয়েস টাইপিং (Win + H)')}</h2>
${table(
      [t('Capability', 'সুবিধা'), 'Kotha for Windows', t('Windows built-in (Win + H)', 'Windows নিজস্ব (Win + H)')],
      [
        [t('Bangla voice typing', 'বাংলা ভয়েস টাইপিং'), t('Full Bangla + mixed Bangla/English + Banglish', 'পূর্ণ বাংলা + মিশ্র বাংলা-ইংরেজি + বাংলিশ'), t('Not supported on most Windows installs', 'বেশিরভাগ Windows-এ বাংলা সাপোর্ট নেই')],
        [t('Works in any desktop app', 'যেকোনো ডেস্কটপ অ্যাপে চলে'), t('Yes — types directly at cursor', 'হ্যাঁ — কার্সরের জায়গায় সরাসরি লেখে'), t('Yes, for supported languages only', 'হ্যাঁ, তবে শুধু নির্দিষ্ট ভাষায়')],
        [t('Automatic punctuation', 'স্বয়ংক্রিয় বিরাম চিহ্ন'), t('39 languages (. ? ! । ؟ 。)', '৩৯টি ভাষায় (. ? ! । ؟ 。)'), t('Limited language coverage', 'সীমিত ভাষায়')],
        [t('Quick two-language toggle', 'দুই ভাষার দ্রুত বদল'), t('Switch languages from the tray icon anytime', 'ট্রে আইকন থেকে মুহূর্তেই ভাষা বদলানো যায়'), t('Requires switching Windows keyboard layout', 'Windows-এর কিবোর্ড লেআউট বদলাতে হয়')],
        [t('Cost & privacy', 'খরচ ও গোপনীয়তা'), t('100% free, MIT open source, no account', 'সম্পূর্ণ ফ্রি, MIT ওপেন সোর্স, অ্যাকাউন্ট নেই'), t('Built into Windows', 'Windows-এর সাথে বিল্ট-ইন')],
      ],
    )}
<h2>${t('How to install Kotha on Windows in 2 minutes', '২ মিনিটে Windows-এ Kotha ইনস্টল করুন')}</h2>
${list('ol', [
      t(`Download <a class="link" href="${LATEST}/Kotha-windows.exe">Kotha-windows.exe</a> and double-click it. (Requires Windows 10 or 11 with Chrome or Microsoft Edge.)`, `<a class="link" href="${LATEST}/Kotha-windows.exe">Kotha-windows.exe</a> ডাউনলোড করে খুলুন। (Windows 10 বা 11 এবং Chrome বা Edge থাকতে হবে।)`),
      t('If Windows SmartScreen shows a blue box, click <b>More info</b>, then <b>Run anyway</b>.', 'Windows-এর নীল সতর্কবার্তা এলে <b>More info</b>, তারপর <b>Run anyway</b> চাপুন।'),
      t('Test your microphone inside the setup window and click <b>Done</b>.', 'সেটআপ উইন্ডোতে কথা বলে মাইক্রোফোন যাচাই করুন এবং <b>Done</b> চাপুন।'),
      t('Click inside any app, press <kbd>Alt</kbd> <kbd>Space</kbd>, and start speaking. Press <kbd>Esc</kbd> or say “Kotha stop” to stop.', 'যেকোনো অ্যাপে ক্লিক করে <kbd>Alt</kbd> <kbd>Space</kbd> চেপে কথা বলুন। থামতে <kbd>Esc</kbd> চাপুন বা “কথা স্টপ” বলুন।'),
    ])}
${relatedLinks(t, base, '/windows-voice-typing')}
`,
  });
}

export function macVoiceTyping(lang) {
  const t = words(lang);
  const base = t('', '/bn');
  const title = t('Free Voice Typing for Mac (Apple Silicon & Intel, 39 Languages) | Kotha', 'Mac-এ ফ্রি ভয়েস টাইপিং (Apple Silicon ও Intel, ৩৯ ভাষা) | Kotha');
  const description = t(
    'Download Kotha free for macOS (M1–M4 & Intel). Dictate in any Mac app — Notes, Mail, Slack, Word, Chrome, VS Code — in 39 languages including Bangla and English.',
    'Mac (M1–M4 ও Intel)-এর জন্য ফ্রি Kotha ডাউনলোড করুন। Notes, Mail, Slack, Word বা VS Code সহ যেকোনো অ্যাপে বাংলা, ইংরেজি ও ৩৯ ভাষায় মুখে বলে লিখুন।',
  );
  return shell(lang, '/mac-voice-typing', {
    title,
    description,
    head: articleSchema(lang, '/mac-voice-typing', title, description),
    main: `<h1>${t('Free voice typing for Mac', 'Mac-এ ফ্রি ভয়েস টাইপিং')}</h1>
<p>${t(
      'Kotha for Mac is a free, open-source native Rust voice typing app (~5.2 MB, ~24 MB RAM) for Apple Silicon (M1–M5) and Intel Macs. Press <kbd>⌥</kbd> <kbd>Space</kbd> in any Mac program — Notes, Pages, Mail, Slack, Notion, Google Docs, or Terminal — and speak naturally in 45+ free (or 100+ AI) languages.',
      'Mac-এর জন্য Kotha একটি ফ্রি ও ওপেন সোর্স নেটিভ Rust ভয়েস টাইপিং অ্যাপ (~৫.২ MB, ~২৪ MB RAM; Apple Silicon M1–M5 ও Intel)। Notes, Mail, Slack, Notion বা Terminal — যেকোনো অ্যাপে <kbd>⌥</kbd> <kbd>Space</kbd> চেপে স্বাভাবিকভাবে কথা বলুন।',
    )}</p>
<div class="actions"><a class="btn" href="${LATEST}/Kotha-mac-arm64.dmg">${I('download')}${t('Apple Silicon (M1 or later)', 'Apple চিপ (M1 বা নতুন)')}</a><a class="btn alt" href="${LATEST}/Kotha-mac-x64.dmg">${I('download')}Intel Mac</a></div>
<h2>${t('Kotha vs macOS built-in Dictation', 'Kotha বনাম macOS-এর নিজস্ব Dictation')}</h2>
${table(
      [t('Capability', 'সুবিধা'), 'Kotha for Mac', t('macOS Dictation', 'macOS Dictation')],
      [
        [t('Bangla & Banglish support', 'বাংলা ও বাংলিশ সাপোর্ট'), t('Bangla + 4,208 mixed English words + Banglish', 'বাংলা + ৪,২০৮ মিশ্র ইংরেজি শব্দ + বাংলিশ'), t('No Bangla dictation support', 'বাংলা ভয়েস টাইপিং সাপোর্ট নেই')],
        [t('Continuous dictation', 'টানা কথা বলা'), t('Keeps listening across pauses until you press Esc or say “Kotha stop”', 'Esc না চাপা বা “কথা স্টপ” না বলা পর্যন্ত টানা শুনতে ও লিখতে থাকে'), t('Often times out after pauses', 'একটু থামলেই প্রায়ই বন্ধ হয়ে যায়')],
        [t('Custom shortcut', 'নিজের শর্টকাট'), t('Default ⌥ Space or customize any shortcut in Settings', 'ডিফল্ট ⌥ Space অথবা Settings থেকে নিজের শর্টকাট'), t('Limited system triggers', 'সীমিত সিস্টেম শর্টকাট')],
        [t('Cost & updates', 'খরচ ও আপডেট'), t('100% free, MIT open source, auto-updates', 'সম্পূর্ণ ফ্রি, MIT ওপেন সোর্স, অটো-আপডেট'), t('Built into macOS', 'macOS-এর সাথে বিল্ট-ইন')],
      ],
    )}
<h2>${t('How to install Kotha on Mac', 'Mac-এ Kotha ইনস্টল করার নিয়ম')}</h2>
${list('ol', [
      t('Download the file for your chip (check <b>Apple menu → About This Mac</b> if unsure). Requires Chrome or Edge installed.', 'আপনার চিপ অনুযায়ী ফাইল ডাউনলোড করুন (না জানলে <b>Apple মেনু → About This Mac</b> দেখুন)। Mac-এ Chrome বা Edge থাকতে হবে।'),
      t('Open the <code>.dmg</code> file and drag <b>Kotha</b> into <b>Applications</b>.', '<code>.dmg</code> ফাইল খুলে <b>Kotha</b>-কে <b>Applications</b> ফোল্ডারে টেনে আনুন।'),
      t('If macOS blocks the first launch, open <b>System Settings → Privacy &amp; Security</b> and click <b>Open Anyway</b>.', 'প্রথমবার Mac আটকালে <b>System Settings → Privacy &amp; Security</b>-তে গিয়ে <b>Open Anyway</b> চাপুন।'),
      t('Grant <b>Microphone</b> and <b>Accessibility</b> permissions in Quick Setup, then press <kbd>⌥</kbd> <kbd>Space</kbd> in any app to speak.', 'Quick Setup থেকে <b>Microphone</b> এবং <b>Accessibility</b> অনুমতি দিন, তারপর যেকোনো অ্যাপে <kbd>⌥</kbd> <kbd>Space</kbd> চেপে কথা বলুন।'),
    ])}
<p>${t('Need help with macOS permissions? See our <a class="link" href="/help/mac">Mac troubleshooting guide</a>.', 'macOS-এর অনুমতি নিয়ে কোনো সমস্যা হলে দেখুন <a class="link" href="/bn/help/mac">Mac সমস্যার সমাধান</a>।')}</p>
${relatedLinks(t, base, '/mac-voice-typing')}
`,
  });
}
