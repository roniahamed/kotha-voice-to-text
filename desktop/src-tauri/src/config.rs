use chrono::Local;
use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;

fn default_favorite_languages() -> Vec<String> {
    vec!["auto".to_string(), "bn".to_string(), "en".to_string()]
}

fn default_true() -> bool {
    true
}

fn default_typing_mode() -> String {
    "smart".to_string()
}

fn default_ui_language() -> String {
    "auto".to_string()
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ReplacementRule {
    pub from: String,
    pub to: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct VoiceSnippet {
    pub trigger: String,
    pub expansion: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AppProfile {
    pub app_pattern: String,
    pub language: String,
    pub style: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct HistoryEntry {
    pub id: String,
    pub timestamp: String,
    pub raw_text: String,
    pub final_text: String,
    pub language: String,
    pub active_app: String,
    pub provider: String,
    pub duration_ms: u64,
    pub word_count: usize,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
#[serde(rename_all = "camelCase")]
pub struct DictationStats {
    pub total_words: u64,
    pub total_sessions: u64,
    pub total_audio_ms: u64,
    pub current_streak_days: u32,
    pub longest_streak_days: u32,
    pub last_active_date: String,
    pub fillers_removed: u64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct KothaConfig {
    /// "free_browser" (default zero-API-key) | "groq" | "gemini" | "softnove_proxy"
    pub provider: String,
    pub groq_api_key: String,
    pub gemini_api_key: String,
    pub softnove_proxy_url: String,
    pub softnove_auth_token: String,

    /// "auto" (100+ languages & mixed) | "bn" | "bn-Latn" | "bn-Only" | any ISO-639-1 code
    pub language: String,
    /// Quick-switch cycle list for Alt+Shift+L hotkey
    #[serde(default = "default_favorite_languages")]
    pub favorite_languages: Vec<String>,
    /// When true, never stores dictation history even on local disk
    #[serde(default)]
    pub privacy_zero_retention: bool,
    /// "clean" | "professional" | "casual" | "concise" | "developer" | "raw"
    pub writing_style: String,
    pub custom_instructions: String,

    /// Hotkeys
    pub toggle_hotkey: String,
    pub lang_switch_hotkey: String,
    pub repaste_hotkey: String,

    /// Audio & Ergonomics
    pub preferred_mic: String,
    pub whisper_mode: bool,
    pub preserve_clipboard: bool,
    pub sound_feedback: bool,
    pub auto_send_trigger: bool,
    #[serde(default = "default_true")]
    pub voice_commands_enabled: bool,
    /// Keeps Kotha in hands-free Standby listening for "Hey Kotha" / "কথা অন" / "কথা ওপেন" to start typing without Alt+Space
    #[serde(default)]
    pub wake_word_enabled: bool,
    pub ai_cleanup_enabled: bool,
    pub show_floating_pill: bool,
    pub scratchpad_mode: bool,

    /// Smart writing & floating pill ergonomics (v1.8.2+)
    #[serde(default = "default_true")]
    pub auto_punctuation: bool,
    #[serde(default = "default_true")]
    pub mix_english_in_bangla: bool,
    #[serde(default)]
    pub always_show_pill: bool,
    #[serde(default)]
    pub pill_x: Option<f64>,
    #[serde(default)]
    pub pill_y: Option<f64>,
    #[serde(default = "default_typing_mode")]
    pub typing_mode: String,
    #[serde(default)]
    pub onboarding_dismissed: bool,
    /// App interface language ("auto" | "en" | "bn" | "hi" | "es" | "fr" | "de" | "ar" | "zh" | "ja" | "pt" | "id")
    #[serde(default = "default_ui_language")]
    pub ui_language: String,

    /// User customizations
    pub personal_dictionary: Vec<String>,
    pub replacements: Vec<ReplacementRule>,
    pub snippets: Vec<VoiceSnippet>,
    pub app_profiles: Vec<AppProfile>,
    pub scratchpad: String,

    /// Local telemetry & history
    pub stats: DictationStats,
    pub history: Vec<HistoryEntry>,
}

impl Default for KothaConfig {
    fn default() -> Self {
        Self {
            provider: "free_browser".to_string(),
            groq_api_key: String::new(),
            gemini_api_key: String::new(),
            softnove_proxy_url: "https://kotha-api.softnove.com".to_string(),
            softnove_auth_token: String::new(),
            language: "auto".to_string(),
            favorite_languages: default_favorite_languages(),
            privacy_zero_retention: false,
            writing_style: "clean".to_string(),
            custom_instructions: String::new(),
            toggle_hotkey: "Alt+Space".to_string(),
            lang_switch_hotkey: "Alt+Shift+L".to_string(),
            repaste_hotkey: "Alt+Shift+V".to_string(),
            preferred_mic: String::new(),
            whisper_mode: false,
            preserve_clipboard: true,
            sound_feedback: true,
            auto_send_trigger: true,
            voice_commands_enabled: true,
            wake_word_enabled: false,
            ai_cleanup_enabled: true,
            show_floating_pill: true,
            scratchpad_mode: false,
            auto_punctuation: true,
            mix_english_in_bangla: true,
            always_show_pill: false,
            pill_x: None,
            pill_y: None,
            typing_mode: default_typing_mode(),
            onboarding_dismissed: false,
            ui_language: default_ui_language(),
            personal_dictionary: vec![
                "SoftNove".to_string(),
                "Kotha".to_string(),
                "BoiMix".to_string(),
                "Sumtiko".to_string(),
            ],
            replacements: vec![
                ReplacementRule {
                    from: "সফটনোভ".to_string(),
                    to: "SoftNove".to_string(),
                },
                ReplacementRule {
                    from: "বইমিক্স".to_string(),
                    to: "BoiMix".to_string(),
                },
            ],
            snippets: vec![
                VoiceSnippet {
                    trigger: "আমার ইমেইল".to_string(),
                    expansion: "hello@softnove.com".to_string(),
                },
                VoiceSnippet {
                    trigger: "my email".to_string(),
                    expansion: "hello@softnove.com".to_string(),
                },
            ],
            app_profiles: vec![
                AppProfile {
                    app_pattern: "Code".to_string(),
                    language: "en".to_string(),
                    style: "developer".to_string(),
                },
                AppProfile {
                    app_pattern: "Cursor".to_string(),
                    language: "en".to_string(),
                    style: "developer".to_string(),
                },
                AppProfile {
                    app_pattern: "Terminal".to_string(),
                    language: "en".to_string(),
                    style: "developer".to_string(),
                },
                AppProfile {
                    app_pattern: "WhatsApp".to_string(),
                    language: "auto".to_string(),
                    style: "casual".to_string(),
                },
                AppProfile {
                    app_pattern: "Mail".to_string(),
                    language: "auto".to_string(),
                    style: "professional".to_string(),
                },
            ],
            scratchpad: String::new(),
            stats: DictationStats::default(),
            history: Vec::new(),
        }
    }
}

pub fn config_path() -> PathBuf {
    let base = dirs::config_dir().unwrap_or_else(|| PathBuf::from("."));
    let dir = base.join("kotha-desktop");
    let _ = fs::create_dir_all(&dir);
    dir.join("config.json")
}

pub fn load_config() -> KothaConfig {
    let path = config_path();
    if let Ok(raw) = fs::read_to_string(&path) {
        if let Ok(cfg) = serde_json::from_str::<KothaConfig>(&raw) {
            return cfg;
        }
    }
    let mut cfg = KothaConfig::default();
    migrate_legacy_electron_settings(&mut cfg);
    let _ = save_config(&cfg);
    cfg
}

/// Migrates user preferences (language, shortcut, floating mic visibility/position) from legacy
/// Electron Kotha (v1.8.1 `Kotha/settings.json`) automatically on first run after upgrading to v1.8.2!
fn migrate_legacy_electron_settings(cfg: &mut KothaConfig) {
    let Some(base) = dirs::config_dir() else {
        return;
    };
    let legacy_path = base.join("Kotha").join("settings.json");
    let Ok(raw) = fs::read_to_string(&legacy_path) else {
        return;
    };
    let Ok(val) = serde_json::from_str::<serde_json::Value>(&raw) else {
        return;
    };

    if let Some(lang) = val["lang"].as_str() {
        cfg.language = match lang {
            "bn-BD" | "bn-IN" => "bn".to_string(),
            "bn-Latn" => "bn-Latn".to_string(),
            "bn-Only" => "bn-Only".to_string(),
            "en-US" | "en-GB" => "en".to_string(),
            other => other.split('-').next().unwrap_or("auto").to_string(),
        };
    }
    if let Some(hk) = val["shortcut"].as_str() {
        if !hk.trim().is_empty() {
            cfg.toggle_hotkey = hk.trim().to_string();
        }
    }
    if let Some(mic_stays) = val["mic"].as_bool() {
        cfg.always_show_pill = mic_stays;
    }
    if let (Some(x), Some(y)) = (val["spot"]["x"].as_f64(), val["spot"]["y"].as_f64()) {
        cfg.pill_x = Some(x);
        cfg.pill_y = Some(y);
    }
}

pub fn save_config(cfg: &KothaConfig) -> Result<(), String> {
    let path = config_path();
    let data = serde_json::to_string_pretty(cfg).map_err(|e| e.to_string())?;
    fs::write(path, data).map_err(|e| e.to_string())
}

impl KothaConfig {
    pub fn record_session(
        &mut self,
        raw_text: String,
        final_text: String,
        language: String,
        active_app: String,
        provider: String,
        duration_ms: u64,
        fillers_removed: u64,
    ) {
        let words = final_text.split_whitespace().count();
        if words == 0 {
            return;
        }

        let today = Local::now().format("%Y-%m-%d").to_string();
        let yesterday = (Local::now() - chrono::Duration::days(1))
            .format("%Y-%m-%d")
            .to_string();

        if self.stats.last_active_date != today {
            if self.stats.last_active_date == yesterday {
                self.stats.current_streak_days += 1;
            } else {
                self.stats.current_streak_days = 1;
            }
            if self.stats.current_streak_days > self.stats.longest_streak_days {
                self.stats.longest_streak_days = self.stats.current_streak_days;
            }
            self.stats.last_active_date = today;
        }

        self.stats.total_words += words as u64;
        self.stats.total_sessions += 1;
        self.stats.total_audio_ms += duration_ms;
        self.stats.fillers_removed += fillers_removed;

        if !self.privacy_zero_retention {
            let entry = HistoryEntry {
                id: format!("{}", Local::now().timestamp_millis()),
                timestamp: Local::now().format("%H:%M · %d %b").to_string(),
                raw_text,
                final_text,
                language,
                active_app,
                provider,
                duration_ms,
                word_count: words,
            };

            self.history.insert(0, entry);
            if self.history.len() > 50 {
                self.history.truncate(50);
            }
        }
    }

    pub fn reset_stats(&mut self) {
        self.stats = DictationStats::default();
    }

    pub fn cycle_language(&mut self) -> String {
        let list = if self.favorite_languages.is_empty() {
            default_favorite_languages()
        } else {
            self.favorite_languages.clone()
        };
        let next = match list.iter().position(|c| c == &self.language) {
            Some(idx) => list[(idx + 1) % list.len()].clone(),
            None => list[0].clone(),
        };
        self.language = next.clone();
        next
    }

    pub fn resolve_context_for_app(&self, active_app: &str) -> (String, String) {
        let lower = active_app.to_lowercase();
        for profile in &self.app_profiles {
            if !profile.app_pattern.is_empty()
                && lower.contains(&profile.app_pattern.to_lowercase())
            {
                return (profile.language.clone(), profile.style.clone());
            }
        }
        (self.language.clone(), self.writing_style.clone())
    }
}
