// Turns recognised speech into written text: punctuation, capitals and Banglish. No page access here.
// The browser's recogniser returns bare words, so sentence marks come from two places:
// marks the user says out loud, and a guess at the end of each phrase the recogniser closes after a pause.
(() => {
  // য়, ড় and ঢ় have two encodings each. NFC gives them one.
  const nfc = (text) => text.normalize('NFC');
  const LETTER = '[\\p{L}\\p{M}\\p{N}]';
  const words = (list) => new RegExp(`(?<!${LETTER})(?:${nfc(list)})(?!${LETTER})`, 'iu');
  const opens = (list) => new RegExp(`^(?:${nfc(list)})(?!${LETTER})`, 'iu');
  const closes = (list) => new RegExp(`(?:${nfc(list)})$`, 'iu');

  const BE = "is|are|am|was|were|did|does|can|could|will|would|should|shall|isn't|aren't|wasn't|weren't|didn't|doesn't|can't|couldn't|won't|wouldn't|shouldn't|haven't|hasn't";
  const WHO = 'i|you|he|she|it|we|they|the|this|that|there|these|those|your|my|our|his|her|their|anyone|someone|everyone';

  const RULES = {
    bn: {
      end: '।',
      asks: words('কি|কী|কেন|কোথায়|কখন|কবে|কিভাবে|কীভাবে|কেমন|কত|কতো|কতটা|কতটুকু|কতক্ষণ|কতদিন|কতজন|কয়টা|কয়টায়|কয়টি|কয়জন|কে|কারা|কার|কাকে|কাদের|কোন|কোনটা|কোনটি|নাকি|তাই না$'),
      // "হচ্ছে কি" in mid-sentence and "আর কি" at the end are fillers, not questions.
      states: words('জানি না|জানিনা|বুঝি না|বুঝতে পারছি না|মনে নেই|মনে নাই|কি না|কেমন যেন|কত সুন্দর|আর কি$|আর কী$|যে কোন|কোন .*(?:নেই|নাই|না)$|হচ্ছে কি(?= )(?!.* (?:কি|কী|কেন|কোথায়|কখন|কবে|কে|কত)$)'),
      joins: opens('কিন্তু|কারণ|এবং|অথবা|যাতে|নাহলে'),
    },
    en: {
      asks: new RegExp(
        '^(?:(?:so|and|but|ok|okay|hey|hi|hello|well|please)\\s+)*(?:' +
        "(?:who|what|where|when|why|how)(?:'s|'re|'d|'ll)\\s|(?:who|whose|whom)\\s|why not\\b|how about\\b|what about\\b|" +
        `(?:why|where|when|what|which|how)\\s+(?:(?!(?:${WHO}|to)\\s)[\\w']+\\s+){0,3}?(?:${BE}|do|have|has|had)\\b|` +
        `(?:${BE})\\s(?!be\\b)|(?:do|don't|have)\\s+(?:i|you|we|they)\\b|(?:has|had|may)\\s+(?:${WHO})\\b|(?:who|what|where|when|why|how)$)` +
        "|\\b(?:isn't it|aren't you|don't you|doesn't it|didn't you|won't you|can you|right\\?)$", 'i'),
      joins: opens('but|because|or|which'),
    },
    hi: { end: '।', asks: words('क्या|क्यों|कहाँ|कहां|कब|कौन|कैसे|कैसा|कैसी|कितना|कितने|कितनी|किसने|किसका|किसे') },
    ur: { end: '۔', ask: '؟', asks: words('کیا|کیوں|کہاں|کب|کون|کیسے|کیسا|کتنا|کتنے|کتنی') },
    ar: { ask: '؟', asks: opens('هل|ماذا|لماذا|أين|متى|كيف|كم|ما هو|ما هي') },
    fa: { ask: '؟', asks: words('آیا|چرا|کجا|کجاست|چگونه|چطور|چند') },
    es: { open: '¿', asks: opens('qué|cómo|cuándo|dónde|adónde|quién|quiénes|cuál|cuáles|cuánto|cuánta|cuántos|cuántas|por qué|para qué') },
    fr: { asks: opens('est-ce|qu\'est-ce|pourquoi|comment|où|qui|combien|quel|quelle|quels|quelles') },
    de: { asks: opens('wer|was|wo|wohin|woher|wann|warum|wieso|weshalb|welche|welcher|welches') },
    pt: { asks: opens('o que|por que|onde|quem|qual|quais|quanto|quantos|quantas') },
    it: { asks: opens('che cosa|cosa|come mai|dove|chi|quale|quali|quanto|quanti|quante') },
    nl: { asks: opens('wie|waar|waarom|hoe|welke|welk') },
    pl: { asks: opens('czy|kto|gdzie|dlaczego|ile|co|jaki|jaka|jakie') },
    ru: { asks: opens('кто|что|где|почему|сколько|зачем|куда|какой|какая|какие') },
    tr: { asks: words('mı|mi|mu|mü|mısın|misin|musun|müsün|mısınız|misiniz|neden|niçin|nerede|nasıl|kim|kaç') },
    id: { asks: opens('apa|apakah|kenapa|mengapa|bagaimana|siapa|berapa|kapan|di mana|adakah') },
    ms: { asks: opens('apa|apakah|kenapa|mengapa|bagaimana|siapa|berapa|bila|di mana|adakah') },
    vi: { asks: closes('không|chưa|à|hả|gì|đâu|nào') },
    ja: { end: '。', ask: '？', asks: closes('か|かな') },
    zh: { end: '。', ask: '？', asks: /[吗呢]$|什么|哪里|哪儿|多少|怎么/u },
    ko: { asks: closes('까|까요|나요|가요|니') },
  };

  const UNSPACED = ['ja', 'zh', 'th'];
  const MARKS = '।۔.,?!;:،؟。，？！…';
  const STARTS_WITH_MARK = new RegExp(`^[${MARKS}]`);
  const ENDS_WITH_MARK = new RegExp(`[${MARKS}]$`);

  // Marks said out loud, in Bangla or English. A few everyday uses of the same words are left alone.
  const DICTATED = [
    ['?', '(?:প্রশ্নবোধক|প্রশ্নসূচক|প্রশ্ন)\\s?(?:চিহ্ন|চিন্হ)|প্রশ্নবোধক|(?:কোয়েশ্চেন|কোয়েশ্চন|কোশ্চেন|কোশ্চান)\\s?মার্ক|question mark'],
    ['!', '(?:বিস্ময়|আশ্চর্য)\\s?(?:বোধক|সূচক)?\\s?(?:চিহ্ন|চিন্হ)|exclamation (?:mark|point)'],
    [';', 'সেমি\\s?কোলন|semi\\s?colon'],
    [':', 'কোলন|colon'],
    [',', '(?<!দাম )(?<!ওজন )কমা(?! উচিত| দরকার| শুরু)|comma'],
    ['END', '(?<!আমার )(?<!তার )(?:দাঁড়ি|দাড়ি)(?! কাট| রাখ| শেভ| গোঁফ| ও )|ফুল\\s?স্টপ|full stop|period$'],
  ].map(([mark, said]) => [mark, new RegExp(`\\s*(?<!${LETTER})(?:${nfc(said)})(?!${LETTER})\\s*`, 'giu')]);

  function applyDictated(text, speech) {
    if (speech !== 'bn' && speech !== 'en') return text;
    const end = RULES[speech].end ?? '.';
    return DICTATED.reduce((result, [mark, said]) => result.replace(said, `${mark === 'END' ? end : mark} `), text).trim();
  }

  // Adds the mark a finished phrase is missing. Returns the phrase and the mark that was added.
  function finish(text, speech) {
    const rule = RULES[speech];
    if (!rule || !text || ENDS_WITH_MARK.test(text)) return [text, ''];
    const start = Math.max(...['।', '.', '?', '!'].map((mark) => text.lastIndexOf(`${mark} `))) + 1;
    const sentence = text.slice(start).trim();
    if (!rule.asks.test(sentence) || rule.states?.test(sentence)) {
      const end = rule.end ?? '.';
      return [text + end, end];
    }
    const ask = rule.ask ?? '?';
    const before = text.slice(0, start) + (start ? ' ' : '');
    return [before + (rule.open ?? '') + sentence + ask, ask];
  }

  const VOWELS = { অ: 'o', আ: 'a', ই: 'i', ঈ: 'i', উ: 'u', ঊ: 'u', ঋ: 'ri', এ: 'e', ঐ: 'oi', ও: 'o', ঔ: 'ou' };
  const SIGNS = { 'া': 'a', 'ি': 'i', 'ী': 'i', 'ু': 'u', 'ূ': 'u', 'ৃ': 'ri', 'ে': 'e', 'ৈ': 'oi', 'ো': 'o', 'ৌ': 'ou' };
  const CONSONANTS = {
    ক: 'k', খ: 'kh', গ: 'g', ঘ: 'gh', ঙ: 'ng', চ: 'ch', ছ: 'ch', জ: 'j', ঝ: 'jh', ঞ: 'n', ট: 't', ঠ: 'th', ড: 'd', ঢ: 'dh', ণ: 'n',
    ত: 't', থ: 'th', দ: 'd', ধ: 'dh', ন: 'n', প: 'p', ফ: 'f', ব: 'b', ভ: 'bh', ম: 'm', য: 'j', র: 'r', ল: 'l', শ: 'sh', ষ: 'sh', স: 's', হ: 'h',
    [nfc('ড়')]: 'r', [nfc('ঢ়')]: 'rh', [nfc('য়')]: 'y', 'ৎ': 't', 'ং': 'ng', 'ঃ': '', 'ঁ': '',
  };
  // Everyday words whose sound the spelling does not show.
  const COMMON = Object.fromEntries(Object.entries({
    যাব: 'jabo', খাব: 'khabo', পাব: 'pabo', দেব: 'debo', নেব: 'nebo', হব: 'hobo', কত: 'koto', যত: 'joto', তত: 'toto', এত: 'eto', শত: 'shoto',
    মত: 'moto', ছোট: 'choto', বড়: 'boro', ভাল: 'bhalo', কেন: 'keno', যেন: 'jeno', হয়ত: 'hoyto', আছ: 'acho', গেল: 'gelo', এল: 'elo', হল: 'holo',
    ছিল: 'chilo', দিল: 'dilo', নিল: 'nilo', পেল: 'pelo', খেল: 'khelo', করল: 'korlo', বলল: 'bollo', দেখল: 'dekhlo', এক: 'ek', এখন: 'ekhon', শুভ: 'shubho',
  }).map(([word, latin]) => [nfc(word), latin]));
  const NUKTA = '\u09bc', HASANTA = '\u09cd';
  // English words end on these clusters; Bangla words that end on a cluster keep a final "o".
  const ENGLISH_ENDING = /(?:র্[টডকস]|ন্[টড]|স্[টক]|ক্[টস]|[ফলপ]্ট|ল্ড)$/;

  function romaniseWord(word) {
    if (COMMON[word]) return COMMON[word];
    // Split into syllable parts: a consonant cluster with its vowel, or a vowel alone.
    const units = [];
    const chars = [...word];
    for (let i = 0; i < chars.length; i++) {
      let letter = chars[i];
      if (chars[i + 1] === NUKTA) letter += chars[++i];
      const last = units.at(-1);
      if (VOWELS[letter]) units.push({ letters: [], vowel: VOWELS[letter] });
      else if (SIGNS[letter]) { if (last) last.vowel = (last.independent ? last.vowel : '') + SIGNS[letter]; }
      else if (letter === HASANTA) { if (last) last.joined = true; }
      else if (letter in CONSONANTS) {
        if ('ঃঁ'.includes(letter)) continue;
        if (last?.joined) { last.letters.push(letter); last.joined = false; }
        else units.push({ letters: [letter], vowel: null, closed: 'ংৎ'.includes(letter) });
      } else units.push({ letters: [], vowel: letter });
    }
    return units.map((unit, i) => {
      const previous = units[i - 1], next = units[i + 1], first = i === 0;
      let sound = cluster(unit.letters, first);
      // অ্যা is one short vowel.
      if (!unit.letters.length) return unit.vowel;
      if (unit.vowel !== null) return sound + unit.vowel;
      if (unit.closed || unit.joined) return next && unit.letters[0] === 'ং' && 'কখ'.includes(next.letters[0]) ? 'n' : sound;
      const single = unit.letters.length === 1;
      if (!next) {
        // Future and "you" verb endings: করব korbo, করছ korcho, খেয়েছ kheyecho.
        const verb = single && previous && ((unit.letters[0] === 'ছ' && previous.vowel === 'e') ||
          ('বছ'.includes(unit.letters[0]) && units.length > 2 && previous.vowel === null && previous.letters.length === 1));
        return sound + (verb || (!single && !ENGLISH_ENDING.test(word)) ? 'o' : '');
      }
      // The unwritten vowel drops between two spoken syllables: আমরা amra, করছি korchi.
      const previousSpoken = previous && !previous.closed && !previous.dropped;
      const beforeVerbEnding = i === units.length - 2 && 'বছ'.includes(next.letters[0] ?? '-') && next.letters.length === 1 && next.vowel === null && !next.closed;
      if (!first && single && previousSpoken && ((next.letters.length === 1 && next.vowel !== null) || beforeVerbEnding)) {
        unit.dropped = true;
        return sound;
      }
      return `${sound}o`;
    }).join('').replace(/^oya/, 'a').replace(/chch/g, 'cch');
  }

  function cluster(letters, first) {
    const key = letters.join('');
    if (key === 'কষ') return first ? 'kh' : 'kkh';
    if (key === 'জঞ') return first ? 'gy' : 'gg';
    let sound = '';
    letters.forEach((letter, i) => {
      const before = letters[i - 1];
      const silent = i > 0 && (letter === 'য' || (letter === 'ব' && !'মবলর'.includes(before)));
      if (!silent) sound += CONSONANTS[letter];
      else if (!first && i === 1) sound = sound[0] + sound; // সত্য sotto, বিশ্ব bissho
    });
    return sound;
  }

  const romanise = (text) => nfc(text)
    .replace(/অ্যা/g, 'a')
    .replace(/[\u0980-\u0983\u0985-\u09cd\u09ce\u09d7-\u09e3]+/g, romaniseWord)
    .replace(/[০-৯]/g, (digit) => digit.charCodeAt(0) - 0x09e6)
    .replace(/।/g, '.');

  const capitalise = (text) => text.replace(/^([¿"“]?)(\p{Ll})/u, (_all, open, letter) => open + letter.toUpperCase());

  const speechOf = (lang) => lang.split('-')[0];
  const isBanglish = (lang) => lang === 'bn-Latn';

  globalThis.kothaWriting = {
    /** The language the browser should listen for. */
    listenFor: (lang) => (isBanglish(lang) ? 'bn-BD' : lang),

    /** Unfinished speech, as shown while the user is still talking. */
    preview(text, lang) {
      const shown = applyDictated(nfc(text.trim()), speechOf(lang));
      return isBanglish(lang) ? romanise(shown) : shown;
    },

    /**
     * A finished phrase, ready to type.
     * before: the character in front of the cursor. added: the mark Kotha added last, if any.
     * prose: whether sentences belong here (a message does, a search box does not).
     * Returns the text, the mark added this time, and whether to delete the previous mark first.
     */
    compose({ text, lang, before, added, prose }) {
      const speech = speechOf(lang);
      const rule = RULES[speech];
      let phrase = applyDictated(nfc(text.trim()), speech);
      let mark = '';
      const isMark = STARTS_WITH_MARK.test(phrase);
      // The user paused, then said a mark or carried on with "but": the added full stop was wrong.
      const replace = !!added && before === added && (isMark || !!rule?.joins?.test(phrase));
      if (prose) [phrase, mark] = finish(phrase, speech);
      if (replace && !isMark) phrase = `, ${phrase}`;
      if (isBanglish(lang)) {
        phrase = romanise(phrase);
        mark = mark && phrase.at(-1);
      }
      if (prose) {
        if (!before || /[.?!。\n]/.test(before)) phrase = replace ? phrase : capitalise(phrase);
        phrase = phrase.replace(/([.?!] )(\p{Ll})/gu, (_all, gap, letter) => gap + letter.toUpperCase());
      }
      const space = before && !/[\s(\[{"'“‘¿]/.test(before) && !UNSPACED.includes(speech) && !STARTS_WITH_MARK.test(phrase);
      return { text: (space ? ' ' : '') + phrase, mark, replace };
    },
  };
})();
