// Turns recognised speech into written text: punctuation, capitals, English words and Banglish. No page access here.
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

  // Pieces of the Bangla rules.
  const gap = (pattern) => new RegExp(nfc(pattern), 'gu');
  const CALLED = '(?:ভাই|ভাইয়া|আপু|আপা|স্যার|ম্যাডাম|ম্যাম|দোস্ত|বন্ধু|আম্মু|আব্বু)';
  const FINISHED = '(?:ব|বো|বে|বেন|বা|ছি|ছে|ছেন|ছো|ছিল|ছিলো|লাম|লেন|তাম|না|নি|নেই|নাই|হয়|যায়|[চযখপ]াই|[পক]রি|পারি|জানি|পারে|লাগে|থাকে|হলো|গেল|গেলো|করল|বলল|দাও|দেন|দিন|করো|যাও|আসো|দরকার|উচিত)(?<!(?:^| )(?:সব|এসব|খুব|তবে))';
  // A question inside a request or a report is not a question: কোথায় আছে বলো, কেন হচ্ছে সেটা দেখো.
  // Right after the question word (তুমি কী বলো), or with তুমি কি, it still is one.
  const ASKING = 'কি|কী|কেন|কোথায়|কখন|কবে|কেমন|কত|কাকে|কোন|কথা';
  const TOLD = `(?<!(?:তুমি|আপনি|আমি|আমরা|তোমরা|আপনারা|তুই|সে|উনি|তারা|ওরা) কি .*)(?<!(?:^| )(?:${ASKING}) )(?:` +
    '(?:দেখো|দেখেন|দেখুন|দেখবেন|দেখাও|দেখান|দেখব|দেখবো|দেখছি|বলো|বলেন|বলুন|বলবেন|বলিও|বইলো|জানাও|জানান|জানাবেন|জানিও|জানাইও|জানাব|জানাবো|জানি|জানে না|ভাবছি|ভাবতেছি|বলছি|বলেছি|বলে দিয়েছি|লিখো|লিখুন)$|' +
    '(?:ঠিক|চেক|বের|ফিক্স|যাচাই|নিশ্চিত) (?:করো|করেন|করুন|করবেন|কর)$|\\S*(?:রে|লে|য়ে|খে|ঝে) (?:দাও|দেন|দিন|দিও|দিয়েন|দিবেন|নাও|নিন|নিও)$|' +
    '(?<=(?:ছে|বে|য়|ব|ছি|ল|বেন|ছেন|না|নি) )(?:সেটা|সেটাও|সেইটা|সেইটাও|সেগুলো|সেগুলোও|এটাও|এইটাও|তা|সে বিষয়ে)(?= (?!.*(?:জানো|জানেন|জানিস|কি|কী|কেন|কবে|কখন|কে|কত|নাকি)$)\\S))';

  const RULES = {
    bn: {
      end: '।',
      asks: words('কি|কী|কেন|কোথায়|কোথাকার|কোথা থেকে|কখন|কবে|কিভাবে|কীভাবে|কেমন|কেমনে|ক্যামনে|ক্যান|কত|কতো|কতটা|কতটুকু|কতক্ষণ|কতদিন|কতজন|কতবার|কতগুলো|কতগুলা|কতদূর|' +
        'কয়টা|কয়টায়|কয়টি|কয়জন|কয়দিন|কয়বার|কে|কারা|কার|কাকে|কাদের|কোন|কোনটা|কোনটি|কোনগুলো|কোনদিকে|কিসের|কীসের|কিসে|কই(?! মাছ)|কিরে|নাকি|তাই না$|ঠিক না$|আছে তো$|আছেন তো$'),
      // "হচ্ছে কি" in mid-sentence and "আর কি" at the end are fillers, not questions.
      states: words('জানি না|জানিনা|বুঝি না|বুঝতে (?:পারছি|পারি|পারতেছি|পারলাম) না|বুঝতেছি না|বুঝছি না|বলতে (?:পারছি|পারি|পারব|পারবো) না|মনে নেই|মনে নাই|জানা (?:নেই|নাই)|(?:জানতে|বুঝতে) চাই|' +
        `কি না|কেন জানি|যদি .* তাহলে(?= (?!.*(?<!${LETTER})(?:${ASKING}|কে|কার|নাকি)(?!${LETTER})).)|কেমন যেন|(?:কে|কি|কী|কেন|কখন|কবে|কোথায়|কাকে|কোন) যেন|কত সুন্দর|আর কি$|আর কী$|যে কোন|কোন .*(?:নেই|নাই|না)$|হচ্ছে কি(?= )(?!.* (?:কি|কী|কেন|কোথায়|কখন|কবে|কে|কত)$)|${TOLD}`),
      joins: opens('কিন্তু|কারণ|এবং|অথবা|যাতে|নাহলে|না হলে|নইলে|তাই(?! না)|তবে|যদিও|বরং|অথচ'),
      shouts: opens('বাহ|আরে বাহ|ওয়াও|সাবাশ|শাবাশ|দারুণ|চমৎকার|অসাধারণ|ইশ|আহা|মাশাআল্লাহ|মাশাল্লাহ|সাবধান|খবরদার|হায় হায়|(?:কী|কি) (?:সুন্দর|দারুণ|চমৎকার|মজা)|অভিনন্দন|শুভ জন্মদিন|শুভ নববর্ষ|শুভ সকাল|(?:ঈদ|রমজান|জুমা) মোবারক'),
      // "How are you" and then the news: two sentences.
      questions: [gap(`(?<=কেমন আছ(?:েন|ো|িস)?(?: ${CALLED})?) (?=(?:আমি|আমরা|একটু|একটা|কি|কী|কোথায়|আজকে) \\S)`)],
      commas: [
        // কিন্তু is also a filler (আমি কিন্তু যাব), so these take a comma only after a finished verb.
        gap(`(?<=${FINISHED}) (?=(?:কিন্তু|কারণ|তাই(?! না)|তবে|যদিও|নাহলে|না হলে|নইলে|অথচ|বরং|যাতে) \\S+ \\S)`),
        gap('(?<=(?:^| )যদি \\S.*[^\\s,]) (?=(?:তাহলে|তবে) \\S)'),
        gap('(?<=(?:^| )যখন \\S.*[^\\s,]) (?=তখন \\S)'),
        gap('(?<=(?:^| )যেহেতু \\S.*[^\\s,]) (?=(?:সেহেতু|তাই) \\S)'),
        gap(`(?<=^(?:হ্যাঁ|জি|জ্বি|আচ্ছা|ঠিক আছে|হ্যালো|আসসালামু আলাইকুম|ওয়ালাইকুম আসসালাম)(?: ${CALLED})?) (?=\\S)(?!কি|(?:তো|${CALLED})(?: |$))`),
        gap(`(?<=^(?:না|${CALLED}|দুঃখিত|সরি|স্যরি|আলহামদুলিল্লাহ)) (?=(?:আমি|আমরা|তুমি|আপনি|আপনারা) \\S)`),
        gap('(?<=^আলহামদুলিল্লাহ) (?=ভালো )'),
      ],
    },
    en: {
      asks: new RegExp(
        '^(?:(?:so|and|but|ok|okay|hey|hi|hello|well|please)\\s+)*(?:' +
        "(?:who|what|where|when|why|how)(?:'s|'re|'d|'ll)\\s|(?:who|whose|whom)\\s|why not\\b|how about\\b|what about\\b|" +
        `(?:why|where|when|what|which|how)\\s+(?:(?!(?:${WHO}|to)\\s)[\\w']+\\s+){0,3}?(?:${BE}|do|have|has|had)\\b|` +
        `(?:${BE})\\s(?!be\\b)|(?:do|don't|have)\\s+(?:i|you|we|they)\\b|(?:has|had|may)\\s+(?:${WHO})\\b|(?:who|what|where|when|why|how)$)` +
        "|\\b(?:isn't it|aren't you|don't you|doesn't it|didn't you|won't you|can you|right\\?)$", 'i'),
      joins: opens('but|because|or|which'),
      shouts: opens('wow|congratulations|congrats|happy birthday|happy new year|well done|great job|hooray|oh my god'),
      commas: [
        new RegExp(`(?<=\\S \\S+) (?=but (?:${WHO}|i'm|i'll|it's|he's|she's|we're|they're|don't)\\b)`, 'gi'),
        new RegExp(`(?<=^(?:yes|yeah|no|ok|okay|well|sorry|thanks)) (?=(?:${WHO}|i'm|i'll|it's|we're)\\b)`, 'gi'),
      ],
    },
    hi: { end: '।', links: 'लेकिन|मगर|क्योंकि', shouts: opens('वाह|शाबाश|बधाई हो|जन्मदिन मुबारक'), asks: words('क्या|क्यों|कहाँ|कहां|कब|कौन|कैसे|कैसा|कैसी|कितना|कितने|कितनी|किसने|किसका|किसे') },
    ne: { end: '।', links: 'तर|किनभने', shouts: opens('वाह|बधाई छ|जन्मदिनको शुभकामना'), asks: words('के|किन|कहाँ|कहिले|कसरी|कति|कुन|कस्तो|कस्तो छ') },
    mr: { links: 'पण|कारण', shouts: opens('वाह|शाब्बास|अभिनंदन'), asks: words('का|काय|कुठे|कधी|कसे|कसा|कशी|किती|कोण|कोणी|कशाला') },
    gu: { links: 'પણ|કારણ કે', shouts: opens('વાહ|શાબાશ|અભિનંદન'), asks: words('શું|કેમ|ક્યાં|ક્યારે|કેવી રીતે|કેટલા|કેટલું|કેટલી|કોણ|કેવું') },
    ta: { shouts: opens('வாழ்த்துக்கள்|அருமை'), asks: words('என்ன|ஏன்|எங்கே|எப்போது|எப்படி|எவ்வளவு|யார்|எத்தனை') },
    te: { shouts: opens('అభినందనలు|శభాష్'), asks: words('ఏమిటి|ఏంటి|ఏం|ఎందుకు|ఎక్కడ|ఎప్పుడు|ఎలా|ఎంత|ఎవరు|ఎన్ని') },
    kn: { shouts: opens('ಅಭಿನಂದನೆಗಳು|ಶಭಾಷ್'), asks: words('ಏನು|ಯಾಕೆ|ಎಲ್ಲಿ|ಯಾವಾಗ|ಹೇಗೆ|ಎಷ್ಟು|ಯಾರು') },
    ml: { shouts: opens('അഭിനന്ദനങ്ങൾ'), asks: words('എന്ത്|എന്താണ്|എന്തിന്|എവിടെ|എപ്പോൾ|എങ്ങനെ|എത്ര|ആരാണ്') },
    si: { asks: words('මොකද|මොකක්ද|ඇයි|කොහෙද|කවදාද|කොහොමද|කීයද|කවුද') },
    ur: { end: '۔', ask: '؟', comma: '،', links: 'لیکن|مگر|کیونکہ', shouts: opens('واہ|شاباش|مبارک ہو|سالگرہ مبارک'), asks: words('کیا|کیوں|کہاں|کب|کون|کیسے|کیسا|کتنا|کتنے|کتنی') },
    ar: { ask: '؟', comma: '،', shouts: opens('مبروك|رائع|أحسنت|عيد مبارك'), asks: opens('هل|ماذا|لماذا|أين|متى|كيف|كم|ما هو|ما هي') },
    fa: { ask: '؟', comma: '،', links: 'اما|ولی', shouts: opens('آفرین|تبریک|تولدت مبارک'), asks: words('آیا|چرا|کجا|کجاست|چگونه|چطور|چند') },
    he: { links: 'אבל', shouts: opens('מזל טוב|כל הכבוד'), asks: opens('מה|למה|איפה|מתי|איך|כמה|מי|האם') },
    es: { open: '¿', openShout: '¡', links: 'pero|aunque', shouts: opens('felicidades|enhorabuena|feliz cumpleaños|qué bien|genial'), asks: opens('qué|cómo|cuándo|dónde|adónde|quién|quiénes|cuál|cuáles|cuánto|cuánta|cuántos|cuántas|por qué|para qué') },
    fr: { links: 'mais', shouts: opens('bravo|félicitations|joyeux anniversaire|génial'), asks: opens('est-ce|qu\'est-ce|pourquoi|comment|où|qui|combien|quel|quelle|quels|quelles') },
    de: { links: 'weil|dass|obwohl', shouts: opens('herzlichen glückwunsch|glückwunsch|alles gute|bravo'), asks: opens('wer|was|wo|wohin|woher|wann|warum|wieso|weshalb|welche|welcher|welches') },
    pt: { links: 'mas', shouts: opens('parabéns|feliz aniversário|que bom'), asks: opens('o que|por que|onde|quem|qual|quais|quanto|quantos|quantas') },
    it: { links: 'ma', shouts: opens('congratulazioni|auguri|tanti auguri|buon compleanno|bravo|brava'), asks: opens('che cosa|cosa|come mai|dove|chi|quale|quali|quanto|quanti|quante') },
    nl: { shouts: opens('gefeliciteerd|goed gedaan'), asks: opens('wie|waar|waarom|hoe|welke|welk') },
    sv: { shouts: opens('grattis|bra jobbat'), asks: opens('vad|varför|var|hur|vem|vilken|vilket|vilka') },
    pl: { links: 'ale|że|ponieważ', shouts: opens('gratulacje|brawo|wszystkiego najlepszego'), asks: opens('czy|kto|gdzie|dlaczego|ile|co|jaki|jaka|jakie') },
    cs: { links: 'ale|že|protože', shouts: opens('gratuluji|gratulace|všechno nejlepší'), asks: opens('co|proč|kde|kdy|jak|kdo|kolik|který|která|které') },
    ro: { links: 'dar', shouts: opens('felicitări|bravo|la mulți ani'), asks: opens('ce|de ce|unde|cum|cine|cât|câte|câți') },
    hu: { links: 'de|hogy|mert', shouts: opens('gratulálok|boldog születésnapot|bravó'), asks: opens('mit|miért|hol|mikor|hogyan|ki|mennyi|hány|melyik') },
    el: { ask: ';', links: 'αλλά', shouts: opens('συγχαρητήρια|μπράβο|χρόνια πολλά'), asks: opens('τι|γιατί|πού|πότε|πώς|ποιος|ποια|ποιο|πόσο|πόσα') },
    ru: { links: 'но|потому что', shouts: opens('поздравляю|с днём рождения|с днем рождения|ура|молодец'), asks: opens('кто|что|где|почему|сколько|зачем|куда|какой|какая|какие') },
    uk: { links: 'але|тому що', shouts: opens('вітаю|з днем народження|ура|молодець'), asks: opens('хто|що|де|чому|скільки|навіщо|куди|чи|який|яка|які') },
    tr: { shouts: opens('tebrikler|aferin|harika|iyi ki doğdun'), asks: words('mı|mi|mu|mü|mısın|misin|musun|müsün|mısınız|misiniz|neden|niçin|nerede|nasıl|kim|kaç') },
    id: { links: 'tetapi|tapi', shouts: opens('selamat ulang tahun|wah|hebat'), asks: opens('apa|apakah|kenapa|mengapa|bagaimana|siapa|berapa|kapan|di mana|adakah') },
    ms: { links: 'tetapi|tapi', shouts: opens('tahniah|syabas|selamat hari jadi'), asks: opens('apa|apakah|kenapa|mengapa|bagaimana|siapa|berapa|bila|di mana|adakah') },
    fil: { links: 'pero', shouts: opens('wow|ang galing|maligayang kaarawan'), asks: words('ba|bakit|saan|kailan|paano|magkano') },
    sw: { links: 'lakini', shouts: opens('hongera'), asks: words('nini|wapi|lini|nani|gani|mbona') },
    vi: { links: 'nhưng', shouts: opens('chúc mừng|tuyệt vời'), asks: closes('không|chưa|à|hả|gì|đâu|nào') },
    ja: { end: '。', ask: '？', comma: '、', shout: '！', shouts: closes('おめでとう|おめでとうございます|すごい|やった'), asks: closes('か|かな') },
    zh: { end: '。', ask: '？', comma: '，', shout: '！', shouts: /^(?:恭喜|生日快[乐樂]|太棒了|加油|新年快[乐樂])/u, asks: /[吗呢嗎]$|什么|什麼|哪里|哪裡|哪儿|多少|怎么|怎麼/u },
    ko: { shouts: words('축하해|축하해요|축하합니다|대박'), asks: closes('까|까요|나요|가요|니') },
  };

  const UNSPACED = ['ja', 'zh', 'th'];
  // Words that always follow a comma. They also undo a full stop when the speaker paused before them.
  for (const rule of Object.values(RULES)) {
    if (!rule.links) continue;
    rule.joins = opens(rule.links);
    rule.commas = [new RegExp(`(?<=\\S \\S+) (?=(?:${nfc(rule.links)}) \\S)`, 'giu')];
  }
  const MARKS = '।۔.,?!;:،؟。，？！…';
  const STARTS_WITH_MARK = new RegExp(`^[${MARKS}、)”/%-]`);
  const ENDS_WITH_MARK = new RegExp(`[${MARKS}、(“/–-]$`);

  // Marks said out loud. A few everyday uses of the same words are left alone.
  // alone: words with another everyday meaning (Spanish coma, French point), so they count only as a whole phrase.
  const SPOKEN = {
    bn: {
      ask: '(?:প্রশ্নবোধক|প্রশ্নসূচক|প্রশ্ন)\\s?(?:চিহ্ন|চিন্হ)|প্রশ্নবোধক|(?:কোয়েশ্চেন|কোয়েশ্চন|কোশ্চেন|কোশ্চান)\\s?মার্ক',
      shout: '(?:বিস্ময়|আশ্চর্য)\\s?(?:বোধক|সূচক)?\\s?(?:চিহ্ন|চিন্হ)',
      comma: '(?<!দাম )(?<!ওজন )(?<!ইনভার্টেড )কমা(?! উচিত| দরকার| শুরু)',
      end: '(?<!আমার )(?<!তার )(?:দাঁড়ি|দাড়ি)(?! কাট| রাখ| শেভ| গোঁফ| ও )|ফুল\\s?স্টপ',
      semicolon: 'সেমি\\s?কোলন', colon: 'কোলন',
      openQuote: '(?:উদ্ধৃতি|উদ্ধৃতি চিহ্ন|কোটেশন|ইনভার্টেড কমা) শুরু', closeQuote: '(?:উদ্ধৃতি|উদ্ধৃতি চিহ্ন|কোটেশন|ইনভার্টেড কমা) শেষ',
      openBracket: '(?:প্রথম )?(?:বন্ধনী|ব্র্যাকেট|ব্রাকেট) শুরু', closeBracket: '(?:প্রথম )?(?:বন্ধনী|ব্র্যাকেট|ব্রাকেট) শেষ',
      dash: 'ড্যাশ', hyphen: 'হাইফেন', dots: 'ডট ডট ডট|তিন ডট', slash: 'স্ল্যাশ|স্লাশ',
    },
    en: {
      ask: 'question mark', shout: 'exclamation (?:mark|point)', comma: 'comma', end: 'full stop|period$', semicolon: 'semi\\s?colon', colon: 'colon',
      openQuote: 'open quotes?', closeQuote: '(?:close|end) quotes?', openBracket: 'open (?:bracket|parenthesis)', closeBracket: 'close (?:bracket|parenthesis)',
      dash: 'em dash', hyphen: 'hyphen', dots: 'dot dot dot|ellipsis', slash: 'forward slash',
    },
    hi: { ask: 'प्रश्न ?(?:चिह्न|चिन्ह)|प्रश्नवाचक (?:चिह्न|चिन्ह)|क्वेश्चन मार्क', shout: 'विस्मयादिबोधक (?:चिह्न|चिन्ह)|विस्मय (?:चिह्न|चिन्ह)|एक्सक्लेमेशन मार्क', comma: 'अल्पविराम|अल्प विराम|कॉमा', end: 'पूर्ण ?विराम|फुल स्टॉप' },
    ne: { ask: 'प्रश्न ?(?:चिह्न|चिन्ह)|प्रश्नवाचक (?:चिह्न|चिन्ह)', shout: '(?:विस्मय|उद्गार) ?(?:चिह्न|चिन्ह)', comma: 'अल्पविराम|अल्प विराम|कमा', end: 'पूर्ण ?विराम' },
    mr: { ask: 'प्रश्न ?(?:चिह्न|चिन्ह)', shout: '(?:उद्गार|उद्गारवाचक) ?(?:चिह्न|चिन्ह)', comma: 'स्वल्पविराम|कॉमा', end: 'पूर्ण ?विराम' },
    gu: { ask: '(?:પ્રશ્ન|પ્રશ્નાર્થ) ?ચિહ્ન', shout: 'ઉદ્ગાર ?ચિહ્ન', comma: 'અલ્પવિરામ|અલ્પ વિરામ', end: 'પૂર્ણ ?વિરામ' },
    ta: { ask: 'கேள்விக்குறி', shout: 'ஆச்சரியக்குறி', comma: 'காற்புள்ளி', end: 'முற்றுப்புள்ளி' },
    te: { ask: 'ప్రశ్నార్థకం', shout: 'ఆశ్చర్యార్థకం', comma: 'కామా', end: 'ఫుల్ స్టాప్' },
    kn: { ask: 'ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ', shout: 'ಆಶ್ಚರ್ಯಸೂಚಕ ಚಿಹ್ನೆ', comma: 'ಅಲ್ಪವಿರಾಮ', end: 'ಪೂರ್ಣ ?ವಿರಾಮ' },
    ml: { ask: 'ചോദ്യചിഹ്നം', shout: 'ആശ്ചര്യചിഹ്നം', end: 'ഫുൾ സ്റ്റോപ്പ്', alone: { comma: 'കോമ' } },
    ur: { ask: 'سوالیہ نشان', shout: 'فجائیہ نشان', comma: 'کوما|کاما', end: 'ختمہ|فل سٹاپ|فل اسٹاپ' },
    ar: { ask: 'علامة استفهام', shout: 'علامة تعجب', comma: 'فاصلة', alone: { end: 'نقطة' } },
    fa: { ask: 'علامت سوال|علامت سؤال', shout: 'علامت تعجب', comma: 'ویرگول|کاما', alone: { end: 'نقطه' } },
    he: { ask: 'סימן שאלה', shout: 'סימן קריאה', comma: 'פסיק', alone: { end: 'נקודה' } },
    es: { ask: 'signo de interrogación', shout: 'signo de (?:exclamación|admiración)', alone: { comma: 'coma', end: 'punto|punto final' } },
    fr: { ask: "point d'interrogation", shout: "point d'exclamation", comma: 'virgule', alone: { end: 'point|point final' } },
    de: { ask: 'fragezeichen', shout: 'ausrufezeichen', comma: 'komma', alone: { end: 'punkt' } },
    pt: { ask: 'ponto de interrogação', shout: 'ponto de exclamação', comma: 'vírgula', alone: { end: 'ponto|ponto final' } },
    it: { ask: 'punto interrogativo', shout: 'punto esclamativo', comma: 'virgola', alone: { end: 'punto' } },
    nl: { ask: 'vraagteken', shout: 'uitroepteken', comma: 'komma', alone: { end: 'punt' } },
    sv: { ask: 'frågetecken', shout: 'utropstecken', comma: 'kommatecken', alone: { comma: 'komma', end: 'punkt' } },
    pl: { ask: 'znak zapytania|pytajnik', shout: 'wykrzyknik', comma: 'przecinek', alone: { end: 'kropka' } },
    cs: { ask: 'otazník', shout: 'vykřičník', alone: { comma: 'čárka', end: 'tečka' } },
    ro: { ask: 'semnul întrebării|semn de întrebare', shout: 'semnul exclamării|semn de exclamare', comma: 'virgulă', alone: { end: 'punct' } },
    hu: { ask: 'kérdőjel', shout: 'felkiáltójel', comma: 'vessző', alone: { end: 'pont' } },
    el: { ask: 'ερωτηματικό', shout: 'θαυμαστικό', alone: { comma: 'κόμμα', end: 'τελεία' } },
    ru: { ask: 'вопросительный знак|знак вопроса', shout: 'восклицательный знак', comma: 'запятая', alone: { end: 'точка' } },
    uk: { ask: 'знак питання|знак запитання', shout: 'знак оклику', alone: { comma: 'кома', end: 'крапка' } },
    tr: { ask: 'soru işareti', shout: 'ünlem işareti', comma: 'virgül', alone: { end: 'nokta' } },
    id: { ask: 'tanda tanya', shout: 'tanda seru', comma: 'tanda koma', alone: { comma: 'koma', end: 'titik' } },
    ms: { ask: 'tanda soal|tanda tanya', shout: 'tanda seru|tanda seruan', comma: 'tanda koma', alone: { comma: 'koma', end: 'titik|noktah' } },
    fil: { ask: 'tandang pananong', shout: 'tandang padamdam', comma: 'kuwit', alone: { end: 'tuldok' } },
    sw: { ask: 'alama ya kuuliza', shout: 'alama ya mshangao', alone: { comma: 'mkato', end: 'nukta' } },
    vi: { ask: 'dấu chấm hỏi|dấu hỏi', shout: 'dấu chấm than', comma: 'dấu phẩy', end: 'dấu chấm(?! hỏi| than)' },
    ja: { ask: 'はてなマーク|クエスチョンマーク|疑問符', shout: 'びっくりマーク|感嘆符', comma: '読点', end: '句点' },
    zh: { ask: '问号|問號', shout: '感叹号|感嘆號|驚嘆號', comma: '逗号|逗號', end: '句号|句號' },
    ko: { ask: '물음표', shout: '느낌표', comma: '쉼표', end: '마침표' },
  };
  // How each mark sits between words.
  const SITS = {
    openQuote: ' “', closeQuote: '” ', openBracket: ' (', closeBracket: ') ', semicolon: '; ', colon: ': ', dash: ' – ', hyphen: '-', dots: '… ', slash: '/',
  };
  const dictated = {}; // Built once per language.

  function dictatedFor(speech) {
    if (dictated[speech]) return dictated[speech];
    const { alone, ...spoken } = SPOKEN[speech] ?? {};
    const rule = RULES[speech] ?? {};
    const tight = UNSPACED.includes(speech);
    const sits = (mark) => SITS[mark] ?? ({ ask: '?', shout: '!', comma: ',', end: '.', ...rule }[mark] + (tight ? '' : ' '));
    const edge = tight ? ['', ''] : [`(?<!${LETTER})`, `(?!${LETTER})`];
    return (dictated[speech] = [
      ...Object.entries(spoken).map(([mark, said]) => [new RegExp(`\\s*${edge[0]}(?:${nfc(said)})${edge[1]}\\s*`, 'giu'), sits(mark)]),
      ...Object.entries(alone ?? {}).map(([mark, said]) => [new RegExp(`^(?:${nfc(said)})$`, 'iu'), sits(mark)]),
    ]);
  }

  const applyDictated = (text, speech) => dictatedFor(speech)
    .reduce((result, [said, mark]) => result.replace(said, mark), text)
    .replace(/([0-9০-৯०-९]) (?:পার্সেন্ট|পারসেন্ট|percent|per cent|परसेंट|प्रतिशत)(?=\s|$)/giu, '$1%')
    .trim();

  // Adds the mark a finished phrase is missing. Returns the phrase and the mark that was added.
  function finish(text, speech) {
    const rule = RULES[speech];
    if (!rule || !text) return [text, ''];
    text = (rule.questions ?? []).reduce((result, end) => result.replace(end, `${rule.ask ?? '?'} `), text);
    text = (rule.commas ?? []).reduce((result, gap) => result.replace(gap, `${rule.comma ?? ','} `), text);
    if (ENDS_WITH_MARK.test(text)) {
      // Spanish also opens a question, so a spoken mark needs its partner.
      const opening = { '?': rule.open, '!': rule.openShout }[text.at(-1)];
      return [opening && text.length > 1 && !text.includes(opening) ? opening + text : text, ''];
    }
    const start = Math.max(...['।', '.', '?', '!'].map((mark) => text.lastIndexOf(`${mark} `))) + 1;
    const sentence = text.slice(start).trim();
    const before = text.slice(0, start) + (start ? ' ' : '');
    // Only a short phrase is a cheer: "অসাধারণ" is, "অসাধারণ একটা কাজ করেছে সে গতকাল" is not.
    if (rule.shouts?.test(sentence) && sentence.split(/\s+/).length <= 4) {
      const shout = rule.shout ?? '!';
      return [before + (rule.openShout ?? '') + sentence + shout, shout];
    }
    if (!rule.asks.test(sentence) || rule.states?.test(sentence)) {
      const end = rule.end ?? '.';
      return [text + end, end];
    }
    const ask = rule.ask ?? '?';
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
    দিব: 'dibo', নিব: 'nibo', জানাব: 'janabo', পাঠাব: 'pathabo', দেখাব: 'dekhabo', বানাব: 'banabo', লাগাব: 'lagabo', চালাব: 'chalabo', ঘুমাব: 'ghumabo',
    আসলে: 'asole', সকলে: 'sokole', বদলে: 'bodole', কেমনে: 'kemne', শুকনো: 'shukno', উচিত: 'uchit', দুঃখ: 'dukkho', জ্বর: 'jor', ঈদ: 'eid', ঈদের: 'eider', ঈদে: 'eide', ইনশাআল্লাহ: 'inshallah',
    মাশাআল্লাহ: 'mashallah', মাশাল্লাহ: 'mashallah', সুবহানাল্লাহ: 'subhanallah', আল্লাহ: 'allah', ভাইয়া: 'bhaiya', মা: 'ma', হ্যাঁ: 'hae', হ্যা: 'hae', না: 'na',
    স্বভাবে: 'shobhabe', প্রভাবে: 'probhabe', পরোটা: 'porota', চিমটা: 'chimta', কিছুটা: 'kichuta', অনেকটা: 'onekta', পুরোটা: 'purota', কোনটা: 'konta', কোনগুলো: 'kongulo',
    সেইটা: 'seita', যেইটা: 'jeita', দুইটা: 'duita', তিনটা: 'tinta', চারটা: 'charta', পাঁচটা: 'pachta', ছয়টা: 'choyta', সাতটা: 'satta', নয়টা: 'noyta', দশটা: 'doshta', কয়টা: 'koyta',
    সেইটার: 'seitar', যেইটার: 'jeitar', কোনটার: 'kontar', কয়টায়: 'koytay', পাঁচটায়: 'pachtay', দশটায়: 'doshtay', প্রতিটা: 'protita', প্রতিটি: 'protiti', ত্রুটি: 'truti', গত: 'goto', 
    আজকের: 'ajker', কালকের: 'kalker', আজকেরটা: 'ajker ta', সবসময়: 'sobsomoy', এসব: 'esob', যেসব: 'jesob', সেসব: 'sesob', ওসব: 'osob', দ্রুত: 'druto', বৈধ: 'boidho', অবৈধ: 'oboidho',
    অন্তত: 'ontoto', সাধারণত: 'sadharonoto', মূলত: 'muloto', প্রধানত: 'prodhanoto', ব্যবসা: 'bebsa', ব্যবসার: 'bebsar', ভাবনা: 'bhabna', খেলনা: 'khelna', ঝরনা: 'jhorna', পুনরায়: 'punoray',
    কেনাকাটা: 'kenakata', কাটাকাটি: 'katakati', হাঁটাহাঁটি: 'hatahati', পরিপাটি: 'poripati', বাহ: 'bah', শাহ: 'shah', আহ: 'ah', ওহ: 'oh', উহ: 'uh',
    লাগল: 'laglo', থাকল: 'thaklo', চলল: 'chollo', পড়ল: 'porlo', বসল: 'boslo', উঠল: 'uthlo', শুনল: 'shunlo', পারল: 'parlo', আনল: 'anlo', জানল: 'janlo', রাখল: 'rakhlo', লিখল: 'likhlo',
    করত: 'korto', বলত: 'bolto', থাকত: 'thakto', দেখত: 'dekhto', যেত: 'jeto', হত: 'hoto', পারত: 'parto', আসত: 'asto', লাগত: 'lagto', জানত: 'janto',
    রহমান: 'rahman', ইউসুফ: 'yusuf', আনোয়ার: 'anwar', মুফতি: 'mufti', হযরত: 'hazrat', বেগম: 'begum', আকবর: 'akbar', শায়খ: 'shaykh', আহমদ: 'ahmad', আখতার: 'akhtar', সালেহ: 'saleh', সুন্নাহ: 'sunnah',
    চৌধুরী: 'chowdhury', চট্টগ্রাম: 'chattogram', চট্টগ্রামে: 'chattograme', সিলেট: 'sylhet', সিলেটে: 'sylhete', খুলনা: 'khulna', বরিশাল: 'barishal', রংপুর: 'rangpur', কুমিল্লা: 'cumilla', গাজীপুর: 'gazipur', ময়মনসিংহ: 'mymensingh',
    নারায়ণগঞ্জ: 'narayanganj', যশোর: 'jessore', নোয়াখালী: 'noakhali', ধানমন্ডি: 'dhanmondi', উত্তরায়: 'uttaray', বনানী: 'banani',
    কালজয়ী: 'kaljoyi', বিজয়ী: 'bijoyi', রচয়িতা: 'rochoyita', চিহ্ন: 'chinho', আরব: 'arob', মানব: 'manob', মানবিক: 'manobik', মানসিক: 'manoshik', নিয়মিত: 'niyomito', প্রয়োজনীয়: 'proyojoniyo', ভারতীয়: 'bharotiyo',
    গোপনীয়তা: 'goponiyota', লক্ষ্য: 'lokkho', সূক্ষ্ম: 'shukkho', উৎস: 'utsho', মাংস: 'mangsho', স্বপ্ন: 'shopno', ব্যাপার: 'bepar', ব্যাপারে: 'bepare', ব্যাপারটা: 'bepar ta', মাথাব্যথা: 'mathabetha', মার্চ: 'march', জুন: 'june', জুলাই: 'july',
    তিনটি: 'tinti', চারটি: 'charti', পাঁচটি: 'pachti', দুইটি: 'duiti', কোনটি: 'konti', আরেকটা: 'arekta', আরেকটি: 'arekti', তিনজন: 'tinjon', চারজন: 'charjon', পাঁচজন: 'pachjon', নব্বই: 'nobboi', একশ: 'eksho',
    ততক্ষণ: 'totokkhon', এতক্ষণ: 'etokkhon', কতক্ষণ: 'kotokkhon', যতক্ষণ: 'jotokkhon', কখনোই: 'kokhonoi', ঠিকমতো: 'thikmoto', ঠিকমত: 'thikmoto', তাহলে: 'tahole', নাহলে: 'nahole', অথবা: 'othoba', তারপর: 'tarpor', তারপরও: 'tarporo', এরপর: 'erpor',
    এজন্যই: 'ejonnoi', সম্ভবত: 'sombhoboto', আসলেই: 'asolei', অবশ্যই: 'obosshoi', নামাজ: 'namaz', রোজা: 'roza', ইফতার: 'iftar', কোরআন: 'quran', কুরআন: 'quran', দোয়া: 'doa', রমজান: 'ramadan', জাযাকাল্লাহ: 'jazakallah', শুভকামনা: 'shubhokamona',
    ক্যামনে: 'kemne', ক্যান: 'ken', প্যারা: 'pera', প্যাঁচ: 'pech', দোস্ত: 'dost',
  }).map(([word, latin]) => [nfc(word), latin]));
  // Endings people type as a separate word: kaj ta, sundor bhabe. Short words keep them: eta, ekta, kibhabe.
  const APART = new RegExp(nfc('^((?:[^ঁ]ঁ?){3,}?)(?<!্)((?:টা|টি|গুলো|গুলা|গুলি|সমূহ)(?:র|য়|কে|তে|রে|ই|ও)?|ভাবেই?|(?<=ো)ও)$'), 'u');
  // এত, কত and the like keep their last vowel in front of another word: kotodin, gotokal.
  const HOW_MUCH = new RegExp(nfc('^(এত|কত|যত|তত|গত)([ক-হ].+)$'), 'u');
  // এক, সব and লোক end on their consonant there: ekjon, sobgulo.
  const ONE_OR_ALL = new RegExp(nfc('^(এক|সব|লোক)([ক-হ].+)$'), 'u');
  // A noun keeps the "o" before its last consonant when it takes an ending: ভিতরে bhitore, এখনো ekhono.
  // ছ, ল, ত and ব before ে are nearly always verbs, which lose it: করছে korche, বলতে bolte. কে and দের are endings themselves.
  const NOUN_ENDING = new RegExp(nfc('(?:(?<!দ)েরও?|(?<![ছলতবক])ে[ইও]?|(?<=ন)ো|(?:তা|(?<!আপ)না)(?:র|য়|কে)?|নীর?|তির?)$'), 'u');
  // Words that say their last "o": নিশ্চিত nishchito, ব্যক্তিগত bektigoto, প্রিয় priyo, এসেছিল esechilo.
  const FINAL_O = new RegExp(nfc('(?:[িৃ]ত|গত|[িী]য়|(?<!মি)ছিল|(?<!লা)হ)$'), 'u');
  const NUKTA = '\u09bc', HASANTA = '\u09cd';
  // English words end on these clusters; Bangla words that end on a cluster keep a final "o".
  const ENGLISH_ENDING = /(?:র্[টডকস]|ন্[টড]|স্[টক]|ক্[টস]|[ফলপ]্ট|ল্ড)$/;

  // Spelling differences that do not change the word.
  const JOINERS = /[\u200c\u200d]/g;
  const fold = (word) => nfc(word).replace(JOINERS, '').replace(/^এ্যা/, 'অ্যা').replace(/ী/g, 'ি').replace(/ূ/g, 'ু').replace(/ণ/g, 'ন').replace(/ঙ্ক/g, 'ংক');
  // Bangla endings an English word can carry, and how each is written once it stands apart.
  const ENDINGS = new Map(Object.entries({
    '': '', 'ে': 'এ', 'েই': 'এই', 'েও': 'এও', 'ের': 'এর', 'েরই': 'এরই', 'েরও': 'এরও', 'য়ে': 'এ', 'য়ের': 'এর', 'েরা': 'রা', 'েদের': 'দের', 'েরটা': 'এরটা',
    ...Object.fromEntries(('এ এর য় র রা দের দেরকে কে কেও তে তেই তেও ও ই টা টাই টাও টার টারও টাকে টাতে টায় টি টির টিকে টিতে ' +
      'গুলো গুলোই গুলোও গুলোর গুলোকে গুলোতে গুলা গুলার গুলাকে গুলি গুলির ভাবে ভাবেই').split(' ').map((ending) => [ending, ending])),
  }).map(([joined, apart]) => [fold(joined), nfc(apart)]));
  // An English word plus an ending can spell a Bangla word: বসে is "sitting", not "boss-এ".
  const BANGLA_FIRST = new Set('বসে বসেই বসেও বসতে বসতেই বসেরও ফির ফিরা ফিতে ফিকে বাগে বিলে টিকে টিকেই টপকে টুকে অনে সরিয়ে সরিয়েই সরিয়েও শিউরে মিসর ওয়ালটার লগে পিলে টেপে কিউই ওনার'.split(' ').map(fold));
  let englishWords;

  function findEnglish(word) {
    englishWords ??= new Map(globalThis.kothaEnglishWords.trim().split(/\s+/).flatMap((entry) => {
      const [english, spellings] = entry.split('=');
      return spellings.split('|').map((spelling) => [fold(spelling), english]);
    }));
    const folded = fold(word);
    if (BANGLA_FIRST.has(folded)) return null;
    for (let end = folded.length; end > 1; end--) {
      const english = englishWords.get(folded.slice(0, end));
      const ending = ENDINGS.get(folded.slice(end));
      if (english && ending !== undefined) return { english, ending };
    }
    return null;
  }

  const BANGLA_WORD = /[\u0980-\u0983\u0985-\u09cd\u09ce\u09d7-\u09e3\u200c\u200d]+/g;
  // কল is also a tap, so it is "call" only next to the verbs people use with a phone.
  const PHRASES = [
    [words('থ্যাংক ইউ|থ্যাঙ্ক ইউ|থ্যাংকিউ'), 'thank you'],
    [words('ই[- ]মেইল'), 'email'],
    [words('টি[- ]শার্ট'), 't-shirt'],
    [words('কল(?= (?:দি|দে|কর|আস|ধর|রিসিভ|ব্যাক))'), 'call'],
    // আদার is also "of ginger", ফেল "throw" and ওকে "to them".
    [words('আদার(?= (?:যা|যে|কিছু|কোন|সব|ল্যা|অপশ|ফিচ))'), 'other'],
    [words('ফেল(?= (?:কর|হ))'), 'fail'],
    [words('ওকে(?= (?:ভাই|স্যার|ঠিক আছে|ফাইন)|[।?!]?$)'), 'OK'],
    [words('নো প্রবলেম'), 'no problem'], [words('গুড লাক'), 'good luck'], [words('অফ কোর্স'), 'of course'], [words('এট লিস্ট|অ্যাট লিস্ট'), 'at least'],
  ].map(([pattern, english]) => [new RegExp(pattern.source, 'giu'), english]);

  // After these words কল is always "call", with or without an ending. কঅল is its entry in the word list.
  const CALL = new RegExp(nfc('(?<=(?:ভিডিও|অডিও|ফোন|মিসড|গ্রুপ) )কল(?=ে|টা|গুলো|\\s|$)'), 'gu');
  const withPhrases = (text) => PHRASES.reduce((result, [pattern, english]) => result.replace(pattern, english), text.replace(CALL, 'কঅল'));

  const mixEnglish = (text) => withPhrases(text).replace(BANGLA_WORD, (word) => {
    const found = findEnglish(word);
    return found ? found.english + (found.ending && `-${found.ending}`) : word;
  });

  function romaniseWord(word) {
    const found = findEnglish(word);
    if (found) {
      const ending = found.ending && romaniseWord(found.ending);
      return found.english + (/^.$/.test(ending) && !'eo'.includes(ending) ? '' : ending && ' ') + ending;
    }
    return spell(word.replace(JOINERS, ''));
  }

  function spell(word) {
    if (COMMON[word]) return COMMON[word];
    const apart = word.match(APART);
    if (apart) return `${spell(apart[1])} ${spell(apart[2])}`;
    const one = word.match(ONE_OR_ALL);
    if (one) return spell(one[1]) + spell(one[2]);
    const howMuch = word.match(HOW_MUCH);
    if (howMuch) return `${spell(howMuch[1])}o${spell(howMuch[2])}`.replace('oo', 'o');
    // Split into syllable parts: a consonant cluster with its vowel, or a vowel alone.
    const units = [];
    const chars = [...word.replace(/^[অএ]্যা/, 'আ').replace('ঃখ', 'ক্খ').replace(/^ব্যবহ/, 'বেবোহ').replace(/^ব্যব/, 'বেবো').replace(/^ব্য(?=[ক-হ])/, 'বে')]; // অ্যা is one short vowel.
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
    const nounVowel = NOUN_ENDING.test(word) ? units.findLastIndex((unit) => unit.letters.length && unit.vowel) - 1 : -1;
    return units.map((unit, i) => {
      const previous = units[i - 1], next = units[i + 1], first = i === 0;
      let sound = cluster(unit.letters, first || previous.letters[0] === 'ং');
      if (!unit.letters.length) return unit.vowel;
      if (unit.vowel !== null) return sound + unit.vowel;
      if (unit.closed || unit.joined) return next && unit.letters[0] === 'ং' && 'কখ'.includes(next.letters[0]) ? 'n' : sound;
      const single = unit.letters.length === 1;
      if (!first && next && !next.letters.length) return sound; // এখনই ekhoni, আরও aro
      if (!next) {
        // Future and "you" verb endings: করব korbo, করছ korcho, খেয়েছ kheyecho.
        const verb = single && previous && ((unit.letters[0] === 'ছ' && previous.vowel === 'e') ||
          ('বছ'.includes(unit.letters[0]) && units.length > 2 && previous.vowel === null && previous.letters.length === 1));
        const adjective = FINAL_O.test(word);
        return sound + (verb || adjective || (!single && !ENGLISH_ENDING.test(word)) ? 'o' : '');
      }
      // The unwritten vowel drops between two spoken syllables: আমরা amra, করছি korchi.
      const previousSpoken = previous && !previous.closed && !previous.dropped;
      const beforeVerbEnding = i === units.length - 2 && 'বছ'.includes(next.letters[0] ?? '-') && next.letters.length === 1 && next.vowel === null && !next.closed;
      if (!first && single && previousSpoken && i !== nounVowel && ((next.letters.length === 1 && next.vowel !== null) || beforeVerbEnding)) {
        unit.dropped = true;
        return sound;
      }
      return `${sound}o`;
    }).join('').replace(/^oy(?=[aei])/, 'w').replace(/chch/g, 'cch').replace(/([aeiou])oy(?=a)/g, '$1w');
  }

  function cluster(letters, first) {
    const key = letters.join('');
    if (key === 'কষ') return first ? 'kh' : 'kkh';
    if (key === 'জঞ') return first ? 'gy' : 'gg';
    if (key === 'ঙগ') return 'ng';
    let sound = '';
    letters.forEach((letter, i) => {
      const before = letters[i - 1];
      const silent = i > 0 && ((letter === 'য' && before !== 'র') || (letter === 'ব' && !'মবলর'.includes(before)));
      if (!silent) sound += CONSONANTS[letter];
      else if (!first && i === 1) sound = sound[0] + sound; // সত্য sotto, বিশ্ব bissho
    });
    return sound;
  }

  const romanise = (text) => withPhrases(nfc(text))
    .replace(BANGLA_WORD, romaniseWord)
    .replace(/[০-৯]/g, (digit) => digit.charCodeAt(0) - 0x09e6)
    .replace(/।/g, '.');

  const capitalise = (text) => text.replace(/^([¿¡"“]?)(\p{Ll})/u, (_all, open, letter) => open + letter.toUpperCase());

  const speechOf = (lang) => lang.split('-')[0];
  const isBanglish = (lang) => lang === 'bn-Latn';
  const inScript = (text, lang) => (isBanglish(lang) ? romanise(text) : speechOf(lang) === 'bn' && lang !== 'bn-Only' ? mixEnglish(text) : text);

  globalThis.kothaWriting = {
    /** The language the browser should listen for. */
    listenFor: (lang) => (isBanglish(lang) || lang === 'bn-Only' ? 'bn-BD' : lang),

    /** Unfinished speech, as shown while the user is still talking. */
    preview(text, lang) {
      return inScript(applyDictated(nfc(text.trim()), speechOf(lang)), lang);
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
      const isMark = STARTS_WITH_MARK.test(phrase) || phrase.startsWith('–');
      // The user paused, then said a mark or carried on with "but": the added full stop was wrong.
      const replace = !!added && before === added && (isMark || !!rule?.joins?.test(phrase));
      if (prose) [phrase, mark] = finish(phrase, speech);
      if (replace && !isMark) phrase = `${rule.comma ?? ','} ${phrase}`;
      phrase = inScript(phrase, lang);
      mark = mark && phrase.at(-1);
      if (prose) {
        if (!before || /[.?!।。\n]/.test(before)) phrase = replace ? phrase : capitalise(phrase);
        phrase = phrase.replace(/([.?!।] )(\p{Ll})/gu, (_all, gap, letter) => gap + letter.toUpperCase());
      }
      const space = before && !/[\s(\[{"'“‘¿¡/-]/.test(before) && !UNSPACED.includes(speech) && !STARTS_WITH_MARK.test(phrase);
      return { text: (space ? ' ' : '') + phrase, mark, replace };
    },
  };
})();
