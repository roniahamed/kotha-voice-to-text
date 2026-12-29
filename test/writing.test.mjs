import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import '../extension/english-words.js';
import '../extension/writing.js';
import '../extension/local-language.js';
import { LOCAL } from '../site/languages.js';
import { EXAMPLES } from '../site/page.js';

const { compose, preview, listenFor } = globalThis.kothaWriting;
const write = (text, lang, rest) => compose({ text, lang, before: '', added: '', prose: true, ...rest }).text;
const nfc = (text) => text.normalize('NFC');
const failures = [];
const all = (lang, cases) => {
  for (const [said, written] of Object.entries(cases)) if (write(said, lang) !== nfc(written)) failures.push([said, write(said, lang), nfc(written)]);
};

all('bn-BD', {
  'আমি কাল সকালে আসব': 'আমি কাল সকালে আসব।',
  'সেফটি আগে': 'Safety আগে।',
  'আপনি কেমন আছেন': 'আপনি কেমন আছেন?',
  'তুমি কি কাল আসবে': 'তুমি কি কাল আসবে?',
  'কোথায় যাচ্ছ': 'কোথায় যাচ্ছ?',
  'কয়টায় আসবে': 'কয়টায় আসবে?',
  'এটা ভালো তাই না': 'এটা ভালো তাই না?',
  // Question words in statements.
  'সে কেন আসেনি আমি জানি না': 'সে কেন আসেনি আমি জানি না।',
  'কোন সমস্যা নেই': 'কোন সমস্যা নেই।',
  'সেটা হচ্ছে কি আমি বানাব': 'সেটা হচ্ছে কি আমি বানাব।',
  'পরে খুলব আর কি': 'পরে খুলব আর কি।',
  'কেউ আসেনি': 'কেউ আসেনি।',
  // Said out loud.
  'চাল কমা ডাল কমা তেল': 'চাল, ডাল, তেল।',
  'তুমি আসবে প্রশ্নবোধক চিহ্ন': 'তুমি আসবে?',
  'তুমি আসবে কোয়েশ্চেন মার্ক আমি যাব দাঁড়ি': 'তুমি আসবে? আমি যাব।',
  'কী দারুণ বিস্ময়বোধক চিহ্ন': 'কী দারুণ!',
  // The same words with their everyday meaning.
  'দাম কমা দরকার': 'দাম কমা দরকার।',
  'সে দাড়ি কাটছে': 'সে দাড়ি কাটছে।',
});

all('en-US', {
  'I will be there at ten': 'I will be there at ten.',
  'hello': 'Hello.',
  'are you coming tomorrow': 'Are you coming tomorrow?',
  'what time is the meeting': 'What time is the meeting?',
  'how many people are coming': 'How many people are coming?',
  'when I get home I will call you': 'When I get home I will call you.',
  'what I want is a break': 'What I want is a break.',
  'do you know him': 'Do you know him?',
  'will be there soon': 'Will be there soon.',
  'have a nice day': 'Have a nice day.',
  'do it now': 'Do it now.',
  'so where are you': 'So where are you?',
  'yes comma I agree full stop are you sure question mark': 'Yes, I agree. Are you sure?',
  'a long period of time': 'A long period of time.',
});

all('bn-Latn', {
  'আমি কাল সকালে আসব': 'Ami kal sokale asbo.',
  'আপনি কেমন আছেন': 'Apni kemon achen?',
  'আমরা বাংলাদেশ থেকে কাজ করছি': 'Amra bangladesh theke kaj korchi.',
  'তোমার জন্য অপেক্ষা করব': 'Tomar jonno opekkha korbo.',
  'ধন্যবাদ বন্ধু': 'Dhonnobad bondhu.',
  'কত টাকা লাগবে': 'Koto taka lagbe?',
  'সে যাচ্ছে না': 'Se jacche na.',
  'তুমি খেয়েছ': 'Tumi kheyecho.',
  'রিপোর্ট পাঠাও': 'Report pathao.',
  'অফিসে মিটিংটা কখন': 'Office e meeting ta kokhon?',
  'মোবাইলের ক্যামেরার দাম কত': 'Mobile er camerar dam koto?',
  'আমার বয়স ২৫': 'Amar boyos 25.',
  'এখনো আসলে ভিতরে আছে': 'Ekhono asole bhitore ache.',
  'গতকাল একজন আপনার জন্য এসেছিল': 'Gotokal ekjon apnar jonno esechilo.',
  'আজকের কাজটা একটু সুন্দরভাবে করো': 'Ajker kaj ta ektu sundor bhabe koro.',
  'দুঃখিত আমি ব্যস্ত আছি': 'Dukkhito, ami besto achi.',
  'তোমার জন্য ওয়েট করতেছি': 'Tomar jonno wait kortechi.',
  'বিশ্ববিদ্যালয়ে সহজে আলোচনা হবে': 'Bisshobiddaloye sohoje alochona hobe.',
  'এগুলো আরও প্রিয় একই জিনিস': 'Egulo aro priyo eki jinis.',
  'ভিডিও কলে সমস্যা হচ্ছে': 'Video call e somossa hocche.',
  'ফ্রি হলে ফোন দিও': 'Free hole phone dio.',
  'করছি করবে বলতে দেখলে চলছে': 'Korchi korbe bolte dekhle cholche.',
});

all('bn-BD', {
  'কাল অফিসে মিটিং আছে': 'কাল office-এ meeting আছে।',
  'মিটিংটা কখন শুরু হবে': 'Meeting-টা কখন শুরু হবে?',
  'রিপোর্টগুলো ইমেইলে পাঠিয়ে দাও প্লিজ': 'Report-গুলো email-এ পাঠিয়ে দাও please।',
  'ফেইসবুকে পোস্ট করেছি': 'Facebook-এ post করেছি।',
  'আমাকে কল দিও': 'আমাকে call দিও।',
  'থ্যাংক ইউ ভাই': 'Thank you ভাই।',
  'বসকে বলো আমি আসছি': 'Boss-কে বলো আমি আসছি।',
  'রেগুলার যেসব শব্দ ইউজ করি': 'Regular যেসব শব্দ use করি।',
  'ব্র্যান্ডিং ঠিক করো আর শর্টকাটও অ্যাড করো': 'Branding ঠিক করো আর shortcut-ও add করো।',
  'আদার যা আছে পাবলিশ করে দাও': 'Other যা আছে publish করে দাও।',
  'ভিডিও কলে সমস্যা হচ্ছে': 'Video call-এ সমস্যা হচ্ছে।',
  // Bangla words that look like English ones stay Bangla.
  'আদার রস দাও': 'আদার রস দাও।',
  'লোকজনকে ডেকে আনো': 'লোকজনকে ডেকে আনো।',
  'সে টিকে থাকবে': 'সে টিকে থাকবে।',
  'এটা সরিয়ে রাখো': 'এটা সরিয়ে রাখো।',
  'গোল হয়ে বসো': 'গোল হয়ে বসো।',
  'সে বসে আছে': 'সে বসে আছে।',
  'কল থেকে পানি পড়ছে': 'কল থেকে পানি পড়ছে।',
  'ওকে বল কাল আসতে': 'ওকে বল কাল আসতে।',
  'আমি ভাত খেয়ে বাসায় ফিরে এসেছি': 'আমি ভাত খেয়ে বাসায় ফিরে এসেছি।',
});
all('bn-Only', { 'অফিসে মিটিং আছে': 'অফিসে মিটিং আছে।' });

// Every spelling in the word list belongs to one English word.
const spellings = globalThis.kothaEnglishWords.trim().split(/\s+/).flatMap((entry) => entry.split('=')[1].split('|').map(nfc));
assert.equal(new Set(spellings).size, spellings.length);

// First language by country. Every time zone must be one the platform knows, and every language must be in the menu.
const menu = Object.keys(globalThis.kothaLanguages);
for (const [zone, code] of Object.entries({
  'Asia/Dhaka': 'bn-BD', 'Asia/Kolkata': 'hi-IN', 'Asia/Calcutta': 'hi-IN', 'Asia/Karachi': 'ur-PK', 'Asia/Shanghai': 'zh-CN',
  'Asia/Tokyo': 'ja-JP', 'America/New_York': 'en-US', 'Europe/London': 'en-GB', 'Asia/Dubai': 'ar-SA', 'America/Mexico_City': 'es-MX',
})) assert.equal(globalThis.kothaLocalLanguage(menu, zone, ['en-US']), code, zone);
assert.equal(globalThis.kothaLocalLanguage(menu, 'Europe/Zurich', ['de-CH']), 'de-DE');
assert.equal(globalThis.kothaLocalLanguage(menu, 'Antarctica/Troll', ['xx']), 'en-US');
const source = await readFile(new URL('../extension/local-language.js', import.meta.url), 'utf8');
for (const [, code] of source.matchAll(/'([a-z]{2,3}-\w+)': '/g)) assert.ok(menu.includes(code), code);
const zones = source.match(/\b(?:Asia|Africa|America|Atlantic|Europe|Pacific)\/[\w/]+/g);
zones.forEach((zone) => new Intl.DateTimeFormat('en', { timeZone: zone }));
assert.equal(new Set(zones).size, zones.length);

// More marks in Bangla.
all('bn-BD', {
  'আমি যাব কিন্তু একটু দেরি হবে': 'আমি যাব, কিন্তু একটু দেরি হবে।',
  'আমি কিন্তু কাল আসব': 'আমি কিন্তু কাল আসব।',
  'আচ্ছা আমি দেখছি': 'আচ্ছা, আমি দেখছি।',
  'ঠিক আছে কিনা দেখো': 'ঠিক আছে কিনা দেখো।',
  'বাহ দারুণ হয়েছে': 'বাহ দারুণ হয়েছে!',
  'অসাধারণ একটা কাজ করেছে সে গতকাল': 'অসাধারণ একটা কাজ করেছে সে গতকাল।',
  'সে বলল উদ্ধৃতি শুরু আমি আসব উদ্ধৃতি শেষ': 'সে বলল “আমি আসব”।',
  'কাল বন্ধনী শুরু শুক্রবার বন্ধনী শেষ আসব': 'কাল (শুক্রবার) আসব।',
  'আসা হাইফেন যাওয়া': 'আসা-যাওয়া।',
  '৫০ পার্সেন্ট ছাড়': '৫০% ছাড়।',
});
// A question inside a request or a report ends with a full stop.
all('bn-BD', {
  'কোথায় আছে বলো': 'কোথায় আছে বলো।',
  'কেন এমন হচ্ছে সেটা দেখো': 'কেন এমন হচ্ছে সেটা দেখো।',
  'কখন আসবেন জানাবেন': 'কখন আসবেন জানাবেন।',
  'কোথায় সমস্যা হচ্ছে ঠিক করে দাও': 'কোথায় সমস্যা হচ্ছে ঠিক করে দাও।',
  'কীভাবে করা যায় সেটা নিয়ে কাজ করছি': 'কীভাবে করা যায় সেটা নিয়ে কাজ করছি।',
  'কী করব বুঝতেছি না': 'কী করব বুঝতেছি না।',
  'কে যেন এসেছিল': 'কে যেন এসেছিল।',
  'কেন জানি ভালো লাগছে না': 'কেন জানি ভালো লাগছে না।',
  'যদি বুঝতে পারে কোনটা ভালো তাহলে ঠিক আছে': 'যদি বুঝতে পারে কোনটা ভালো, তাহলে ঠিক আছে।',
  'সে যদি না আসে তাহলে কী করব': 'সে যদি না আসে, তাহলে কী করব?',
  'কে করেছে আমি জানি': 'কে করেছে আমি জানি।',
  // These still ask.
  'তুমি কী বলো': 'তুমি কী বলো?',
  'তুমি কি টিভি দেখো': 'তুমি কি TV দেখো?',
  'আপনি কোন ভাষায় কথা বলেন': 'আপনি কোন ভাষায় কথা বলেন?',
  'কবে আসবে সেটা জানেন': 'কবে আসবে সেটা জানেন?',
  'কী হয়েছে বলো তো': 'কী হয়েছে বলো তো?',
  'কাকে দিন': 'কাকে দিন?',
  'এটা কিসের ছবি': 'এটা কিসের ছবি?',
  'কত দিন লাগবে এটা ঠিক করতে': 'কত দিন লাগবে এটা ঠিক করতে?',
  'তুমি কি এটা করে দিবে': 'তুমি কি এটা করে দিবে?',
  'কই মাছ খাব': 'কই মাছ খাব।',
  // Commas.
  'বৃষ্টি হচ্ছে তাই যাব না': 'বৃষ্টি হচ্ছে, তাই যাব না।',
  'আমি আসব না কারণ শরীর ভালো নেই': 'আমি আসব না, কারণ শরীর ভালো নেই।',
  'সে আসবে না তাই না': 'সে আসবে না তাই না?',
  'সব কিন্তু ঠিক আছে': 'সব কিন্তু ঠিক আছে।',
  'তুমি যদি আসো তাহলে আমি যাব': 'তুমি যদি আসো, তাহলে আমি যাব।',
  'যখন বৃষ্টি হয় তখন ঘুম আসে': 'যখন বৃষ্টি হয়, তখন ঘুম আসে।',
  'জি স্যার আমি আসছি': 'জি sir, আমি আসছি।',
  'ভাই আমি রাস্তায় আছি': 'ভাই, আমি রাস্তায় আছি।',
  'ভাই কাল আসবে': 'ভাই কাল আসবে।',
  'আচ্ছা ভাই': 'আচ্ছা ভাই।',
  'আলহামদুলিল্লাহ ভালো আছি': 'আলহামদুলিল্লাহ, ভালো আছি।',
  'আসসালামু আলাইকুম কেমন আছেন আমি রনি বলছি': 'আসসালামু আলাইকুম, কেমন আছেন? আমি রনি বলছি।',
  'কী সুন্দর লাগছে': 'কী সুন্দর লাগছে!',
  // Words that only look English.
  'এটাকে সংসদের কাছে দাও': 'এটাকে সংসদের কাছে দাও।',
  'ওনার বাড়ি মিসর': 'ওনার বাড়ি মিসর।',
  'ফাইলটা মুছে ফেলো': 'File-টা মুছে ফেলো।',
  'ইন্ডাস্ট্রির চ্যালেঞ্জগুলো নিয়ে কমিউনিকেশন দরকার': 'Industry-র challenge-গুলো নিয়ে communication দরকার।',
});
all('bn-Latn', {
  'তারপর এতক্ষণ কোথায় ছিলেন': 'Tarpor etokkhon kothay chilen?',
  'ব্যাপারটা রহমান ভাইকে বলো': 'Bepar ta rahman bhaike bolo.',
  'তিনজন নামাজ পড়তে গেছে': 'Tinjon namaz porte geche.',
  'মঙ্গলবার লুঙ্গি কিনব': 'Mongolbar lungi kinbo.',
});
// A pause before "so" was not the end of the sentence, but "isn't it" is its own question.
const paused = (text) => compose({ text, lang: 'bn-BD', before: '।', added: '।', prose: true });
assert.deepEqual([paused('তাই যাব না').replace, paused('তাই না').replace], [true, false]);
all('en-US', { 'yes I will come': 'Yes, I will come.', 'I will come but I might be late': 'I will come, but I might be late.', 'nothing but trouble': 'Nothing but trouble.', 'happy birthday': 'Happy birthday!' });

// Other countries: their own marks, added after a pause and said out loud.
for (const [lang, cases] of Object.entries({
  'hi-IN': { 'मैं कल आऊंगा लेकिन देर होगी': 'मैं कल आऊंगा, लेकिन देर होगी।', 'आप आएंगे प्रश्न चिह्न': 'आप आएंगे?', 'हाँ कॉमा ठीक है पूर्ण विराम': 'हाँ, ठीक है।' },
  'ur-PK': { 'میں کل آؤں گا': 'میں کل آؤں گا۔', 'جی کوما ٹھیک ہے': 'جی، ٹھیک ہے۔', 'آپ آئیں گے سوالیہ نشان': 'آپ آئیں گے؟' },
  'ar-SA': { 'متى تصل': 'متى تصل؟', 'نعم فاصلة شكرا': 'نعم، شكرا.' },
  'ta-IN': { 'நீங்கள் எப்படி இருக்கிறீர்கள்': 'நீங்கள் எப்படி இருக்கிறீர்கள்?' },
  'ne-NP': { 'तिमी कहाँ छौ': 'तिमी कहाँ छौ?', 'म आउँछु': 'म आउँछु।' },
  'es-ES': { 'dónde estás': '¿Dónde estás?', 'feliz cumpleaños': '¡Feliz cumpleaños!', 'quiero ir pero no puedo': 'Quiero ir, pero no puedo.', 'vienes signo de interrogación': '¿Vienes?', 'está en coma': 'Está en coma.' },
  'fr-FR': { 'oui virgule merci': 'Oui, merci.', "c'est un bon point": "C'est un bon point." },
  'de-DE': { 'ich glaube dass er kommt': 'Ich glaube, dass er kommt.', 'kommst du Fragezeichen': 'Kommst du?' },
  'ru-RU': { 'я хочу но не могу': 'Я хочу, но не могу.' },
  'el-GR': { 'τι κάνεις': 'Τι κάνεις;' },
  'he-IL': { 'מה שלומך': 'מה שלומך?' },
  'ja-JP': { '明日行きます': '明日行きます。', 'はい読点行きます': 'はい、行きます。', 'おめでとう': 'おめでとう！' },
  'zh-CN': { '你好吗': '你好吗？', '你好逗号我来了': '你好，我来了。', '生日快乐': '生日快乐！' },
  'ko-KR': { '언제 오나요': '언제 오나요?', '네 쉼표 좋아요': '네, 좋아요.' },
  'th-TH': { 'สวัสดี': 'สวัสดี' },
})) all(lang, cases);

// The examples on kotha.softnove.com show what the extension really types.
for (const [lang, , said, typed] of EXAMPLES) all(lang, { [said]: typed });
for (const { speech, said, typed } of Object.values(LOCAL)) all(speech, { [said]: typed });

assert.deepEqual(failures, []);

assert.equal(write('तुम कहाँ हो', 'hi-IN'), 'तुम कहाँ हो?');
assert.equal(write('मैं घर जा रहा हूँ', 'hi-IN'), 'मैं घर जा रहा हूँ।');
assert.equal(write('dónde estás', 'es-ES'), '¿Dónde estás?');
assert.equal(write('هل أنت بخير', 'ar-SA'), 'هل أنت بخير؟');
assert.equal(write('آپ کہاں ہیں', 'ur-PK'), 'آپ کہاں ہیں؟');
assert.equal(write('你好吗', 'zh-CN'), '你好吗？');
assert.equal(write('สวัสดี', 'th-TH'), 'สวัสดี', 'no guess for languages without rules');
assert.equal(write('Already done.', 'en-US'), 'Already done.');

// Search boxes and names get no sentence marks or capitals.
assert.equal(write('রনি আহমেদ', 'bn-BD', { prose: false }), 'রনি আহমেদ');
assert.equal(write('weather today', 'en-US', { prose: false }), 'weather today');

// Spacing and correcting the mark Kotha added before a pause.
assert.deepEqual(compose({ text: 'আমি যাব', lang: 'bn-BD', before: '।', added: '।', prose: true }), { text: ' আমি যাব।', mark: '।', replace: false });
assert.deepEqual(compose({ text: 'কিন্তু দেরি হবে', lang: 'bn-BD', before: '।', added: '।', prose: true }), { text: ', কিন্তু দেরি হবে।', mark: '।', replace: true });
assert.deepEqual(compose({ text: 'প্রশ্নবোধক চিহ্ন', lang: 'bn-BD', before: '।', added: '।', prose: true }), { text: '?', mark: '', replace: true });
assert.deepEqual(compose({ text: 'but not today', lang: 'en-US', before: '.', added: '.', prose: true }), { text: ', but not today.', mark: '.', replace: true });
assert.equal(compose({ text: 'but not today', lang: 'en-US', before: '.', added: '', prose: true }).replace, false, 'a mark the user typed is never removed');

assert.equal(listenFor('bn-Latn'), 'bn-BD');
assert.equal(listenFor('bn-Only'), 'bn-BD');
assert.equal(preview('আমি আসছি', 'bn-Latn'), 'ami aschi');
console.log('Writing checks passed');
