use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct LanguageOption {
    pub code: &'static str,
    pub name: &'static str,
    pub native_name: &'static str,
    pub region: &'static str,
}

/// 45+ curated world languages + Auto-Detect + Bangla/Banglish modes
/// (covers 100+ languages in Whisper v3 Turbo & Gemini Flash, and 40+ in Free Instant mode).
pub const SUPPORTED_LANGUAGES: &[LanguageOption] = &[
    LanguageOption { code: "auto", name: "Auto-detect (Bangla+English smart mix / 100+ AI)", native_name: "Auto · Smart", region: "Global" },
    // South Asia
    LanguageOption { code: "bn", name: "Bengali + English words (বাংলা + English)", native_name: "বাংলা + EN", region: "South Asia" },
    LanguageOption { code: "bn-Only", name: "Bengali only (শুধু বাংলা শব্দ)", native_name: "শুধু বাংলা", region: "South Asia" },
    LanguageOption { code: "bn-Latn", name: "Banglish (বাংলা কথা, English অক্ষরে)", native_name: "Banglish", region: "South Asia" },
    LanguageOption { code: "en", name: "English", native_name: "English", region: "Global" },
    LanguageOption { code: "hi", name: "Hindi", native_name: "हिन्दी", region: "South Asia" },
    LanguageOption { code: "ur", name: "Urdu", native_name: "اردو", region: "South Asia" },
    LanguageOption { code: "ta", name: "Tamil", native_name: "தமிழ்", region: "South Asia" },
    LanguageOption { code: "te", name: "Telugu", native_name: "తెలుగు", region: "South Asia" },
    LanguageOption { code: "mr", name: "Marathi", native_name: "मराठी", region: "South Asia" },
    LanguageOption { code: "gu", name: "Gujarati", native_name: "ગુજરાતી", region: "South Asia" },
    LanguageOption { code: "kn", name: "Kannada", native_name: "ಕನ್ನಡ", region: "South Asia" },
    LanguageOption { code: "ml", name: "Malayalam", native_name: "മലയാളം", region: "South Asia" },
    LanguageOption { code: "pa", name: "Punjabi", native_name: "ਪੰਜਾਬੀ", region: "South Asia" },
    LanguageOption { code: "ne", name: "Nepali", native_name: "नेपाली", region: "South Asia" },
    LanguageOption { code: "si", name: "Sinhala", native_name: "සිංහල", region: "South Asia" },
    // Global & Europe
    LanguageOption { code: "es", name: "Spanish", native_name: "Español", region: "Europe & Americas" },
    LanguageOption { code: "fr", name: "French", native_name: "Français", region: "Europe & Americas" },
    LanguageOption { code: "de", name: "German", native_name: "Deutsch", region: "Europe & Americas" },
    LanguageOption { code: "pt", name: "Portuguese", native_name: "Português", region: "Europe & Americas" },
    LanguageOption { code: "it", name: "Italian", native_name: "Italiano", region: "Europe & Americas" },
    LanguageOption { code: "nl", name: "Dutch", native_name: "Nederlands", region: "Europe & Americas" },
    LanguageOption { code: "ru", name: "Russian", native_name: "Русский", region: "Europe & Americas" },
    LanguageOption { code: "uk", name: "Ukrainian", native_name: "Українська", region: "Europe & Americas" },
    LanguageOption { code: "pl", name: "Polish", native_name: "Polski", region: "Europe & Americas" },
    LanguageOption { code: "sv", name: "Swedish", native_name: "Svenska", region: "Europe & Americas" },
    LanguageOption { code: "no", name: "Norwegian", native_name: "Norsk", region: "Europe & Americas" },
    LanguageOption { code: "da", name: "Danish", native_name: "Dansk", region: "Europe & Americas" },
    LanguageOption { code: "fi", name: "Finnish", native_name: "Suomi", region: "Europe & Americas" },
    LanguageOption { code: "cs", name: "Czech", native_name: "Čeština", region: "Europe & Americas" },
    LanguageOption { code: "ro", name: "Romanian", native_name: "Română", region: "Europe & Americas" },
    LanguageOption { code: "el", name: "Greek", native_name: "Ελληνικά", region: "Europe & Americas" },
    LanguageOption { code: "hu", name: "Hungarian", native_name: "Magyar", region: "Europe & Americas" },
    // Middle East & Africa
    LanguageOption { code: "ar", name: "Arabic", native_name: "العربية", region: "Middle East & Africa" },
    LanguageOption { code: "tr", name: "Turkish", native_name: "Türkçe", region: "Middle East & Africa" },
    LanguageOption { code: "fa", name: "Persian (Farsi)", native_name: "فارسی", region: "Middle East & Africa" },
    LanguageOption { code: "he", name: "Hebrew", native_name: "עברית", region: "Middle East & Africa" },
    LanguageOption { code: "sw", name: "Swahili", native_name: "Kiswahili", region: "Middle East & Africa" },
    // East & Southeast Asia
    LanguageOption { code: "zh", name: "Chinese (Mandarin)", native_name: "中文", region: "East & SE Asia" },
    LanguageOption { code: "ja", name: "Japanese", native_name: "日本語", region: "East & SE Asia" },
    LanguageOption { code: "ko", name: "Korean", native_name: "한국어", region: "East & SE Asia" },
    LanguageOption { code: "id", name: "Indonesian", native_name: "Bahasa Indonesia", region: "East & SE Asia" },
    LanguageOption { code: "ms", name: "Malay", native_name: "Bahasa Melayu", region: "East & SE Asia" },
    LanguageOption { code: "vi", name: "Vietnamese", native_name: "Tiếng Việt", region: "East & SE Asia" },
    LanguageOption { code: "th", name: "Thai", native_name: "ไทย", region: "East & SE Asia" },
    LanguageOption { code: "tl", name: "Filipino (Tagalog)", native_name: "Tagalog", region: "East & SE Asia" },
    LanguageOption { code: "my", name: "Burmese", native_name: "မြန်မာဘာသာ", region: "East & SE Asia" },
];

pub fn language_label(code: &str) -> String {
    SUPPORTED_LANGUAGES
        .iter()
        .find(|l| l.code == code)
        .map(|l| l.native_name.to_string())
        .unwrap_or_else(|| code.to_uppercase())
}

pub fn language_full_name(code: &str) -> &'static str {
    SUPPORTED_LANGUAGES
        .iter()
        .find(|l| l.code == code)
        .map(|l| l.name)
        .unwrap_or("Auto-detect (preserve spoken language)")
}

/// Maps language codes to Whisper ISO-639-1 hints (returns None for auto-detect).
pub fn whisper_iso_code(code: &str) -> Option<&'static str> {
    match code {
        "auto" | "" => None,
        "bn" | "bn-Only" | "bn-Latn" => Some("bn"),
        other => SUPPORTED_LANGUAGES
            .iter()
            .find(|l| l.code == other)
            .map(|l| l.code),
    }
}

/// Maps language codes to BCP-47 locales for Chrome/Edge Web Speech API (zero-API-key mode).
/// When dictation language is "auto", respects `ui_lang` so global users automatically dictate in
/// their preferred language (e.g. English for US/UK, Bangla for BD/IN, Spanish for ES, etc.).
pub fn language_bcp47_with_ui(code: &str, ui_lang: &str) -> &'static str {
    if code == "auto" {
        return match ui_lang {
            "bn" => "bn-BD",
            "hi" => "hi-IN",
            "es" => "es-ES",
            "fr" => "fr-FR",
            "de" => "de-DE",
            "ar" => "ar-SA",
            "zh" => "zh-CN",
            "ja" => "ja-JP",
            "pt" => "pt-BR",
            "id" => "id-ID",
            "en" => "en-US",
            _ => "en-US",
        };
    }
    language_bcp47(code)
}

/// Maps language codes to BCP-47 locales for Chrome/Edge Web Speech API (zero-API-key mode).
pub fn language_bcp47(code: &str) -> &'static str {
    match code {
        "auto" | "bn" | "bn-Only" | "bn-Latn" => "bn-BD",
        "en" => "en-US",
        "hi" => "hi-IN",
        "ur" => "ur-PK",
        "ta" => "ta-IN",
        "te" => "te-IN",
        "mr" => "mr-IN",
        "gu" => "gu-IN",
        "kn" => "kn-IN",
        "ml" => "ml-IN",
        "pa" => "pa-Guru-IN",
        "ne" => "ne-NP",
        "si" => "si-LK",
        "es" => "es-ES",
        "fr" => "fr-FR",
        "de" => "de-DE",
        "pt" => "pt-BR",
        "it" => "it-IT",
        "nl" => "nl-NL",
        "ru" => "ru-RU",
        "uk" => "uk-UA",
        "pl" => "pl-PL",
        "sv" => "sv-SE",
        "no" => "nb-NO",
        "da" => "da-DK",
        "fi" => "fi-FI",
        "cs" => "cs-CZ",
        "ro" => "ro-RO",
        "el" => "el-GR",
        "hu" => "hu-HU",
        "ar" => "ar-SA",
        "tr" => "tr-TR",
        "fa" => "fa-IR",
        "he" => "he-IL",
        "sw" => "sw-KE",
        "zh" => "zh-CN",
        "ja" => "ja-JP",
        "ko" => "ko-KR",
        "id" => "id-ID",
        "ms" => "ms-MY",
        "vi" => "vi-VN",
        "th" => "th-TH",
        "tl" => "fil-PH",
        "my" => "my-MM",
        _ => "en-US",
    }
}
