use crate::config::KothaConfig;
use crate::writer::normalize_bangla;
use regex::Regex;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum VoiceCommand {
    None,
    StopDictation,
    OpenKotha,
    SendNow,
    UndoLast,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum WakeAction {
    None,
    /// Start writing right away; `trailing_text` holds any words spoken right after the wake phrase.
    StartDictation { trailing_text: String },
    /// Open the Kotha window directly from standby.
    OpenKotha,
}

const WAKE_OPEN_APP_TRIGGERS: &[&str] = &[
    "কথা অ্যাপ ওপেন",
    "কথা অ্যাপ খোলো",
    "কথা অ্যাপ খোল",
    "অ্যাপ ওপেন করো",
    "অ্যাপ ওপেন কর",
    "অ্যাপ খোলো",
    "open kotha app",
    "show kotha",
    "show kotha app",
];

// Longest phrases first so "হেই কথা ওপেন" matches before "হেই কথা"
const WAKE_START_TRIGGERS: &[&str] = &[
    "হেই কথা ওপেন করো",
    "হে কথা ওপেন করো",
    "হেই কথা ওপেন কর",
    "হে কথা ওপেন কর",
    "হেই কথা ওপেন",
    "হে কথা ওপেন",
    "হেই কথা open",
    "হে কথা open",
    "হেই কথা চালু করো",
    "হে কথা চালু করো",
    "হেই কথা চালু",
    "হে কথা চালু",
    "হেই কথা অন করো",
    "হে কথা অন করো",
    "হেই কথা অন",
    "হে কথা অন",
    "হেই কথা on",
    "হে কথা on",
    "হেই কথা শুরু করো",
    "হে কথা শুরু করো",
    "হেই কথা শুরু",
    "হে কথা শুরু",
    "হেই কথা start",
    "হে কথা start",
    "কথা ওপেন করো",
    "কথা ওপেন কর",
    "কথা ওপেন",
    "কথা open",
    "কথা চালু করো",
    "কথা চালু কর",
    "কথা চালু",
    "কথা অন করো",
    "কথা অন কর",
    "কথা অন",
    "কথা ওন",
    "কথা অণ",
    "কথা on",
    "কথা শুরু করো",
    "কথা শুরু কর",
    "কথা শুরু",
    "কথা স্টার্ট",
    "কথা start",
    "লেখা অন করো",
    "লেখা অন কর",
    "লেখা অন",
    "লেখা on",
    "লেখা open",
    "লেখা চালু করো",
    "লেখা চালু",
    "লেখা শুরু করো",
    "লেখা শুরু",
    "হ্যালো কথা",
    "হেই কথা",
    "হে কথা",
    "hey kotha open",
    "hey kotha start",
    "hey kotha on",
    "turn on kotha",
    "start dictation",
    "start kotha",
    "kotha start",
    "kotha open",
    "kotha on",
    "hello kotha",
    "hey kotha",
];

fn trim_edge_punct(s: &str) -> &str {
    s.trim_matches(|c: char| c.is_ascii_punctuation() || c == '।' || c == '،' || c.is_whitespace())
}

fn is_cmd_boundary(c: char) -> bool {
    c.is_whitespace() || c.is_ascii_punctuation() || c == '।' || c == '،'
}

/// Checks whether `text` equals `trig` or ends with `trig` preceded by a word/punctuation boundary,
/// ignoring trailing punctuation/spaces. Returns the remaining text before the trigger if matched.
fn strip_trailing_trigger(text: &str, trig: &str) -> Option<String> {
    let t_lower = text.to_lowercase();
    let clean_end = t_lower
        .trim_end_matches(|c: char| c.is_ascii_punctuation() || c == '।' || c == '،' || c == ' ');
    if !clean_end.ends_with(trig) {
        return None;
    }
    let pos = clean_end.len() - trig.len();
    let boundary_ok = pos == 0
        || clean_end[..pos]
            .chars()
            .last()
            .map(is_cmd_boundary)
            .unwrap_or(true);
    if !boundary_ok {
        return None;
    }
    let cut = if text.is_char_boundary(pos) && text[..pos].to_lowercase().len() == pos {
        pos
    } else {
        // Fallback for rare Unicode case-fold byte-length shifts
        let prefix_chars = clean_end[..pos].chars().count();
        text.char_indices()
            .nth(prefix_chars)
            .map(|(i, _)| i)
            .unwrap_or(text.len())
    };
    Some(
        text[..cut]
            .trim_end_matches(|c: char| c == ',' || c == ' ' || c == '।' || c == '،')
            .to_string(),
    )
}

/// Detects hands-free Wake Word triggers while Kotha is in Standby mode.
/// Works on both interim and final speech so wakeup feels instant (< 300ms).
pub fn detect_wake_command(input: &str) -> WakeAction {
    let normalized = normalize_bangla(input.trim());
    if normalized.is_empty() {
        return WakeAction::None;
    }
    let lower = normalized.to_lowercase();
    let cleaned = trim_edge_punct(&lower);

    for trig in WAKE_OPEN_APP_TRIGGERS {
        if cleaned == *trig || cleaned.ends_with(&format!(" {trig}")) || cleaned.starts_with(&format!("{trig} ")) {
            return WakeAction::OpenKotha;
        }
    }

    for trig in WAKE_START_TRIGGERS {
        if cleaned == *trig {
            return WakeAction::StartDictation {
                trailing_text: String::new(),
            };
        }
        if let Some(pos) = lower.find(trig) {
            let before_ok = pos == 0
                || lower[..pos]
                    .chars()
                    .last()
                    .map(|c| c.is_whitespace() || c.is_ascii_punctuation() || c == '।')
                    .unwrap_or(true);
            let after_idx = pos + trig.len();
            let after_ok = after_idx >= lower.len()
                || lower[after_idx..]
                    .chars()
                    .next()
                    .map(|c| c.is_whitespace() || c.is_ascii_punctuation() || c == '।')
                    .unwrap_or(true);
            if before_ok && after_ok {
                let tail = normalized
                    .get(after_idx..)
                    .map(trim_edge_punct)
                    .unwrap_or("")
                    .to_string();
                return WakeAction::StartDictation {
                    trailing_text: tail,
                };
            }
        }
    }

    WakeAction::None
}

/// Strips a leading wake phrase from the very first Final utterance right after interim wakeup,
/// ensuring "হে কথা" / "কথা অন" / "Hey Kotha" is never accidentally typed into the user's text box.
pub fn strip_leading_wake_phrase(input: &str) -> String {
    match detect_wake_command(input) {
        WakeAction::StartDictation { trailing_text } => trailing_text,
        WakeAction::OpenKotha => String::new(),
        WakeAction::None => input.to_string(),
    }
}

pub struct RuleResult {
    pub text: String,
    pub should_press_enter: bool,
    pub command: VoiceCommand,
    pub fillers_removed: u64,
    pub hallucination_filtered: bool,
}

const WHISPER_HALLUCINATIONS: &[&str] = &[
    "thank you for watching",
    "thanks for watching",
    "subtitles by",
    "amara.org",
    "mbc 뉴스",
    "subscribe to my channel",
    "please subscribe",
    "you",
    "thank you.",
    "bye.",
    "সাবস্ক্রাইব করুন",
    "ধন্যবাদ দেখার জন্য",
];

/// Runs ultra-fast (< 1 ms), zero-API, deterministic rules in Rust:
/// 1. Whisper Hallucination Guard
/// 2. Voice Snippets (exact / trimmed trigger expansion)
/// 3. Send / Press Enter voice trigger
/// 4. Spoken Punctuation (Bangla + English)
/// 5. Zero-LLM Filler Word Removal (when raw/basic mode or fallback)
/// 6. Custom Word Replacement Rules
pub fn apply_rules(input: &str, cfg: &KothaConfig, run_filler_filter: bool) -> RuleResult {
    let trimmed = normalize_bangla(input.trim());
    if trimmed.is_empty() {
        return RuleResult {
            text: String::new(),
            should_press_enter: false,
            command: VoiceCommand::None,
            fillers_removed: 0,
            hallucination_filtered: false,
        };
    }

    // 1. Whisper hallucination guard (for very short / empty audio artifacts)
    let lower = trimmed.to_lowercase();
    let stripped_punct = lower.trim_matches(|c: char| c.is_ascii_punctuation() || c == '।');
    if WHISPER_HALLUCINATIONS
        .iter()
        .any(|h| lower == *h || stripped_punct == h.trim_matches('.'))
    {
        return RuleResult {
            text: String::new(),
            should_press_enter: false,
            command: VoiceCommand::None,
            fillers_removed: 0,
            hallucination_filtered: true,
        };
    }

    // 2. Voice Snippets (exact match ignoring trailing punctuation)
    for snippet in &cfg.snippets {
        let trig = normalize_bangla(snippet.trigger.trim()).to_lowercase();
        if !trig.is_empty() && (lower == trig || stripped_punct == trig) {
            return RuleResult {
                text: snippet.expansion.clone(),
                should_press_enter: false,
                command: VoiceCommand::None,
                fillers_removed: 0,
                hallucination_filtered: false,
            };
        }
    }

    let mut text = trimmed;
    let mut should_press_enter = false;
    let mut command = VoiceCommand::None;
    let mut fillers_removed: u64 = 0;

    // 3a. Interactive Voice Commands (Bangla + English + common Google Speech mishearings)
    if cfg.voice_commands_enabled {
        let command_table: &[(&[&str], VoiceCommand)] = &[
            (
                &[
                    "হেই কথা স্টপ",
                    "হে কথা স্টপ",
                    "হেই কথা stop",
                    "হে কথা stop",
                    "হেই কথা অফ করো",
                    "হে কথা অফ করো",
                    "হেই কথা অফ",
                    "হে কথা অফ",
                    "হেই কথা off",
                    "হে কথা off",
                    "কথা স্টপ",
                    "কথা স্টোপ",
                    "কথা স্টক",
                    "কথা stop",
                    "কথা stock",
                    "কথা বন্ধ করো",
                    "কথা বন্ধ কর",
                    "কথা বন্ধ",
                    "কথা অফ করো",
                    "কথা অফ কর",
                    "কথা অফ",
                    "কথা অপ",
                    "কথা ওফ",
                    "কথা off",
                    "কথা of",
                    "লেখা স্টপ",
                    "লেখা stop",
                    "লেখা অফ করো",
                    "লেখা অফ কর",
                    "লেখা অফ",
                    "লেখা off",
                    "লেখা বন্ধ করো",
                    "লেখা বন্ধ কর",
                    "লেখা বন্ধ",
                    "কথা থামো",
                    "থামো কথা",
                    "hey kotha stop",
                    "hey kotha off",
                    "turn off kotha",
                    "kotha stop",
                    "kotha stock",
                    "kotha off",
                    "kotha of",
                    "stop kotha",
                    "stop dictation",
                    "stop writing",
                ],
                VoiceCommand::StopDictation,
            ),
            (
                &[
                    "কথা অ্যাপ ওপেন",
                    "কথা অ্যাপ খোলো",
                    "কথা অ্যাপ খোল",
                    "অ্যাপ ওপেন করো",
                    "অ্যাপ খোলো",
                    "হেই কথা ওপেন",
                    "হে কথা ওপেন",
                    "হেই কথা open",
                    "হে কথা open",
                    "কথা ওপেন",
                    "কথা open",
                    "কথা খোলো",
                    "কথা খোল",
                    "open kotha app",
                    "hey kotha open",
                    "kotha open",
                    "open kotha",
                    "show kotha",
                ],
                VoiceCommand::OpenKotha,
            ),
            (
                &[
                    "আনডু করো",
                    "আনডু কর",
                    "শেষটা মুছো",
                    "মুছে ফেলো",
                    "undo last",
                    "undo that",
                    "delete last",
                ],
                VoiceCommand::UndoLast,
            ),
        ];

        'cmd_loop: for (triggers, cmd) in command_table {
            for trig in *triggers {
                if let Some(remaining) = strip_trailing_trigger(&text, trig) {
                    text = remaining;
                    command = *cmd;
                    break 'cmd_loop;
                }
            }
        }
    }

    // 3b. Spoken "Send now / Enter now / সেন্ড নাও / সেন্ট নাও / ইন্টার নাউ" trigger
    if cfg.auto_send_trigger || cfg.voice_commands_enabled {
        let triggers = [
            "send now",
            "sent now",
            "enter now",
            "press enter",
            "hit enter",
            "hit send",
            "submit now",
            "সেন্ড নাও",
            "সেন্ড নাউ",
            "সেন্ট নাও",
            "সেন্ট নাউ",
            "সেন্ড করে দাও",
            "সেন্ট করে দাও",
            "সেন্ড করো",
            "সেন্ড কর",
            "সেন্ট করো",
            "সেন্ট কর",
            "ইন্টার নাও",
            "ইন্টার নাউ",
            "এন্টার নাও",
            "এন্টার নাউ",
            "এন্টার দাও",
            "ইন্টার দাও",
            "এন্টার করো",
            "এন্টার কর",
            "ইন্টার করো",
            "এন্টার চাপো",
            "ইন্টার চাপো",
            "পাঠিয়ে দাও",
            "পাঠাও",
        ];
        for trig in triggers {
            if let Some(remaining) = strip_trailing_trigger(&text, trig) {
                text = remaining;
                should_press_enter = true;
                if command == VoiceCommand::None {
                    command = VoiceCommand::SendNow;
                }
                break;
            }
        }
    }

    // 4. Spoken Punctuation (Bangla + English)
    let punct_rules = [
        (" নতুন প্যারাগ্রাফ", "\n\n"),
        (" new paragraph", "\n\n"),
        (" নতুন লাইন", "\n"),
        (" new line", "\n"),
        (" প্রশ্নবোধক চিহ্ন", "?"),
        (" প্রশ্নবোধক", "?"),
        (" কোয়েশ্চেন মার্ক", "?"),
        (" কোশ্চেন মার্ক", "?"),
        (" question mark", "?"),
        (" বিস্ময়বোধক চিহ্ন", "!"),
        (" exclamation mark", "!"),
        (" দাঁড়ি", "।"),
        (" দাড়ি", "।"),
        (" ফুল স্টপ", "।"),
        (" full stop", "."),
        (" সেমিকোলন", "; "),
        (" semi colon", "; "),
        (" কোলন", ": "),
        (" কমা", ","),
        (" comma", ","),
    ];
    for (spoken, symbol) in punct_rules {
        if let Ok(re) = Regex::new(&format!("(?i){}", regex::escape(spoken))) {
            text = re.replace_all(&text, symbol).to_string();
        }
    }

    // Percent sign normalization ("50 পার্সেন্ট" -> "50%")
    if let Ok(re_pct) = Regex::new(r"(?i)([0-9০-৯]+)\s+(?:পার্সেন্ট|পারসেন্ট|percent|per cent)\b") {
        text = re_pct.replace_all(&text, "$1%").to_string();
    }

    // 5. Lightweight Zero-LLM Filler Filter (Bangla + English)
    if run_filler_filter {
        let filler_patterns = [
            r"(?i)\b(um+|uh+|erm+|hmm+)\b[,\s]*",
            r"(?i)\b(you know|like,)\s+",
            r"(^|\s)(উম+|আহ+|ইয়ে|আচ্ছা আচ্ছা|মানে মানে)[,\s]+",
        ];
        for pat in filler_patterns {
            if let Ok(re) = Regex::new(pat) {
                let count = re.find_iter(&text).count() as u64;
                if count > 0 {
                    fillers_removed += count;
                    text = re.replace_all(&text, " ").to_string();
                }
            }
        }
    }

    // 6. Custom Deterministic Word Replacement Rules (also works on inline snippets)
    for rule in &cfg.replacements {
        let from = normalize_bangla(rule.from.trim());
        if from.is_empty() {
            continue;
        }
        if let Ok(re) = Regex::new(&format!("(?i){}", regex::escape(&from))) {
            text = re.replace_all(&text, rule.to.as_str()).to_string();
        }
    }

    // Normalize stray multi-spaces while keeping intentional newlines
    if let Ok(re) = Regex::new(r"[ \t]{2,}") {
        text = re.replace_all(&text, " ").to_string();
    }
    text = text.trim().to_string();

    RuleResult {
        text,
        should_press_enter,
        command,
        fillers_removed,
        hallucination_filtered: false,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn filters_hallucinations() {
        let cfg = KothaConfig::default();
        let res = apply_rules("Thank you for watching.", &cfg, true);
        assert!(res.hallucination_filtered);
        assert!(res.text.is_empty());
    }

    #[test]
    fn expands_snippets_and_replacements() {
        let cfg = KothaConfig::default();
        let snip = apply_rules("আমার ইমেইল।", &cfg, false);
        assert_eq!(snip.text, "hello@softnove.com");

        let rep = apply_rules("আমি সফটনোভ ও বইমিক্স ব্যবহার করি সেন্ড করো", &cfg, false);
        assert_eq!(rep.text, "আমি SoftNove ও BoiMix ব্যবহার করি");
        assert!(rep.should_press_enter);
    }

    #[test]
    fn removes_fillers_and_applies_spoken_punctuation() {
        let cfg = KothaConfig::default();
        let res = apply_rules("um uh আমি ভালো আছি নতুন লাইন তুমি কেমন আছো প্রশ্নবোধক", &cfg, true);
        assert!(res.fillers_removed >= 1);
        assert!(res.text.contains('\n'));
        assert!(res.text.ends_with('?'));
    }

    #[test]
    fn detects_interactive_voice_commands() {
        let cfg = KothaConfig::default();

        let stop = apply_rules("আজকের কাজ শেষ কথা স্টপ", &cfg, false);
        assert_eq!(stop.command, VoiceCommand::StopDictation);
        assert_eq!(stop.text, "আজকের কাজ শেষ");

        let open = apply_rules("হেই কথা ওপেন", &cfg, false);
        assert_eq!(open.command, VoiceCommand::OpenKotha);
        assert!(open.text.is_empty());

        let send = apply_rules("send now", &cfg, false);
        assert_eq!(send.command, VoiceCommand::SendNow);
        assert!(send.should_press_enter);
        assert!(send.text.is_empty());

        let undo = apply_rules("মুছে ফেলো", &cfg, false);
        assert_eq!(undo.command, VoiceCommand::UndoLast);
        assert!(undo.text.is_empty());

        let off_bn = apply_rules("কাজটা হয়ে গেছে কথা অফ", &cfg, false);
        assert_eq!(off_bn.command, VoiceCommand::StopDictation);
        assert_eq!(off_bn.text, "কাজটা হয়ে গেছে");

        let off_en = apply_rules("kotha off", &cfg, false);
        assert_eq!(off_en.command, VoiceCommand::StopDictation);
        assert!(off_en.text.is_empty());

        // Real-world Google Speech Bangla mishearings
        let stop_stock = apply_rules("আপডেটটা নিয়ে আসো। কথা stock।", &cfg, false);
        assert_eq!(stop_stock.command, VoiceCommand::StopDictation);
        assert_eq!(stop_stock.text, "আপডেটটা নিয়ে আসো");

        let stop_stock_bn = apply_rules("কথা স্টক", &cfg, false);
        assert_eq!(stop_stock_bn.command, VoiceCommand::StopDictation);
        assert!(stop_stock_bn.text.is_empty());

        let send_misheard = apply_rules("হ্যালো সেন্ট নাও।", &cfg, false);
        assert_eq!(send_misheard.command, VoiceCommand::SendNow);
        assert!(send_misheard.should_press_enter);
        assert_eq!(send_misheard.text, "হ্যালো");

        let enter_misheard = apply_rules("ইন্টার নাউ।", &cfg, false);
        assert_eq!(enter_misheard.command, VoiceCommand::SendNow);
        assert!(enter_misheard.should_press_enter);
        assert!(enter_misheard.text.is_empty());
    }

    #[test]
    fn detects_hands_free_wake_word_triggers() {
        assert_eq!(
            detect_wake_command("হে কথা"),
            WakeAction::StartDictation { trailing_text: String::new() }
        );
        assert_eq!(
            detect_wake_command("কথা অন আজকের মিটিং পাঁচটায়"),
            WakeAction::StartDictation { trailing_text: "আজকের মিটিং পাঁচটায়".to_string() }
        );
        assert_eq!(
            detect_wake_command("Hey Kotha open"),
            WakeAction::StartDictation { trailing_text: String::new() }
        );
        assert_eq!(
            detect_wake_command("কথা অ্যাপ ওপেন"),
            WakeAction::OpenKotha
        );
        assert_eq!(detect_wake_command("আজকে অনেক বৃষ্টি হচ্ছে"), WakeAction::None);
        assert_eq!(strip_leading_wake_phrase("হে কথা কেমন আছেন"), "কেমন আছেন");
        assert_eq!(strip_leading_wake_phrase("কথা অন"), "");
    }

    #[test]
    fn benchmarks_rules_latency() {
        let cfg = KothaConfig::default();
        let sample = "um uh আমি সফটনোভ ও বইমিক্স ব্যবহার করি নতুন লাইন তুমি কেমন আছো প্রশ্নবোধক সেন্ড করো";
        let start = std::time::Instant::now();
        for _ in 0..500 {
            let out = apply_rules(sample, &cfg, true);
            assert!(out.should_press_enter);
        }
        let elapsed_us = start.elapsed().as_micros();
        let avg_us = elapsed_us as f64 / 500.0;
        println!("RULES_BENCH: 500 runs in {} us (avg {:.1} us/call)", elapsed_us, avg_us);
        assert!(avg_us < 5000.0);
    }
}
