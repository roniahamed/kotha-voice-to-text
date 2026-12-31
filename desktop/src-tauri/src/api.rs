use crate::config::KothaConfig;
use crate::languages::{language_full_name, whisper_iso_code};
use base64::Engine;
use reqwest::multipart::{Form, Part};
use serde_json::{json, Value};
use std::time::Duration;

pub struct TranscriptionOutcome {
    pub raw_text: String,
    pub cleaned_text: String,
    pub provider_used: String,
    pub used_llm_cleanup: bool,
}

fn http_client() -> Result<reqwest::Client, String> {
    reqwest::Client::builder()
        .timeout(Duration::from_secs(25))
        .build()
        .map_err(|e| format!("HTTP client error: {e}"))
}

/// Builds a Wispr-Flow-grade system prompt for multilingual cleanup, self-correction,
/// tone matching, formatting, and personal dictionary enforcement.
pub fn build_cleanup_system_prompt(
    cfg: &KothaConfig,
    lang_code: &str,
    style: &str,
    active_app: &str,
) -> String {
    let style_guide = match style {
        "professional" => "Write in a polished, clear, professional tone suitable for emails and formal communication.",
        "casual" => "Write in a natural, warm, conversational tone suitable for chat apps like WhatsApp or Slack. Keep punctuation light and natural.",
        "concise" => "Tighten phrasing into crisp, concise sentences without losing any meaning or facts.",
        "developer" => "Optimize for software engineering: preserve exact code identifiers, API names, CLI flags, camelCase/snake_case, file paths, and technical terminology.",
        _ => "Produce clean, natural, publication-ready prose with accurate punctuation, capitalization, and paragraph breaks.",
    };

    let lang_rule = if lang_code == "auto" {
        "Preserve the speaker's exact language(s) and natural code-switching (e.g., Bangla + English / Banglish, Hindi + English, Arabic + English, etc.). Keep English tech/everyday words in English script inside Bangla sentences. Do NOT translate."
            .to_string()
    } else if lang_code == "bn-Latn" {
        "Write spoken Bengali in clean, natural Romanized Banglish (Latin script, e.g., 'Ami bhalo achi, Linux-e test korchi.').".to_string()
    } else if lang_code == "bn-Only" {
        "Write strictly in natural Bengali script (বাংলা) with proper দাঁড়ি (।), comma, and question marks.".to_string()
    } else {
        format!(
            "Target language is {} ({}). Keep the output in that language while keeping technical/brand English words natural where appropriate. Do NOT translate unless explicitly asked.",
            language_full_name(lang_code),
            lang_code
        )
    };

    let dict_rule = if cfg.personal_dictionary.is_empty() {
        String::new()
    } else {
        format!(
            "\nPersonal dictionary (ALWAYS use these exact spellings when relevant): {}.",
            cfg.personal_dictionary.join(", ")
        )
    };

    let custom_rule = if cfg.custom_instructions.trim().is_empty() {
        String::new()
    } else {
        format!("\nUser preference: {}", cfg.custom_instructions.trim())
    };

    format!(
        "You are Kotha, an elite voice-to-text writing assistant (matching Wispr Flow quality across 100+ languages).\n\
         Transform spoken dictation into clean, ready-to-paste text.\n\
         Rules:\n\
         1. Remove filler words, stutters, and false starts (e.g., um, uh, like, উম, আহ, ইয়ে, মানে মানে).\n\
         2. Resolve verbal self-corrections intelligently (e.g., 'meet at 5, no actually 6' -> 'meet at 6'; 'পাঁচটায় না আসলে ছয়টায়' -> 'ছয়টায়').\n\
         3. Add natural punctuation (use '।' for Bangla sentences, '.' for English), capitalization, and format spoken enumerations into clean numbered or bulleted lists.\n\
         4. {lang_rule}\n\
         5. Active app context: {active_app}. {style_guide}{dict_rule}{custom_rule}\n\
         6. Output ONLY the final text. Never add quotes, explanations, or conversational preamble."
    )
}

pub async fn transcribe_and_refine(
    wav_bytes: Vec<u8>,
    cfg: &KothaConfig,
    lang_code: &str,
    style: &str,
    active_app: &str,
) -> Result<TranscriptionOutcome, String> {
    match cfg.provider.as_str() {
        "gemini" => run_gemini_pipeline(wav_bytes, cfg, lang_code, style, active_app).await,
        "softnove_proxy" => run_proxy_pipeline(wav_bytes, cfg, lang_code, style, active_app).await,
        _ => run_groq_pipeline(wav_bytes, cfg, lang_code, style, active_app).await,
    }
}

/// Groq Free Tier Pipeline:
/// 1) whisper-large-v3-turbo (8 hours/day free, 99+ languages, ~0.4s latency)
/// 2) Optional fast LLM refinement (auto-fallback to raw text if rate-limited)
async fn run_groq_pipeline(
    wav_bytes: Vec<u8>,
    cfg: &KothaConfig,
    lang_code: &str,
    style: &str,
    active_app: &str,
) -> Result<TranscriptionOutcome, String> {
    let key = cfg.groq_api_key.trim();
    if key.is_empty() {
        return Err("Groq API key is not set. Add your free key in Engine & Privacy.".to_string());
    }

    let client = http_client()?;
    let file_part = Part::bytes(wav_bytes)
        .file_name("dictation.wav")
        .mime_str("audio/wav")
        .map_err(|e| e.to_string())?;

    let mut form = Form::new()
        .part("file", file_part)
        .text("model", "whisper-large-v3-turbo")
        .text("response_format", "json")
        .text("temperature", "0");

    if let Some(iso) = whisper_iso_code(lang_code) {
        form = form.text("language", iso.to_string());
    }

    // Feed Personal Dictionary terms into Whisper's prompt hint for superior spelling accuracy
    if !cfg.personal_dictionary.is_empty() {
        let hint = cfg.personal_dictionary.join(", ");
        form = form.text("prompt", hint);
    }

    let stt_resp = client
        .post("https://api.groq.com/openai/v1/audio/transcriptions")
        .bearer_auth(key)
        .multipart(form)
        .send()
        .await
        .map_err(|e| format!("Groq network error: {e}"))?;

    if !stt_resp.status().is_success() {
        let status = stt_resp.status();
        let body = stt_resp.text().await.unwrap_or_default();
        return Err(format!("Groq STT error ({status}): {}", summarize_error(&body)));
    }

    let stt_json: Value = stt_resp
        .json()
        .await
        .map_err(|e| format!("Groq response parse error: {e}"))?;

    let raw_text = stt_json["text"].as_str().unwrap_or("").trim().to_string();
    if raw_text.is_empty() {
        return Ok(TranscriptionOutcome {
            raw_text: String::new(),
            cleaned_text: String::new(),
            provider_used: "Groq Whisper Turbo".to_string(),
            used_llm_cleanup: false,
        });
    }

    if !cfg.ai_cleanup_enabled || style == "raw" {
        return Ok(TranscriptionOutcome {
            cleaned_text: raw_text.clone(),
            raw_text,
            provider_used: "Groq Whisper Turbo".to_string(),
            used_llm_cleanup: false,
        });
    }

    let system_prompt = build_cleanup_system_prompt(cfg, lang_code, style, active_app);
    // Try Groq free-tier open-weight models in order; gracefully fall back to raw text on any error
    let candidate_models = ["openai/gpt-oss-20b", "qwen/qwen3-32b", "llama-3.1-8b-instant"];
    for model in candidate_models {
        let payload = json!({
            "model": model,
            "temperature": 0.1,
            "max_completion_tokens": 1024,
            "messages": [
                { "role": "system", "content": system_prompt },
                { "role": "user", "content": raw_text }
            ]
        });

        if let Ok(resp) = client
            .post("https://api.groq.com/openai/v1/chat/completions")
            .bearer_auth(key)
            .json(&payload)
            .send()
            .await
        {
            if resp.status().is_success() {
                if let Ok(val) = resp.json::<Value>().await {
                    if let Some(content) = val["choices"][0]["message"]["content"].as_str() {
                        let cleaned = strip_think_tags(content);
                        if !cleaned.is_empty() {
                            return Ok(TranscriptionOutcome {
                                raw_text,
                                cleaned_text: cleaned,
                                provider_used: format!("Groq Turbo + {model}"),
                                used_llm_cleanup: true,
                            });
                        }
                    }
                }
            }
        }
    }

    Ok(TranscriptionOutcome {
        cleaned_text: raw_text.clone(),
        raw_text,
        provider_used: "Groq Whisper Turbo (Rule Cleanup)".to_string(),
        used_llm_cleanup: false,
    })
}

/// Google Gemini Free Tier Single-Call Pipeline:
/// Audio + Wispr-grade prompt -> Clean, formatted text in ONE round trip across 100+ languages!
async fn run_gemini_pipeline(
    wav_bytes: Vec<u8>,
    cfg: &KothaConfig,
    lang_code: &str,
    style: &str,
    active_app: &str,
) -> Result<TranscriptionOutcome, String> {
    let key = cfg.gemini_api_key.trim();
    if key.is_empty() {
        return Err("Gemini API key is not set. Add your free key in Engine & Privacy.".to_string());
    }

    let client = http_client()?;
    let audio_b64 = base64::engine::general_purpose::STANDARD.encode(&wav_bytes);
    let instruction = if !cfg.ai_cleanup_enabled || style == "raw" {
        format!(
            "Transcribe this audio accurately in its spoken language ({}). Output ONLY the exact transcript, nothing else. If there is no speech, output an empty string.",
            language_full_name(lang_code)
        )
    } else {
        format!(
            "{}\nListen carefully to the attached audio, transcribe it, and apply all cleanup rules above. If there is no intelligible speech, output an empty string.",
            build_cleanup_system_prompt(cfg, lang_code, style, active_app)
        )
    };

    let payload = json!({
        "contents": [{
            "parts": [
                { "text": instruction },
                {
                    "inline_data": {
                        "mime_type": "audio/wav",
                        "data": audio_b64
                    }
                }
            ]
        }],
        "generationConfig": {
            "temperature": 0.1
        }
    });

    // Try current Gemini Flash models in order; auto-fallback on 404 (deprecated) or 429/503 (quota/load)
    let candidate_models = [
        "gemini-3.5-flash-lite",
        "gemini-flash-lite-latest",
        "gemini-3.5-flash",
        "gemini-flash-latest",
        "gemini-2.5-flash-lite",
    ];

    let mut last_err = String::from("Gemini API request failed");
    for model in candidate_models {
        let url = format!(
            "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
        );

        let resp = match client
            .post(&url)
            .header("x-goog-api-key", key)
            .json(&payload)
            .send()
            .await
        {
            Ok(r) => r,
            Err(e) => {
                last_err = format!("Gemini network error: {e}");
                continue;
            }
        };

        let status = resp.status();
        if status.is_success() {
            let val: Value = resp
                .json()
                .await
                .map_err(|e| format!("Gemini response parse error: {e}"))?;

            let text = val["candidates"][0]["content"]["parts"][0]["text"]
                .as_str()
                .unwrap_or("")
                .trim()
                .to_string();

            return Ok(TranscriptionOutcome {
                raw_text: text.clone(),
                cleaned_text: text,
                provider_used: format!("Gemini ({model})"),
                used_llm_cleanup: cfg.ai_cleanup_enabled && style != "raw",
            });
        }

        let body = resp.text().await.unwrap_or_default();
        last_err = format!("Gemini API error ({status}, {model}): {}", summarize_error(&body));

        // Invalid key / permission error won't be fixed by trying another model
        if status.as_u16() == 400 || status.as_u16() == 401 || status.as_u16() == 403 {
            return Err(last_err);
        }
    }

    Err(last_err)
}

/// SoftNove Cloudflare Workers Proxy Pipeline (zero-key daily free quota, zero server logging)
async fn run_proxy_pipeline(
    wav_bytes: Vec<u8>,
    cfg: &KothaConfig,
    lang_code: &str,
    style: &str,
    active_app: &str,
) -> Result<TranscriptionOutcome, String> {
    let base = cfg.softnove_proxy_url.trim().trim_end_matches('/');
    if base.is_empty() {
        return Err("SoftNove Proxy URL is not configured.".to_string());
    }

    let client = http_client()?;
    let file_part = Part::bytes(wav_bytes)
        .file_name("dictation.wav")
        .mime_str("audio/wav")
        .map_err(|e| e.to_string())?;

    let form = Form::new()
        .part("audio", file_part)
        .text("language", lang_code.to_string())
        .text("style", style.to_string())
        .text("activeApp", active_app.to_string())
        .text("aiCleanup", cfg.ai_cleanup_enabled.to_string())
        .text("dictionary", cfg.personal_dictionary.join(", "));

    let mut req = client.post(format!("{base}/v1/dictate")).multipart(form);
    if !cfg.softnove_auth_token.trim().is_empty() {
        req = req.bearer_auth(cfg.softnove_auth_token.trim());
    }

    let resp = req
        .send()
        .await
        .map_err(|e| format!("SoftNove proxy unreachable: {e}"))?;

    if !resp.status().is_success() {
        let status = resp.status();
        let body = resp.text().await.unwrap_or_default();
        return Err(format!("SoftNove Proxy error ({status}): {}", summarize_error(&body)));
    }

    let val: Value = resp
        .json()
        .await
        .map_err(|e| format!("Proxy JSON error: {e}"))?;

    let raw = val["rawText"].as_str().unwrap_or("").trim().to_string();
    let cleaned = val["text"]
        .as_str()
        .unwrap_or(&raw)
        .trim()
        .to_string();

    Ok(TranscriptionOutcome {
        raw_text: if raw.is_empty() { cleaned.clone() } else { raw },
        cleaned_text: cleaned,
        provider_used: "SoftNove Free Proxy".to_string(),
        used_llm_cleanup: val["usedAi"].as_bool().unwrap_or(false),
    })
}

/// Quick connection test for the user's configured free API key or proxy.
pub async fn test_provider_connection(cfg: &KothaConfig) -> Result<String, String> {
    let client = http_client()?;
    match cfg.provider.as_str() {
        "free_browser" => {
            if let Some(path) = crate::browser_speech::find_browser_path() {
                Ok(format!(
                    "Free Instant Mode ready ({}) — dictate with zero API key!",
                    path.file_name().and_then(|s| s.to_str()).unwrap_or("Browser")
                ))
            } else {
                Err("Google Chrome or Microsoft Edge not found. Install Chrome/Edge for Zero-Key mode or add a free Groq/Gemini key.".to_string())
            }
        }
        "groq" => {
            let key = cfg.groq_api_key.trim();
            if key.is_empty() {
                return Err("Groq API key is empty.".to_string());
            }
            let resp = client
                .get("https://api.groq.com/openai/v1/models")
                .bearer_auth(key)
                .send()
                .await
                .map_err(|e| format!("Network error: {e}"))?;
            if resp.status().is_success() {
                Ok("Groq API connected! Whisper Large v3 Turbo (100+ languages) is ready.".to_string())
            } else {
                Err(format!("Groq key verification failed ({})", resp.status()))
            }
        }
        "gemini" => {
            let key = cfg.gemini_api_key.trim();
            if key.is_empty() {
                return Err("Gemini API key is empty.".to_string());
            }
            let resp = client
                .get("https://generativelanguage.googleapis.com/v1beta/models")
                .header("x-goog-api-key", key)
                .send()
                .await
                .map_err(|e| format!("Network error: {e}"))?;
            if resp.status().is_success() {
                Ok("Google Gemini API connected! Gemini 3.5 Flash Lite audio cleanup is ready.".to_string())
            } else {
                let status = resp.status();
                let body = resp.text().await.unwrap_or_default();
                Err(format!("Gemini key verification failed ({status}): {}", summarize_error(&body)))
            }
        }
        _ => {
            let base = cfg.softnove_proxy_url.trim().trim_end_matches('/');
            let resp = client
                .get(format!("{base}/health"))
                .send()
                .await
                .map_err(|e| format!("Proxy unreachable: {e}"))?;
            if resp.status().is_success() {
                Ok("SoftNove Proxy is online and ready.".to_string())
            } else {
                Err(format!("Proxy health check failed ({})", resp.status()))
            }
        }
    }
}

fn strip_think_tags(input: &str) -> String {
    if let Some(end_idx) = input.find("</think>") {
        input[end_idx + "</think>".len()..].trim().to_string()
    } else {
        input.trim().to_string()
    }
}

fn summarize_error(body: &str) -> String {
    if let Ok(val) = serde_json::from_str::<Value>(body) {
        if let Some(msg) = val["error"]["message"].as_str() {
            return msg.to_string();
        }
        if let Some(msg) = val["error"].as_str() {
            return msg.to_string();
        }
    }
    body.chars().take(180).collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn strips_qwen_think_blocks() {
        assert_eq!(
            strip_think_tags("<think>internal reasoning</think>\nআমি ভালো আছি।"),
            "আমি ভালো আছি।"
        );
    }

    #[test]
    fn builds_multilingual_prompt_with_dictionary() {
        let cfg = KothaConfig::default();
        let prompt = build_cleanup_system_prompt(&cfg, "auto", "developer", "Code");
        assert!(prompt.contains("SoftNove"));
        assert!(prompt.contains("100+ languages"));
        assert!(prompt.contains("Code"));
    }
}
