import assert from 'node:assert/strict';
import '../../extension/english-words.js';
import '../../extension/writing.js';
import { createWriter } from '../writer.js';

const typed = (lang, ...phrases) => {
  const writer = createWriter(globalThis.kothaWriting.compose);
  // null is a pause.
  return phrases.map((phrase) => (phrase === null ? writer.rest() : writer.phrase(phrase, lang))).join('') + writer.rest();
};
const nfc = (text) => text.normalize('NFC');

assert.equal(typed('bn-BD', 'কাল অফিসে মিটিং আছে', 'তুমি কখন আসবে'), nfc('কাল office-এ meeting আছে। তুমি কখন আসবে?'));
// The speaker carries on, or says the mark: the full stop held back is never typed.
assert.equal(typed('bn-BD', 'আমি যাব', 'কিন্তু দেরি হবে'), nfc('আমি যাব, কিন্তু দেরি হবে।'));
assert.equal(typed('en-US', 'we can go', 'exclamation mark', 'see you'), 'We can go! See you.');
// After a pause the mark is on the screen, and stays.
assert.equal(typed('en-US', 'we can go', null, 'see you'), 'We can go. See you.');
assert.equal(typed('ja-JP', '明日来ますか', 'はい'), '明日来ますか？はい。');
console.log('Desktop writing checks passed');
