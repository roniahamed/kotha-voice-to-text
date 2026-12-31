// Every version, newest first: for kotha.softnove.com/releases and for the notes on GitHub (store/notes.mjs).
// Each text is [English, Bangla].
export const RELEASES = [
  {
    version: '1.8.7', date: '2026-12-31', title: ['Gemini 3.5 Flash Lite support, rate-limit-free updater & 1-click error reporting', 'Gemini 3.5 Flash Lite সাপোর্ট, 403-মুক্ত আপডেট চেকার ও ১-ক্লিক এরর রিপোর্টিং'],
    items: [
      [['Fixed Gemini API 404 with Gemini 3.5 Flash Lite & auto-fallback', 'Gemini API 404 ফিক্স (Gemini 3.5 Flash Lite ও অটো-ফলব্যাক)'], ['Upgraded the Gemini audio pipeline from the deprecated gemini-2.5-flash model to Gemini 3.5 Flash Lite with automatic fallback across gemini-flash-lite-latest and gemini-3.5-flash, using secure x-goog-api-key headers.', 'পুরোনো gemini-2.5-flash বাদ দিয়ে এখন Gemini 3.5 Flash Lite ও অটো-ফলব্যাক (gemini-flash-lite-latest, gemini-3.5-flash) যুক্ত হয়েছে, সাথে নিরাপদ x-goog-api-key হেডার।']],
      [['Rate-limit-free Software Update Checker (no more GitHub 403)', '৪০৩-মুক্ত সফটওয়্যার আপডেট চেকার'], ['Updates now check kotha.softnove.com/latest.json first, falling back to GitHub web release redirects so shared ISP IPs never hit GitHub’s 60 req/hr API 403 limit.', 'আপডেট চেকার এখন প্রথমে kotha.softnove.com/latest.json এবং পরে GitHub ওয়েব রিডাইরেক্ট ব্যবহার করে, ফলে শেয়ার্ড IP-তে আর কখনোই HTTP 403 Forbidden আসবে না।']],
      [['Last Error tracker & 1-click server error reporting', 'লাস্ট এরর লগ ও ১-ক্লিক সার্ভার এরর রিপোর্টিং'], ['Every error toast now includes a 1-click Report Error button, and Settings includes a Recent Errors log that sends only sanitized diagnostic details (version, OS, error text — never your API keys or words) straight to SoftNove.', 'যেকোনো এরর এলেই নোটিফিকেশন ও সেটিংসের নতুন Error Log কার্ড থেকে ১ ক্লিকেই সেটি SoftNove সার্ভারে রিপোর্ট করা যাবে (কোনো API Key বা লেখা কখনোই পাঠানো হয় না)।']],
    ],
  },
  {
    version: '1.8.6', date: '2026-12-31', title: ['Smarter Google Speech voice command matching & punctuation-boundary triggers', 'Google Speech-এ আরও নির্ভুল ভয়েস কমান্ড ও ফোনেটিক ফিক্স'],
    items: [
      [['Phonetic tolerance for Google Speech voice commands', 'Google Speech-এর বাংলা উচ্চারণ-ভিত্তিক ভয়েস কমান্ড ফিক্স'], ['Added real-world phonetic aliases for Send/Enter and Stop commands (including common speech-recognition variants like “Enter now”, “Sent now”, and mixed Bangla-English triggers) so hands-free commands trigger reliably even when Google Speech slightly bends the wording.', 'Google Speech বাংলায় অনেক সময় “সেন্ড নাও”-কে “সেন্ট নাও”, “এন্টার নাও”-কে “ইন্টার নাউ”, বা “কথা স্টপ”-কে “কথা stock” / “কথা স্টক” শোনে—এখন এসব ফোনেটিক ভ্যারিয়েন্ট সরাসরি সাপোর্ট করা হয়েছে, ফলে ভয়েস কমান্ড আর মিস হবে না।']],
      [['Punctuation-boundary command detection', 'বিরাম চিহ্নের পরের কমান্ড নির্ভুলভাবে ধরা'], ['Voice commands at the end of a dictated sentence now trigger cleanly even when preceded directly by a full stop or comma without a space.', 'বাক্যের শেষে দাঁড়ি বা কমার পরপরই ভয়েস কমান্ড বললেও এখন নির্ভুলভাবে কাজ করে এবং মূল লেখা অক্ষত রেখে কমান্ডটুকু বাদ দেয়।']],
    ],
  },
  {
    version: '1.8.5', date: '2026-12-31', title: ['Hands-Free Wake Word: start and stop typing purely by voice', 'হ্যান্ডস-ফ্রি ওয়েক ওয়ার্ড: Alt+Space ছাড়াই মুখে বলে লেখা অন/অফ'],
    items: [
      [['Start & stop dictation without pressing Alt+Space', 'Alt+Space ছাড়াই মুখে বলে ডিক্টেশন অন ও অফ করুন'], ['Turn on “Hands-Free Wake Word” in Studio, Settings, or the menu bar. Kotha stays in silent Standby without typing anything—say “Hey Kotha” or “Kotha on” (or the Bangla equivalent) to start typing immediately, and “Kotha off” or “Kotha stop” to stop and return to Standby.', 'স্টুডিও, সেটিংস বা মেনু বার থেকে “হ্যান্ডস-ফ্রি ওয়েক ওয়ার্ড” চালু করুন। কথা নীরব স্ট্যান্ডবাইয়ে থাকবে—মুখে “হে কথা” / “কথা অন” / “কথা ওপেন” বললেই সাথে সাথে লেখা চালু হবে, আর “কথা অফ” / “কথা স্টপ” বললেই লেখা বন্ধ হয়ে আবার স্ট্যান্ডবাইয়ে চলে যাবে।']],
      [['Zero-latency Standby & smart wake-phrase stripping', 'জিরো-লেটেন্সি স্ট্যান্ডবাই ও স্মার্ট ওয়েক-ফ্রেজ ফিল্টার'], ['Wakes up in under 300ms and automatically strips the wake phrase (“Hey Kotha” / “Kotha on”) so it never gets typed into your chat or document, while keeping any words spoken right after it.', '৩০০ মিলিসেকেন্ডেরও কম সময়ে চালু হয় এবং “হে কথা” / “কথা অন” শব্দগুলো অটো বাদ দিয়ে ঠিক তার পরের আসল লেখাটাই আপনার কার্সরে লিখে দেয়।']],
    ],
  },
  {
    version: '1.8.4', date: '2026-12-31', title: ['Dedicated Update Checker, 1-click installer download & menu bar updates', 'ডেডিকেটেড আপডেট চেকার, ১-ক্লিক ইনস্টলার ডাউনলোড ও মেনু বার আপডেট'],
    items: [
      [['Dedicated Software Update Checker in Settings, Sidebar & Tray', 'সেটিংস, সাইডবার ও মেনু বারে ডেডিকেটেড আপডেট চেকার'], ['Refresh anytime from the new App Version & Software Updates card in Settings, the spinning refresh icon beside the version in the sidebar, or “Check for Updates…” in the menu bar / tray. Kotha also checks automatically every 6 hours.', 'সেটিংসের নতুন “অ্যাপ ভার্সন ও সফটওয়্যার আপডেট” কার্ড, সাইডবারের রিফ্রেশ আইকন বা মেনু বারের “Check for Updates…” থেকে যেকোনো সময় রিফ্রেশ করে আপডেট চেক করা যাবে। পাশাপাশি প্রতি ৬ ঘণ্টা পরপর অটো চেক হয়।']],
      [['1-click Download & Install for Mac, Windows & Linux', 'Mac, Windows ও Linux-এ ১-ক্লিক ডাউনলোড ও ইনস্টল'], ['When a newer version is available, Kotha alerts you right in Studio and Settings—click Download & Install to automatically save the signed installer to your Downloads folder and open it immediately.', 'নতুন ভার্সন এলে স্টুডিও ও সেটিংসে নোটিফিকেশন দেখাবে—“ডাউনলোড ও ইনস্টল” চাপলেই আপনার OS-এর সাইন্ড ইনস্টলার Downloads-এ সেভ হয়ে সাথে সাথে খুলে যাবে।']],
    ],
  },
  {
    version: '1.8.3', date: '2026-12-31', title: ['Seamless macOS auto-update signing, clean floating bar & update checker', 'মসৃণ macOS অটো-আপডেট সাইনিং, ক্লিন ফ্লোটিং বার ও আপডেট চেকার'],
    items: [
      [['Signed macOS builds for seamless v1.5–v1.8.1 auto-updates', 'v1.5–v1.8.1 থেকে মসৃণ অটো-আপডেটের জন্য সাইন্ড macOS বিল্ড'], ['macOS releases are now properly signed with the official SoftNove Kotha certificate so older Electron installs auto-update cleanly into the 5 MB Rust app without losing Accessibility permission or triggering macOS app-modification blocks.', 'macOS বিল্ড এখন অফিসিয়াল SoftNove Kotha সার্টিফিকেট দিয়ে সঠিকভাবে সাইন্ড, ফলে আগের Electron ভার্সন থেকে ৫ MB Rust ভার্সনে কোনো বাধা ছাড়াই অটো-আপডেট হবে এবং Accessibility অনুমতিও টিকে থাকবে।']],
      [['Borderless floating mic pill on macOS 26/27', 'macOS 26/27-এ সম্পূর্ণ বর্ডার-মুক্ত ফ্লোটিং মাইক বার'], ['Removed the faint grey window outline around the floating mic pill by forcing a pure borderless NSWindow style mask and disabling shadow/frame chrome.', 'ফ্লোটিং মাইক বারের চারপাশে থাকা হালকা ধূসর বর্ডার সম্পূর্ণ সরিয়ে দেওয়া হয়েছে, এখন একদম পরিষ্কার ও শ্যাডো-মুক্ত।']],
      [['Built-in update checker & main-thread crash protection', 'বিল্ট-ইন আপডেট চেকার ও ক্র্যাশ সুরক্ষা'], ['Click the version number in the sidebar to check for new Kotha releases anytime, with automatic background update notifications and full main-thread safety for all macOS window actions.', 'সাইডবারের ভার্সন নম্বরে ক্লিক করে যেকোনো সময় নতুন আপডেট চেক করা যাবে, সাথে ব্যাকগ্রাউন্ড আপডেট নোটিফিকেশন এবং সব macOS উইন্ডো অ্যাকশনে সম্পূর্ণ ক্র্যাশ সুরক্ষা।']],
    ],
  },
  {
    version: '1.8.2', date: '2026-12-31', title: ['Rebuilt in Rust (5 MB), Voice Commands & Optional Free AI', 'Rust-এ নতুন বিল্ড (৫ MB), ভয়েস কমান্ড ও ফ্রি AI মোড'],
    items: [
      [['Native Rust + Tauri engine (~5 MB, ~24 MB RAM)', 'নেটিভ Rust + Tauri ইঞ্জিন (~৫ MB, ~২৪ MB RAM)'], ['The desktop app is rebuilt from scratch in Rust. It is ~50× smaller on disk and uses ~8× less RAM than Electron, with zero background bloat and a draggable shadowless floating mic bar.', 'ডেস্কটপ অ্যাপটি সম্পূর্ণ নতুন করে Rust-এ তৈরি করা হয়েছে। আগের Electron ভার্সনের চেয়ে সাইজ প্রায় ৫০ গুণ কম এবং RAM খরচ প্রায় ৮ গুণ কম—সাথে ড্র্যাগ করা যায় এমন শ্যাডো-মুক্ত ভাসমান মাইক বার।']],
      [['Interactive Voice Commands (hands-free)', 'ভয়েস কমান্ড (হাত ছাড়াই কন্ট্রোল)'], ['Say “Kotha stop” to stop dictating, “Kotha open” to open the Kotha window, “Send now” to press Enter in any chat app, or “Undo last” to undo your last phrase — in English or Bangla.', 'মুখে “কথা স্টপ” বা “Kotha stop” বললে ডিক্টেশন বন্ধ হবে, “কথা ওপেন” বললে অ্যাপ খুলবে, “সেন্ড নাও” বললে Enter চাপবে এবং “মুছে ফেলো” বললে আনডু হবে।']],
      [['Free Zero-Key + Optional $0 AI Mode (100+ languages)', 'জিরো-কী ফ্রি + অপশনাল ফ্রি AI মোড (১০০+ ভাষা)'], ['Still works 100% free with zero API key out of the box. Or add your own free Groq or Gemini API key in Engine & Privacy (stored strictly on your device) for 100+ languages, filler-word removal, and AI cleanup.', 'আগের মতোই কোনো API Key ছাড়াই ফ্রিতে চলে। চাইলে Engine & Privacy-তে নিজের ফ্রি Groq বা Gemini API Key দিয়ে ১০০+ ভাষা ও AI ক্লিনআপ চালু করতে পারবেন—কী শুধুমাত্র আপনার ডিভাইসেই থাকবে।']],
      [['4,208 English words & zero duplicate phrases (Desktop + Chrome)', '৪,২০৮ ইংরেজি শব্দ ও ডুপ্লিকেট-মুক্ত লেখা (ডেস্কটপ + Chrome)'], ['Both the desktop app and the Chrome extension now recognize 4,208 English words inside Bangla (up from 3,982), with stronger auto-punctuation, faster streaming commits, and overlap deduplication.', 'ডেস্কটপ অ্যাপ ও Chrome এক্সটেনশন দুটোতেই এখন বাংলার মাঝে ৪,২০৮টি ইংরেজি শব্দ চিনতে পারে (আগে ছিল ৩,৯৮২), সাথে আরও নির্ভুল অটো-দাঁড়ি ও ডুপ্লিকেট-মুক্ত লেখা।']],
      [['11-language app interface & faster shortcuts', '১১ ভাষায় অ্যাপ ইন্টারফেস ও সহজ শর্টকাট'], ['Switch Kotha’s interface between 11 global languages (including Arabic RTL), test your mic in 1 click, get unsaved-changes protection in Settings, and start/stop with Alt+Space (⌥ Space on Mac) or Esc.', 'অ্যাপের গাইড ও মেনু এখন ১১টি আন্তর্জাতিক ভাষায় ব্যবহার করা যায়, আছে ১-ক্লিক মাইক টেস্ট, সেটিংসে আনসেভড-চেঞ্জ প্রোটেকশন, এবং Alt+Space (Mac-এ ⌥ Space) ও Esc শর্টকাট।']],
    ],
  },
  {
    version: '1.8.1', date: '2026-12-30', title: ['No more silent freezes', 'চুপচাপ আর আটকে থাকে না'],
    items: [
      [['It notices when no words come', 'লেখা না এলে নিজেই টের পায়'], ['Chrome sometimes hears you but sends no words and no error, and the bar just froze. Kotha now starts listening again after 8 seconds. Words the bar was already showing are kept.', 'Chrome মাঝে মাঝে কথা শোনে, কিন্তু লেখাও পাঠায় না, এররও দেয় না। তখন বারটা স্থির হয়ে থাকত। এখন ৮ সেকেন্ড লেখা না এলে Kotha নিজেই আবার শোনা শুরু করে। বারে যেটুকু উঠেছিল, সেটা থেকে যায়।']],
      [['It tells you what is wrong', 'সমস্যাটা কী, জানিয়ে দেয়'], ['If it keeps happening, the bar says that Kotha hears you but no words are coming back, so you can check your internet connection.', 'বারবার এমন হলে বারে লেখা আসে যে Kotha শুনছে কিন্তু লেখা আসছে না। তখন ইন্টারনেটটা একবার দেখে নিন।']],
      [['Stop always stops', 'থামালে থামবেই'], ['Dictation now ends within about 3 seconds even when Chrome does not answer. This and the rest are in the Chrome extension too.', 'Chrome সাড়া না দিলেও এখন প্রায় ৩ সেকেন্ডের মধ্যে লেখা বন্ধ হয়। সবগুলো পরিবর্তন Chrome এক্সটেনশনেও আছে।']],
    ],
  },
  {
    version: '1.8.0', date: '2026-12-28', title: ['See your voice, and choose your keys', 'কণ্ঠের সাথে নড়ে, শর্টকাট নিজের মতো'], picture: 'desktop-live.webp', still: 'desktop.webp',
    items: [
      [['The bar moves with your voice', 'কথার সাথে সাথে নড়ে'], ['The desktop app now has the moving bars of the Chrome extension. They move while Kotha hears you and rest when you pause.', 'এক্সটেনশনের সেই অ্যানিমেশন এখন ডেস্কটপ অ্যাপেও। আপনি কথা বললে দাগগুলো ওঠানামা করে, চুপ করলে থেমে যায়।']],
      [['Esc stops it', 'Esc চাপলেই বন্ধ'], ['Press Esc in any program and dictation ends, with your last words kept. The rest of the time Esc works as always. Newer Linux systems (Wayland) do not allow this.', 'যেকোনো অ্যাপে থাকুন, Esc চাপলেই লেখা বন্ধ হয়, শেষ কথাটুকুও থেকে যায়। বাকি সময় Esc আগের মতোই কাজ করে। নতুন Linux (Wayland) এটা করতে দেয় না।']],
      [['Your own shortcut', 'নিজের পছন্দের শর্টকাট'], ['Open Settings, choose Change next to the shortcut and press the keys you want, two or three together. If they do not respond, another program has them, so choose others.', 'Settings খুলে শর্টকাটের পাশে Change চাপুন, তারপর পছন্দের দুই বা তিনটা কী একসাথে চাপুন। কাজ না করলে বুঝবেন অন্য কোনো অ্যাপ ওগুলো নিয়ে রেখেছে, তখন অন্য কী বেছে নিন।']],
      [['Help for your computer', 'আপনার কম্পিউটারের জন্য সমাধান'], ['The website now lists the problems of each device with their fixes, and has a page to report one. Both open from Help in the app.', 'ওয়েবসাইটে এখন প্রতিটা ডিভাইসের সমস্যা আর সমাধান আলাদা করে লেখা আছে, নতুন সমস্যা জানানোর পাতাও আছে। অ্যাপের Help থেকেই দুটো খোলা যায়।']],
    ],
  },
  {
    version: '1.7.0', date: '2026-12-28', title: ['It keeps listening, and knows more words', 'মাঝপথে থামে না, শব্দও চেনে বেশি'], picture: 'settings.webp',
    items: [
      [['No more stopping halfway', 'মাঝপথে আর থেমে যায় না'], ['Some Macs close the hidden Chrome that Kotha listens through after about 30 seconds. Kotha now opens it again within about a second, keeps what you said, and shows how to stop the Mac doing it. A short break in the internet no longer ends your dictation either.', 'Kotha আড়ালে যে Chrome দিয়ে শোনে, কিছু Mac সেটা ৩০ সেকেন্ড পর বন্ধ করে দেয়। এখন Kotha প্রায় এক সেকেন্ডে আবার চালু হয়, আগের কথা থেকে যায়, আর কীভাবে এটা পুরোপুরি বন্ধ করবেন তা দেখিয়ে দেয়। ইন্টারনেট একটু গেলেও লেখা আর থামে না।']],
      [['Settings, Help and About', 'সেটিংস, হেল্প আর ভার্সন'], ['The desktop app has a window for all of it: language, startup, permissions, answers to common problems, and which version you have. Click the Kotha icon to open it.', 'ডেস্কটপ অ্যাপে এখন সবকিছুর একটা জানালা আছে: ভাষা, কম্পিউটারের সাথে চালু হওয়া, অনুমতি, সাধারণ সমস্যার সমাধান, আর কোন ভার্সন চলছে। Kotha আইকনে ক্লিক করলেই পাবেন।']],
      [['3,982 English words', '৩,৯৮২টা ইংরেজি শব্দ'], ['Kotha knew 1,624 English words used in Bangla. Now it knows 3,982, in Chrome and in the apps. Everyday Banglish is spelled better too: tarpor, bepar, namaz.', 'বাংলার মধ্যে বলা ইংরেজি শব্দ আগে চিনত ১,৬২৪টা, এখন ৩,৯৮২টা, Chrome আর অ্যাপ দুটোতেই। রোজকার বাংলিশ বানানও আরও স্বাভাবিক: tarpor, bepar, namaz.']],
      [['The right mark in Bangla', 'ঠিক জায়গায় ঠিক চিহ্ন'], ['A request such as “tell me where it is” now ends with a full stop, not a question mark. Commas come before “so”, “because” and “then”.', '“কোথায় আছে বলো” বললে এখন প্রশ্নচিহ্ন নয়, দাঁড়ি বসে। “তাই”, “কারণ” আর “তাহলে”-র আগে কমা বসে।']],
    ],
  },
  {
    version: '1.6.0', date: '2026-12-28', title: ['Set up once, then out of your way', 'একবার সেট করুন, তারপর আর চোখে পড়বে না'], picture: 'setup.webp',
    items: [
      [['One window for the permissions', 'সব অনুমতি এক জানালায়'], ['The first time you open the desktop app, a window shows what it needs, with a button for each. You can try your voice right there.', 'ডেস্কটপ অ্যাপ প্রথমবার খুললে একটা বড় জানালা আসে। কী কী অনুমতি লাগবে সেখানেই দেখায়, পাশে বোতাম। কথা বলে পরীক্ষাও করা যায় ওখানেই।']],
      [['No mic floating on your screen', 'স্ক্রিনে আর মাইক ভাসে না'], ['Kotha waits in the menu bar on a Mac and beside the clock on Windows. Want the mic back? Choose “Keep the mic on screen” in its menu.', 'Mac-এ Kotha থাকে উপরের মেনু বারে, Windows-এ ঘড়ির পাশে। মাইকটা আগের মতো চাইলে মেনু থেকে “Keep the mic on screen” বেছে নিন।']],
      [['Your words show at the top', 'লেখা উপরে ভাসে'], ['Press the shortcut and a bar at the top of the screen shows what Kotha hears. It leaves when you stop.', 'শর্টকাট চাপলে স্ক্রিনের উপরে একটা বারে দেখা যায় কী লেখা হচ্ছে। থামলে বারটা চলে যায়।']],
      [['Ready when your computer is', 'কম্পিউটার চালু হলেই তৈরি'], ['Kotha can open by itself at startup on Windows and Mac. You choose this in the same window.', 'Windows ও Mac-এ কম্পিউটার চালু হলে Kotha নিজেই চালু হতে পারে। একই জানালায় এটা ঠিক করা যায়।']],
    ],
  },
  {
    version: '1.5.0', date: '2026-12-28', title: ['It keeps itself up to date', 'এখন নিজে থেকেই আপডেট হয়'],
    items: [
      [['The desktop app updates itself', 'ডেস্কটপ অ্যাপ নিজে আপডেট হয়'], ['On Windows and Mac a new version installs by itself when you are not dictating. Linux asks for your password first.', 'Windows ও Mac-এ নতুন ভার্সন নিজে থেকেই বসে যায়, আপনি কথা বলার মাঝখানে নয়। Linux আগে আপনার পাসওয়ার্ড চায়।']],
      [['Linux types by itself too', 'Linux-এও সরাসরি লেখা হয়'], ['On newer Linux systems (Wayland) you no longer paste. The desktop asks once whether Kotha may type.', 'নতুন Linux-এও (Wayland) আর পেস্ট করতে হয় না। Kotha লিখতে পারবে কি না, ডেস্কটপ একবার জিজ্ঞেস করে।']],
      [['A clearer start on a Mac', 'Mac-এ শুরু করা সহজ হলো'], ['Kotha opens the page for the permission it needs to type, and tells you when it is ready.', 'লেখার জন্য যে অনুমতি লাগে, Kotha সেই পাতাটা খুলে দেয়। অনুমতি পেলে জানিয়ে দেয়।']],
      [['Open source', 'ওপেন সোর্স'], ['Kotha is now under the MIT licence. Anyone may use the code, change it and send improvements.', 'Kotha এখন MIT লাইসেন্সে। যে কেউ কোড ব্যবহার করতে, বদলাতে আর উন্নতি পাঠাতে পারেন।']],
    ],
  },
  {
    version: '1.4.0', date: '2026-12-28', title: ['Type in every program', 'যেকোনো অ্যাপে মুখে বলে লিখুন'], picture: 'desktop.webp',
    items: [
      [['A desktop app', 'ডেস্কটপ অ্যাপ'], ['For Mac, Windows and Linux. A small mic stays on your screen and types in Word, Telegram, Notes and every other program.', 'Mac, Windows ও Linux-এর জন্য। স্ক্রিনে একটা ছোট মাইক থাকে, Word, Telegram, Notes বা অন্য যেকোনো অ্যাপে লিখে দেয়।']],
      [['Move the mic', 'মাইক সরানো যায়'], ['Drag the mic wherever you like. The extension remembers the place on each site.', 'মাইকটা টেনে যেখানে খুশি রাখুন। কোন সাইটে কোথায় রেখেছেন, এক্সটেনশন মনে রাখে।']],
    ],
  },
  {
    version: '1.3.0', date: '2026-12-27', title: ['English words in English', 'ইংরেজি শব্দ ইংরেজিতে'], picture: 'demo-still.webp',
    items: [
      [['No setting needed', 'আলাদা কিছু বাছতে হয় না'], ['English words inside a Bangla sentence are typed in English. This version raised the list from 512 words to 1,624. Later versions know more.', 'বাংলার মধ্যে ইংরেজি শব্দ বললে ইংরেজিতেই লেখা হয়। এই ভার্সনে শব্দ ৫১২ থেকে বেড়ে ১,৬২৪ হয়েছিল। পরের ভার্সনগুলো আরও বেশি চেনে।']],
      [['Natural Banglish', 'স্বাভাবিক বাংলিশ'], ['Spelled the way people write in chats: Ajker kaj ta shesh kore phone dibo.', 'চ্যাটে মানুষ যেভাবে লেখে, সেভাবে: Ajker kaj ta shesh kore phone dibo.']],
      [['Only Bangla letters', 'শুধু বাংলা অক্ষর'], ['A choice in the language menu for those who want no English letters.', 'ইংরেজি অক্ষর না চাইলে ভাষার মেনু থেকে এটা বেছে নিন।']],
    ],
  },
  {
    version: '1.2.0', date: '2026-12-27', title: ['More languages, no mouse', 'আরও ভাষা, মাউস ছাড়াই'],
    items: [
      [['Marks for every language', 'সব ভাষার বিরাম চিহ্ন'], ['Each language gets its own marks, and you can say quotes, brackets and dashes.', 'প্রতিটা ভাষায় সেই ভাষার চিহ্ন বসে। উদ্ধৃতি, বন্ধনী আর ড্যাশ মুখেও বলা যায়।']],
      [['Starts in your language', 'আপনার ভাষায় শুরু'], ['The first language is the main language of your country.', 'প্রথমেই থাকে আপনার দেশের প্রধান ভাষা।']],
      [['Shortcuts', 'শর্টকাট'], ['Press Ctrl twice to start or stop. Alt+Shift+L switches between your last two languages.', 'Ctrl দুবার চাপলে চালু বা বন্ধ। Alt+Shift+L চাপলে শেষ দুই ভাষার মধ্যে বদলায়।']],
    ],
  },
  {
    version: '1.0.0', date: '2026-12-27', title: ['The first version', 'প্রথম ভার্সন'],
    items: [[['A mic in every text box', 'প্রতিটা টেক্সট বক্সে মাইক'], ['The Chrome extension: click the mic, speak, and your words are typed.', 'Chrome এক্সটেনশন: মাইকে ক্লিক করে কথা বলুন, লেখা হয়ে যাবে।']]],
  },
];
