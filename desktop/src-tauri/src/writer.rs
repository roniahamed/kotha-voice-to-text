use regex::Regex;
use std::collections::{HashMap, HashSet};
use std::sync::OnceLock;
use std::time::{Duration, Instant};

const RAW_ENGLISH_WORDS: &str = include_str!("../data/english_words.txt");

/// Canonicalizes Bangla look-alike sequences and decomposed nukta forms (ড়, ঢ়, য়).
pub fn normalize_bangla(text: &str) -> String {
    text.replace("ড\u{09BC}", "\u{09DC}")
        .replace("ঢ\u{09BC}", "\u{09DD}")
        .replace("য\u{09BC}", "\u{09DF}")
        .replace("ব\u{09BC}", "র")
}

/// Folds minor Bangla spelling variations so English-in-Bangla lookup hits reliably.
fn fold_bangla(word: &str) -> String {
    let n = normalize_bangla(word)
        .replace(['\u{200C}', '\u{200D}'], "")
        .replace('ী', "ি")
        .replace('ূ', "ু")
        .replace('ণ', "ন")
        .replace("ঙ্ক", "ংক");
    if let Some(rest) = n.strip_prefix("এ্যা") {
        format!("অ্যা{rest}")
    } else {
        n
    }
}

fn english_map() -> &'static HashMap<String, String> {
    static MAP: OnceLock<HashMap<String, String>> = OnceLock::new();
    MAP.get_or_init(|| {
        let mut map = HashMap::with_capacity(6000);
        for token in RAW_ENGLISH_WORDS.split_whitespace() {
            if let Some((eng, spellings)) = token.split_once('=') {
                for sp in spellings.split('|') {
                    let key = fold_bangla(sp);
                    if !key.is_empty() {
                        map.entry(key).or_insert_with(|| eng.to_string());
                    }
                }
            }
        }
        map
    })
}

fn endings_map() -> &'static HashMap<String, String> {
    static MAP: OnceLock<HashMap<String, String>> = OnceLock::new();
    MAP.get_or_init(|| {
        let mut m = HashMap::new();
        let joined = [
            ("", ""),
            ("ে", "এ"),
            ("েই", "এই"),
            ("েও", "এও"),
            ("ের", "এর"),
            ("েরই", "এরই"),
            ("েরও", "এরও"),
            ("য়ে", "এ"),
            ("য়ের", "এর"),
            ("েরা", "রা"),
            ("েদের", "দের"),
            ("েরটা", "এরটা"),
        ];
        for (k, v) in joined {
            m.insert(fold_bangla(k), normalize_bangla(v));
        }
        let apart = "এ এর য় র রা দের দেরকে কে কেও তে তেই তেও ও ই টা টাই টাও টার টারও টাকে টাতে টায় টি টির টিকে টিতে গুলো গুলোই গুলোও গুলোর গুলোকে গুলোতে গুলা গুলার গুলাকে গুলি গুলির ভাবে ভাবেই";
        for e in apart.split_whitespace() {
            m.insert(fold_bangla(e), normalize_bangla(e));
        }
        m
    })
}

fn bangla_first_set() -> &'static HashSet<String> {
    static SET: OnceLock<HashSet<String>> = OnceLock::new();
    SET.get_or_init(|| {
        "বসে বসেই বসেও বসতে বসতেই বসেরও ফির ফিরা ফিতে ফিকে বাগে বিলে টিকে টিকেই টপকে টুকে অনে সরিয়ে সরিয়েই সরিয়েও শিউরে মিসর ওয়ালটার লগে পিলে টেপে কিউই ওনার"
            .split_whitespace()
            .map(fold_bangla)
            .collect()
    })
}

fn find_english(word: &str) -> Option<(String, String)> {
    let folded = fold_bangla(word);
    if bangla_first_set().contains(&folded) {
        return None;
    }
    let dict = english_map();
    let endings = endings_map();

    // Walk char boundaries from longest stem down to 2 chars
    let boundaries: Vec<usize> = folded
        .char_indices()
        .map(|(i, _)| i)
        .chain(std::iter::once(folded.len()))
        .collect();

    for &end in boundaries.iter().rev() {
        if end == 0 {
            break;
        }
        let stem = &folded[..end];
        if stem.chars().count() < 2 {
            break;
        }
        if let Some(english) = dict.get(stem) {
            let tail = &folded[end..];
            if let Some(ending) = endings.get(tail) {
                return Some((english.clone(), ending.clone()));
            }
        }
    }
    None
}

fn is_bangla_word_char(c: char) -> bool {
    matches!(c, '\u{0980}'..='\u{0983}' | '\u{0985}'..='\u{09CD}' | '\u{09CE}' | '\u{09D7}'..='\u{09E3}' | '\u{200C}' | '\u{200D}')
}

/// Converts spoken English words & multi-word tech phrases written in Bangla script back into English.
pub fn mix_english_in_bangla(input: &str) -> String {
    let mut text = normalize_bangla(input);

    // Multi-word English phrases that speech recognition splits into multiple Bangla tokens
    let phrases: &[(&str, &str)] = &[
        ("ডব্লিউ পি এম", "WPM"),
        ("ডব্লিউপিএম", "WPM"),
        ("ইউ আই ইউ এক্স", "UI/UX"),
        ("ইউআই ইউএক্স", "UI/UX"),
        ("ইউ আই", "UI"),
        ("ইউ এক্স", "UX"),
        ("এ পি আই", "API"),
        ("অল্টার স্পেস", "Alt+Space"),
        ("অল্ট স্পেস", "Alt+Space"),
        ("লাইট ওয়েট", "lightweight"),
        ("লাইট ওয়েট", "lightweight"),
        ("ওভার অল", "overall"),
        ("অটো পেস্ট", "auto-paste"),
        ("থ্যাংক ইউ", "thank you"),
        ("থ্যাঙ্ক ইউ", "thank you"),
        ("থ্যাংকিউ", "thank you"),
        ("ই-মেইল", "email"),
        ("ই মেইল", "email"),
        ("টি-শার্ট", "t-shirt"),
        ("টি শার্ট", "t-shirt"),
        ("নো প্রবলেম", "no problem"),
        ("গুড লাক", "good luck"),
        ("অফ কোর্স", "of course"),
        ("এট লিস্ট", "at least"),
        ("অ্যাট লিস্ট", "at least"),
        ("অটো ল্যাঙ্গুয়েজ", "auto language"),
        ("অটো ল্যাংগুয়েজ", "auto language"),
        ("ক্রোম এক্সটেনশন", "Chrome extension"),
        ("ভয়েস কমান্ড", "voice command"),
        ("ভয়েস কমান্ড", "voice command"),
        ("গিট হাব", "GitHub"),
        ("গিটহাব", "GitHub"),
        ("রিলিজ নোট", "release note"),
        ("সফটনোভি", "SoftNove"),
        ("সফটনোভ", "SoftNove"),
        ("বিল্ড", "build"),
    ];
    for (from, to) in phrases {
        if text.contains(from) {
            text = text.replace(from, to);
        }
    }

    // Replace individual Bangla-script English words while preserving punctuation & Bangla suffixes
    let mut out = String::with_capacity(text.len());
    let mut word_buf = String::new();

    let flush_word = |buf: &mut String, dest: &mut String| {
        if buf.is_empty() {
            return;
        }
        if let Some((eng, ending)) = find_english(buf) {
            dest.push_str(&eng);
            if !ending.is_empty() {
                dest.push('-');
                dest.push_str(&ending);
            }
        } else {
            dest.push_str(buf);
        }
        buf.clear();
    };

    for ch in text.chars() {
        if is_bangla_word_char(ch) {
            word_buf.push(ch);
        } else {
            flush_word(&mut word_buf, &mut out);
            out.push(ch);
        }
    }
    flush_word(&mut word_buf, &mut out);
    out
}

/// Basic phonetic Bangla -> Banglish (Latin script) romaniser for `bn-Latn` mode.
pub fn romanise_bangla(input: &str) -> String {
    let text = mix_english_in_bangla(input);
    let mut out = String::with_capacity(text.len());
    let mut word = String::new();

    let flush = |w: &mut String, dest: &mut String| {
        if w.is_empty() {
            return;
        }
        dest.push_str(&romanise_word(w));
        w.clear();
    };

    for ch in text.chars() {
        if is_bangla_word_char(ch) {
            word.push(ch);
        } else {
            flush(&mut word, &mut out);
            match ch {
                '০'..='৯' => out.push(char::from(b'0' + (ch as u32 - '০' as u32) as u8)),
                '।' => out.push('.'),
                other => out.push(other),
            }
        }
    }
    flush(&mut word, &mut out);
    out
}

fn romanise_word(word: &str) -> String {
    let clean = normalize_bangla(word).replace(['\u{200C}', '\u{200D}'], "");
    match clean.as_str() {
        "আমি" => return "ami".into(),
        "তুমি" => return "tumi".into(),
        "আপনি" => return "apni".into(),
        "আমরা" => return "amra".into(),
        "ভালো" | "ভাল" => return "bhalo".into(),
        "কেমন" => return "kemon".into(),
        "আছো" | "আছ" => return "acho".into(),
        "আছেন" => return "achen".into(),
        "আছি" => return "achi".into(),
        "কেন" => return "keno".into(),
        "যেন" => return "jeno".into(),
        "এখন" => return "ekhon".into(),
        "কিন্তু" => return "kintu".into(),
        "কারণ" => return "karon".into(),
        "এবং" => return "ebong".into(),
        "হ্যাঁ" => return "hae".into(),
        "না" => return "na".into(),
        "কি" | "কী" => return "ki".into(),
        "কোথায়" => return "kothay".into(),
        "কখন" => return "kokhon".into(),
        "কিভাবে" | "কীভাবে" => return "kibhabe".into(),
        "সমস্যা" => return "somossa".into(),
        "কথা" => return "kotha".into(),
        _ => {}
    }

    let chars: Vec<char> = clean.chars().collect();
    let mut out = String::new();
    let mut i = 0;
    while i < chars.len() {
        let ch = chars[i];
        let next = chars.get(i + 1).copied();
        let next2 = chars.get(i + 2).copied();

        let vowel = match ch {
            'অ' => Some("o"),
            'আ' => Some("a"),
            'ই' | 'ঈ' => Some("i"),
            'উ' | 'ঊ' => Some("u"),
            'ঋ' => Some("ri"),
            'এ' => Some("e"),
            'ঐ' => Some("oi"),
            'ও' => Some("o"),
            'ঔ' => Some("ou"),
            _ => None,
        };
        if let Some(v) = vowel {
            out.push_str(v);
            i += 1;
            continue;
        }

        let cons = match ch {
            'ক' => Some("k"),
            'খ' => Some("kh"),
            'গ' => Some("g"),
            'ঘ' => Some("gh"),
            'ঙ' | 'ং' => Some("ng"),
            'চ' | 'ছ' => Some("ch"),
            'জ' | 'য' => Some("j"),
            'ঝ' => Some("jh"),
            'ঞ' | 'ন' | 'ণ' => Some("n"),
            'ট' | 'ত' | 'ৎ' => Some("t"),
            'ঠ' | 'থ' => Some("th"),
            'ড' | 'দ' => Some("d"),
            'ঢ' | 'ধ' => Some("dh"),
            'প' => Some("p"),
            'ফ' => Some("f"),
            'ব' => Some("b"),
            'ভ' => Some("bh"),
            'ম' => Some("m"),
            'র' | '\u{09DC}' => Some("r"),
            '\u{09DD}' => Some("rh"),
            'ল' => Some("l"),
            'শ' | 'ষ' => Some("sh"),
            'স' => Some("s"),
            'হ' => Some("h"),
            '\u{09DF}' => Some("y"),
            'ঃ' | 'ঁ' => Some(""),
            _ => None,
        };

        if let Some(c_str) = cons {
            out.push_str(c_str);
            if next == Some('\u{09CD}') {
                // Hasanta conjunct
                i += 2;
                continue;
            }
            if let Some(sign) = next.and_then(sign_to_latin) {
                out.push_str(sign);
                i += 2;
                continue;
            }
            // Add inherent 'o' in mid-word positions before another consonant
            if next.is_some() && next != Some('ং') && next != Some('ৎ') && next2.is_some() {
                if !matches!(ch, 'ং' | 'ৎ' | 'ঃ' | 'ঁ') {
                    out.push('o');
                }
            }
            i += 1;
            continue;
        }

        if let Some(sign) = sign_to_latin(ch) {
            out.push_str(sign);
        } else {
            out.push(ch);
        }
        i += 1;
    }
    out
}

fn sign_to_latin(c: char) -> Option<&'static str> {
    match c {
        'া' => Some("a"),
        'ি' | 'ী' => Some("i"),
        'ু' | 'ূ' => Some("u"),
        'ৃ' => Some("ri"),
        'ে' => Some("e"),
        'ৈ' => Some("oi"),
        'ো' => Some("o"),
        'ৌ' => Some("ou"),
        _ => None,
    }
}

fn starts_with_mark(s: &str) -> bool {
    matches!(
        s.chars().next(),
        Some('।' | '۔' | '.' | ',' | '?' | '!' | ';' | ':' | '،' | '؟' | '。' | '，' | '？' | '！' | '…' | '、' | ')' | '”' | '/' | '%' | '-' | '–')
    )
}

fn ends_with_mark(s: &str) -> bool {
    matches!(
        s.chars().last(),
        Some('।' | '۔' | '.' | ',' | '?' | '!' | ';' | ':' | '،' | '؟' | '。' | '，' | '？' | '！' | '…' | '、' | '(' | '“' | '/' | '–' | '-')
    )
}

fn ends_with_sentence_end(c: char) -> bool {
    matches!(c, '।' | '.' | '?' | '!' | '。' | '\n')
}

fn is_unspaced_lang(lang_base: &str) -> bool {
    matches!(lang_base, "ja" | "zh" | "th")
}

fn speech_base(lang: &str) -> &str {
    match lang {
        "auto" | "bn" | "bn-Only" | "bn-Latn" => "bn",
        other => other.split('-').next().unwrap_or("en"),
    }
}

fn detect_script_base(text: &str, configured_lang: &str) -> &'static str {
    let mut bangla_chars = 0usize;
    let mut latin_chars = 0usize;
    for c in text.chars() {
        if matches!(c, '\u{0980}'..='\u{09FF}') {
            bangla_chars += 1;
        } else if c.is_ascii_alphabetic() {
            latin_chars += 1;
        }
    }
    if bangla_chars > 0 {
        return "bn";
    }
    if latin_chars > 0 && (configured_lang == "auto" || configured_lang == "en" || configured_lang == "bn-Latn") {
        return "en";
    }
    match speech_base(configured_lang) {
        "bn" => "bn",
        "hi" => "hi",
        "ne" => "ne",
        "ur" => "ur",
        "ar" => "ar",
        "ja" => "ja",
        "zh" => "zh",
        _ => "en",
    }
}

/// Inserts natural Bangla/English internal commas & sentence boundaries before final mark detection.
fn insert_internal_commas(text: &str, lang_base: &str) -> String {
    let mut out = text.to_string();

    if lang_base == "bn" {
        // Split greetings/confirmations at start of phrase: "হ্যাঁ আমি যাব" -> "হ্যাঁ, আমি যাব"
        static BN_OPENERS: OnceLock<Regex> = OnceLock::new();
        let re_open = BN_OPENERS.get_or_init(|| {
            Regex::new(r"^(হ্যাঁ|জি|জ্বি|আচ্ছা|ঠিক আছে|হ্যালো|আসসালামু আলাইকুম|ওয়ালাইকুম আসসালাম|দুঃখিত|সরি|স্যরি|আলহামদুলিল্লাহ) (\S+)").unwrap()
        });
        out = re_open.replace(&out, "$1, $2").to_string();

        // Insert comma before strong Bangla clause joiners when preceded by at least 2 words
        static BN_CLAUSES: OnceLock<Regex> = OnceLock::new();
        let re_clause = BN_CLAUSES.get_or_init(|| {
            Regex::new(r"(\S+ \S+[^,\s।?!]) (কিন্তু|কারণ|তবে|যদিও|নাহলে|না হলে|নইলে|অথচ|বরং|তাহলে|তখন) (\S+)").unwrap()
        });
        out = re_clause.replace_all(&out, "$1, $2 $3").to_string();
    } else if lang_base == "en" {
        static EN_OPENERS: OnceLock<Regex> = OnceLock::new();
        let re_open = EN_OPENERS.get_or_init(|| {
            Regex::new(r"(?i)^(yes|yeah|no|ok|okay|well|sorry|thanks|hello|hi) (i|you|we|they|he|she|it|this|that|please|let's)\b").unwrap()
        });
        out = re_open.replace(&out, "$1, $2").to_string();

        static EN_BUT: OnceLock<Regex> = OnceLock::new();
        let re_but = EN_BUT.get_or_init(|| {
            Regex::new(r"(?i)(\S+ \S+[^,\s.?!]) (but|however) (i|you|we|they|he|she|it|this|that|there)\b").unwrap()
        });
        out = re_but.replace_all(&out, "$1, $2 $3").to_string();
    }

    out
}

fn is_joining_start(phrase: &str, lang_base: &str) -> bool {
    let first = phrase.split_whitespace().next().unwrap_or("");
    let lower = first.to_lowercase();
    match lang_base {
        "bn" => matches!(
            first,
            "কিন্তু" | "কারণ" | "এবং" | "অথবা" | "যাতে" | "নাহলে" | "নইলে" | "তাই" | "তবে" | "যদিও" | "বরং" | "অথচ" | "আর"
        ),
        "en" => matches!(lower.as_str(), "but" | "because" | "or" | "and" | "which" | "although"),
        _ => false,
    }
}

fn is_bangla_question(sentence: &str) -> bool {
    // Statements & conditionals that contain question words inside indirect clauses
    static BN_NON_Q: OnceLock<Regex> = OnceLock::new();
    let non_q = BN_NON_Q.get_or_init(|| {
        Regex::new(r"(জানি না|জানিনা|বুঝি না|বুঝতে (?:পারছি|পারি|পারতেছি|পারলাম) না|বুঝতেছি না|বুঝছি না|বলতে (?:পারছি|পারি|পারব|পারবো) না|মনে নেই|মনে নাই|জানা নেই|জানা নাই|জানতে চাই|বুঝতে চাই|কি না|কিনা|কেন জানি|কেমন যেন|কত সুন্দর|আর কি$|আর কী$|যে কোন|যদি .*তাহলে|যত .*তত|যখনই |যেমন |যে সময়|যে সময়|দেখো$|দেখুন$|বলো$|বলুন$|জানাও$|চেক করো$|ফিক্স করো$|ঠিক কর$|ঠিক করো$|হতো$|চাচ্ছি$)").unwrap()
    });
    if non_q.is_match(sentence) {
        return false;
    }

    static BN_Q: OnceLock<Regex> = OnceLock::new();
    let q = BN_Q.get_or_init(|| {
        Regex::new(r"(^|\s)(কি|কী|কেন|কোথায়|কোথায়|কোথা থেকে|কখন|কবে|কিভাবে|কীভাবে|কেমন|কেমনে|কত|কতো|কতটা|কতটুকু|কতক্ষণ|কতদিন|কতগুলো|কয়টা|কয়টা|কে|কারা|কার|কাকে|কাদের|কোনটা|কোনটি|কোনগুলো|কিসের|কীসের|নাকি|তাই না|ঠিক না)($|\s)").unwrap()
    });
    q.is_match(sentence)
}

fn is_english_question(sentence: &str) -> bool {
    static EN_Q: OnceLock<Regex> = OnceLock::new();
    let q = EN_Q.get_or_init(|| {
        Regex::new(r"(?i)^(?:(?:so|and|but|ok|okay|hey|hi|hello|well|please)\s+)*(?:(?:who|what|where|when|why|how)(?:'s|'re|'d|'ll)?\s+|(?:is|are|am|was|were|do|does|did|can|could|will|would|should|have|has|had|may)\s+(?:i|you|he|she|it|we|they|this|that|there|your|my|our)\b)|\b(?:isn't it|aren't you|don't you|doesn't it|can you|right)\s*$").unwrap()
    });
    q.is_match(sentence)
}

fn is_bangla_exclamation(sentence: &str) -> bool {
    let words = sentence.split_whitespace().count();
    if words > 4 {
        return false;
    }
    static BN_SHOUT: OnceLock<Regex> = OnceLock::new();
    let re = BN_SHOUT.get_or_init(|| {
        Regex::new(r"^(বাহ|আরে বাহ|ওয়াও|সাবাশ|শাবাশ|দারুণ|চমৎকার|অসাধারণ|মাশাআল্লাহ|মাশাল্লাহ|সাবধান|অভিনন্দন|শুভ জন্মদিন|শুভ নববর্ষ|শুভ সকাল|ঈদ মোবারক)").unwrap()
    });
    re.is_match(sentence)
}

fn is_english_exclamation(sentence: &str) -> bool {
    let words = sentence.split_whitespace().count();
    if words > 4 {
        return false;
    }
    static EN_SHOUT: OnceLock<Regex> = OnceLock::new();
    let re = EN_SHOUT.get_or_init(|| {
        Regex::new(r"(?i)^(wow|congratulations|congrats|happy birthday|happy new year|well done|great job|awesome|bravo)\b").unwrap()
    });
    re.is_match(sentence)
}

fn finish_punctuation(text: &str, lang_base: &str) -> (String, String) {
    if text.is_empty() {
        return (String::new(), String::new());
    }
    let with_commas = insert_internal_commas(text, lang_base);
    if ends_with_mark(&with_commas) {
        return (with_commas, String::new());
    }

    // Do not drop an auto-danda on a stray 1-word connector/filler fragment (e.g. "Like", "এবং", "তবে")
    let trimmed = with_commas.trim();
    let word_count = trimmed.split_whitespace().count();
    if word_count == 1 {
        let lower = trimmed.to_lowercase();
        let is_short_fragment = matches!(
            lower.as_str(),
            "like" | "and" | "but" | "so" | "or" | "also" | "well" | "um"
        ) || matches!(
            trimmed,
            "এবং" | "কিন্তু" | "তবে" | "আর" | "কারণ" | "তাই" | "যেমন" | "আবার" | "যখন" | "যদি" | "তাহলে"
        );
        if is_short_fragment {
            return (with_commas, String::new());
        }
    }

    let last_sentence = with_commas
        .rsplit(['।', '.', '?', '!'])
        .next()
        .unwrap_or(&with_commas)
        .trim();

    let mark = match lang_base {
        "bn" => {
            if is_bangla_exclamation(last_sentence) {
                "!"
            } else if is_bangla_question(last_sentence) {
                "?"
            } else {
                "।"
            }
        }
        "hi" | "ne" => "।",
        "ur" => "۔",
        "ja" | "zh" => "。",
        _ => {
            if is_english_exclamation(last_sentence) {
                "!"
            } else if is_english_question(last_sentence) {
                "?"
            } else {
                "."
            }
        }
    };

    (format!("{with_commas}{mark}"), mark.to_string())
}

fn capitalize_first_letter(s: &str) -> String {
    let mut chars = s.chars();
    match chars.next() {
        None => String::new(),
        Some(first) if first.is_lowercase() => {
            let mut out = first.to_uppercase().to_string();
            out.push_str(chars.as_str());
            out
        }
        Some(_) => s.to_string(),
    }
}

fn capitalize_after_sentence_end(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    let mut cap_next = false;
    let mut prev_mark = false;
    for ch in s.chars() {
        if cap_next && ch.is_alphabetic() {
            out.extend(ch.to_uppercase());
            cap_next = false;
            prev_mark = false;
            continue;
        }
        if prev_mark && ch == ' ' {
            cap_next = true;
            prev_mark = false;
            out.push(ch);
            continue;
        }
        prev_mark = matches!(ch, '.' | '?' | '!' | '।');
        if !ch.is_whitespace() {
            cap_next = false;
        }
        out.push(ch);
    }
    out
}

/// Stateful streaming writer for continuous live dictation (port of Kotha's writer.js + writing.js).
/// - Holds back sentence-ending punctuation (`।`, `.`, `?`, `!`) until a pause or stop so joining clauses get `, ` instead!
/// - Always guarantees clean spacing between consecutive phrases (never glues words together!).
/// - Suppresses back-to-back duplicate transcripts from browser recognition restarts.
#[derive(Debug, Default)]
pub struct StreamingWriter {
    before: Option<char>,
    held_mark: String,
    last_raw: String,
    last_raw_at: Option<Instant>,
    last_typed_at: Option<Instant>,
}

impl StreamingWriter {
    pub fn new() -> Self {
        Self::default()
    }

    /// Starts a new dictation session. Keeps the last typed char for 25s so toggling Alt+Space
    /// off & on in the same text box still inserts a clean leading space (`গেছে। আরো`).
    pub fn begin_session(&mut self) {
        self.held_mark.clear();
        self.last_raw.clear();
        self.last_raw_at = None;
        let recent = self
            .last_typed_at
            .map(|t| t.elapsed() < Duration::from_secs(25))
            .unwrap_or(false);
        if !recent {
            self.before = None;
        }
    }

    #[allow(dead_code)]
    pub fn reset(&mut self) {
        self.before = None;
        self.held_mark.clear();
        self.last_raw.clear();
        self.last_raw_at = None;
        self.last_typed_at = None;
    }

    /// Formats a preview (interim) string for display in the floating pill.
    pub fn format_preview(text: &str, lang: &str, mix_english: bool) -> String {
        let trimmed = normalize_bangla(text.trim());
        if trimmed.is_empty() {
            return String::new();
        }
        apply_script_mode(&trimmed, lang, mix_english)
    }

    /// Processes a finalized phrase and returns the exact text delta to type at the cursor right now.
    /// The trailing sentence mark (if auto-added) is held until `flush_pause()` or next phrase.
    pub fn push_phrase(
        &mut self,
        cleaned_phrase: &str,
        lang: &str,
        auto_punctuation: bool,
        mix_english: bool,
    ) -> String {
        let mut normalized = normalize_bangla(cleaned_phrase.trim());
        if normalized.is_empty() {
            return String::new();
        }

        // Deduplicate immediate exact or overlapping prefix repeats caused by Web Speech cycle boundaries
        if !self.last_raw.is_empty() {
            if let Some(t) = self.last_raw_at {
                if t.elapsed() < Duration::from_millis(3800) {
                    if self.last_raw == normalized || self.last_raw.starts_with(&normalized) {
                        return String::new();
                    }
                    let prev_words = self.last_raw.split_whitespace().count();
                    let prefix_with_space = format!("{} ", self.last_raw);
                    if prev_words >= 2 && normalized.starts_with(&prefix_with_space) {
                        let full = normalized.clone();
                        normalized = normalized[prefix_with_space.len()..].trim().to_string();
                        self.last_raw = full;
                        self.last_raw_at = Some(Instant::now());
                        if normalized.is_empty() {
                            return String::new();
                        }
                    } else {
                        self.last_raw = normalized.clone();
                        self.last_raw_at = Some(Instant::now());
                    }
                } else {
                    self.last_raw = normalized.clone();
                    self.last_raw_at = Some(Instant::now());
                }
            }
        } else {
            self.last_raw = normalized.clone();
            self.last_raw_at = Some(Instant::now());
        }

        let effective_base = detect_script_base(&normalized, lang);
        let effective_before = self.held_mark.chars().last().or(self.before);
        let is_mark = starts_with_mark(&normalized);

        // Only replace a held full-stop/danda (`।` / `.`) with a comma — never corrupt `?` or `!`!
        let held_is_period = matches!(self.held_mark.as_str(), "।" | "." | "۔" | "。");
        let replace_held = !self.held_mark.is_empty()
            && (is_mark || (held_is_period && is_joining_start(&normalized, effective_base)));

        let (mut phrase, mut new_mark) = if auto_punctuation {
            finish_punctuation(&normalized, effective_base)
        } else {
            (normalized, String::new())
        };

        if replace_held && !is_mark {
            let comma = match effective_base {
                "ur" | "ar" | "fa" => "،",
                "ja" => "、",
                "zh" => "，",
                _ => ",",
            };
            phrase = format!("{comma} {phrase}");
        }

        phrase = apply_script_mode(&phrase, lang, mix_english);
        if !new_mark.is_empty() {
            // Re-read the final character after script conversion (e.g. '।' -> '.' in Banglish)
            new_mark = phrase
                .chars()
                .last()
                .map(|c| c.to_string())
                .unwrap_or_default();
        }

        if auto_punctuation {
            let start_of_sentence = effective_before.map_or(true, ends_with_sentence_end);
            if start_of_sentence && !replace_held {
                phrase = capitalize_first_letter(&phrase);
            }
            phrase = capitalize_after_sentence_end(&phrase);
        }

        // Compute leading space so consecutive phrases NEVER glue together!
        let needs_space = match effective_before {
            Some(prev) => {
                !prev.is_whitespace()
                    && !matches!(prev, '(' | '[' | '{' | '"' | '\'' | '“' | '‘' | '/' | '-')
                    && !is_unspaced_lang(effective_base)
                    && !starts_with_mark(&phrase)
            }
            None => false,
        };

        let body = if !new_mark.is_empty() && phrase.ends_with(&new_mark) {
            &phrase[..phrase.len() - new_mark.len()]
        } else {
            phrase.as_str()
        };

        let mut out = String::new();
        if !replace_held && !self.held_mark.is_empty() {
            out.push_str(&self.held_mark);
        }
        if needs_space {
            out.push(' ');
        }
        out.push_str(body);

        self.held_mark = new_mark;
        if let Some(last_ch) = out.chars().last() {
            self.before = Some(last_ch);
            self.last_typed_at = Some(Instant::now());
        }

        out
    }

    /// Flushes any held sentence-ending punctuation (`।`, `.`, `?`, `!`) when the user pauses or stops.
    pub fn flush_pause(&mut self) -> String {
        if self.held_mark.is_empty() {
            return String::new();
        }
        let mark = std::mem::take(&mut self.held_mark);
        if let Some(last_ch) = mark.chars().last() {
            self.before = Some(last_ch);
            self.last_typed_at = Some(Instant::now());
        }
        mark
    }
}

fn apply_script_mode(text: &str, lang: &str, mix_english: bool) -> String {
    if lang == "bn-Latn" {
        return romanise_bangla(text);
    }
    if lang == "bn-Only" {
        return text.to_string();
    }
    if mix_english && (lang == "auto" || lang == "bn") {
        return mix_english_in_bangla(text);
    }
    text.to_string()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn converts_english_words_inside_bangla_with_suffixes() {
        let input = "লিনাক্সে টেস্ট কর উইন্ডোজে সেটআপ করো এবং রেসপন্সিভ আর এভারেজ ডব্লিউ পি এম ঠিক করো";
        let out = mix_english_in_bangla(input);
        assert!(out.contains("Linux-এ"), "got: {out}");
        assert!(out.contains("test"), "got: {out}");
        assert!(out.contains("Windows-এ"), "got: {out}");
        assert!(out.contains("setup"), "got: {out}");
        assert!(out.contains("responsive"), "got: {out}");
        assert!(out.contains("average"), "got: {out}");
        assert!(out.contains("WPM"), "got: {out}");
    }

    #[test]
    fn adds_auto_danda_spaces_and_commas_across_streaming_phrases() {
        let mut w = StreamingWriter::new();
        let p1 = w.push_phrase("ভালোই কাজ করে", "auto", true, true);
        assert_eq!(p1, "ভালোই কাজ করে"); // '।' held back temporarily

        // Speaker continues immediately with "তবে" -> held '।' turns into ", "
        let p2 = w.push_phrase("তবে এখন অনেক সমস্যা আছে", "auto", true, true);
        assert_eq!(p2, ", তবে এখন অনেক সমস্যা আছে");

        // Speaker starts a new sentence -> held '।' emitted + space before next phrase!
        let p3 = w.push_phrase("সমস্যাগুলো ফিক্স করতে হবে", "auto", true, true);
        assert_eq!(p3, "। সমস্যাগুলো fix করতে হবে");

        // Speaker pauses -> final '।' flushed!
        let end = w.flush_pause();
        assert_eq!(end, "।");

        let full = format!("{p1}{p2}{p3}{end}");
        assert_eq!(
            full,
            "ভালোই কাজ করে, তবে এখন অনেক সমস্যা আছে। সমস্যাগুলো fix করতে হবে।"
        );
    }

    #[test]
    fn detects_real_questions_and_avoids_false_questions() {
        let mut w = StreamingWriter::new();
        let q = w.push_phrase("তুমি কেমন আছো", "bn", true, true);
        let q_end = w.flush_pause();
        assert_eq!(format!("{q}{q_end}"), "তুমি কেমন আছো?");

        let s = w.push_phrase("কেন লিখতেছে না আমি জানি না", "bn", true, true);
        let s_end = w.flush_pause();
        assert!(s_end == "।", "expected danda for statement, got {s}{s_end}");
    }

    #[test]
    fn suppresses_back_to_back_duplicates() {
        let mut w = StreamingWriter::new();
        let first = w.push_phrase("সবকিছু সুন্দরভাবে বোঝা যায়", "bn", true, true);
        let dup = w.push_phrase("সবকিছু সুন্দরভাবে বোঝা যায়", "bn", true, true);
        let ext = w.push_phrase("সবকিছু সুন্দরভাবে বোঝা যায় এবং দ্রুত কাজ করে", "bn", true, true);
        assert!(!first.is_empty());
        assert!(dup.is_empty());
        assert_eq!(ext, ", এবং দ্রুত কাজ করে");
    }

    #[test]
    fn supports_banglish_romanisation() {
        let mut w = StreamingWriter::new();
        let p = w.push_phrase("আমি ভালো আছি", "bn-Latn", true, true);
        let end = w.flush_pause();
        assert_eq!(format!("{p}{end}"), "Ami bhalo achi.");
    }

    #[test]
    fn handles_real_user_feedback_multi_chunk_stream() {
        let mut w = StreamingWriter::new();
        let chunks = [
            "ভালোই কাজ করে",
            "তবে এখন অনেক সমস্যা আছে",
            "সমস্যাগুলো ফিক্স করতে হবে",
            "এভারেজ ডব্লিউ পি এম ২২ থাকতেছে",
            "কেন লিখতেছে না আমি জানি না",
            "লিনাক্সে টেস্ট কর এবং উইন্ডোজে সেটআপ করো",
            "ইউ আই ইউ এক্স আপডেট করো",
        ];
        let mut output = String::new();
        for c in chunks {
            output.push_str(&w.push_phrase(c, "auto", true, true));
        }
        output.push_str(&w.flush_pause());
        println!("STREAM_DEMO_OUT: {output}");
        assert!(output.contains("ভালোই কাজ করে, তবে এখন অনেক সমস্যা আছে। সমস্যাগুলো fix করতে হবে।"));
        assert!(output.contains("Average WPM"));
        assert!(output.contains("Linux-এ test"));
        assert!(output.contains("Windows-এ setup"));
        assert!(output.contains("UI/UX update"));
        assert!(output.ends_with('।'));
        assert!(!output.contains("আছেসমস্যাগুলো"));
    }
}
