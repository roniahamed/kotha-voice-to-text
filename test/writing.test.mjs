import assert from 'node:assert/strict';
import '../extension/writing.js';

const { compose, preview, listenFor } = globalThis.kothaWriting;
const write = (text, lang, rest) => compose({ text, lang, before: '', added: '', prose: true, ...rest }).text;
const nfc = (text) => text.normalize('NFC');
const failures = [];
const all = (lang, cases) => {
  for (const [said, written] of Object.entries(cases)) if (write(said, lang) !== nfc(written)) failures.push([said, write(said, lang), nfc(written)]);
};

all('bn-BD', {
  'আমি কাল সকালে আসব': 'আমি কাল সকালে আসব।',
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
  'রিপোর্ট পাঠাও': 'Riport pathao.',
  'ব্যাংক অ্যাপ': 'Bank ap.',
  'আমার বয়স ২৫': 'Amar boyos 25.',
});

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
assert.equal(preview('আমি আসছি', 'bn-Latn'), 'ami aschi');
console.log('Writing checks passed');
