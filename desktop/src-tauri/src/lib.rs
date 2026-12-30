mod api;
mod audio;
mod browser_speech;
mod config;
mod languages;
mod paste;
mod rules;
mod writer;

use audio::AudioRecorder;
use browser_speech::{BrowserSpeechEvent, BrowserSpeechSession};
use config::{load_config, save_config, KothaConfig};
use languages::{language_bcp47_with_ui, language_label, LanguageOption, SUPPORTED_LANGUAGES};
use paste::{PasteOutcome, PermissionStatus};
use serde::Serialize;
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};
use tauri::menu::{Menu, MenuItem};
use tauri::tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent};
use tauri::{AppHandle, Emitter, Manager, WebviewUrl, WebviewWindowBuilder, WindowEvent};
use tauri_plugin_global_shortcut::{GlobalShortcutExt, ShortcutState};
use writer::StreamingWriter;

const PILL_WIDTH: f64 = 560.0;
const PILL_HEIGHT: f64 = 76.0;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PillStatePayload {
    pub state: String, // "idle" | "recording" | "processing" | "done" | "error"
    pub message: String,
    pub language: String,
    pub level: f32,
    pub compact: bool,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MicTestResult {
    pub device_name: String,
    pub peak_percent: u32,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct UpdateCheckResult {
    pub current_version: String,
    pub latest_version: String,
    pub update_available: bool,
    pub release_title: String,
    pub download_url: String,
    pub release_url: String,
}

fn parse_semver(v: &str) -> (u32, u32, u32) {
    let cleaned = v.trim().trim_start_matches('v');
    let mut parts = cleaned.split('.').map(|s| s.parse::<u32>().unwrap_or(0));
    (
        parts.next().unwrap_or(0),
        parts.next().unwrap_or(0),
        parts.next().unwrap_or(0),
    )
}

fn platform_download_url() -> &'static str {
    #[cfg(all(target_os = "macos", target_arch = "aarch64"))]
    {
        "https://accounts.softnove.com/download/Kotha-mac-arm64.dmg"
    }
    #[cfg(all(target_os = "macos", not(target_arch = "aarch64")))]
    {
        "https://accounts.softnove.com/download/Kotha-mac-x64.dmg"
    }
    #[cfg(target_os = "windows")]
    {
        "https://accounts.softnove.com/download/Kotha-windows.exe"
    }
    #[cfg(target_os = "linux")]
    {
        "https://accounts.softnove.com/download/Kotha-linux.deb"
    }
}

pub struct AppState {
    pub config: Mutex<KothaConfig>,
    pub recorder: Mutex<Option<AudioRecorder>>,
    pub browser_session: Mutex<Option<BrowserSpeechSession>>,
    pub stream_writer: Mutex<StreamingWriter>,
    pub active_session_lang: Mutex<String>,
    pub pause_seq: Arc<AtomicU64>,
    pub is_processing: Mutex<bool>,
    pub last_dictated_text: Mutex<String>,
    pub active_app_at_start: Mutex<String>,
}

fn emit_pill(app: &AppHandle, state: &str, message: &str, language: &str, level: f32, compact: bool) {
    let payload = PillStatePayload {
        state: state.to_string(),
        message: message.to_string(),
        language: language_label(language),
        level,
        compact,
    };
    let _ = app.emit("kotha:pill-state", payload);
}

fn clamp_pill_position(win: &tauri::WebviewWindow, desired: Option<(f64, f64)>) -> (f64, f64) {
    if let Ok(Some(monitor)) = win.current_monitor() {
        let size = monitor.size();
        let pos = monitor.position();
        let scale = monitor.scale_factor();
        let min_x = pos.x as f64 / scale;
        let min_y = pos.y as f64 / scale;
        let max_x = min_x + (size.width as f64 / scale) - PILL_WIDTH;
        let max_y = min_y + (size.height as f64 / scale) - PILL_HEIGHT;

        if let Some((x, y)) = desired {
            return (x.clamp(min_x, max_x.max(min_x)), y.clamp(min_y, max_y.max(min_y)));
        }
        let default_x = min_x + ((size.width as f64 / scale) - PILL_WIDTH) / 2.0;
        let default_y = min_y + (size.height as f64 / scale) - 96.0;
        return (default_x, default_y);
    }
    desired.unwrap_or((300.0, 620.0))
}

fn ensure_pill_window(app: &AppHandle) {
    let app_handle = app.clone();
    let _ = app.run_on_main_thread(move || {
        if let Some(win) = app_handle.get_webview_window("pill") {
            paste::show_pill_without_focus(&win);
            return;
        }

        let desired_pos = {
            let state = app_handle.state::<Arc<AppState>>();
            let cfg = state.config.lock().unwrap();
            match (cfg.pill_x, cfg.pill_y) {
                (Some(x), Some(y)) => Some((x, y)),
                _ => None,
            }
        };

        // Always build invisible + purely borderless + shadowless on main thread so macOS NEVER
        // activates Kotha and NEVER draws an NSThemeFrame grey outline behind the floating pill!
        let builder =
            WebviewWindowBuilder::new(&app_handle, "pill", WebviewUrl::App("pill.html".into()))
                .title("Kotha Pill")
                .inner_size(PILL_WIDTH, PILL_HEIGHT)
                .resizable(false)
                .minimizable(false)
                .maximizable(false)
                .closable(false)
                .decorations(false)
                .transparent(true)
                .shadow(false)
                .always_on_top(true)
                .skip_taskbar(true)
                .focusable(false)
                .focused(false)
                .visible(false);

        if let Ok(win) = builder.build() {
            paste::configure_pill_window(&win);
            let (x, y) = clamp_pill_position(&win, desired_pos);
            let _ = win.set_position(tauri::LogicalPosition::new(x, y));
            paste::show_pill_without_focus(&win);
        }
    });
}

fn hide_or_park_pill_window(app: &AppHandle) {
    let app_handle = app.clone();
    let _ = app.run_on_main_thread(move || {
        let state = app_handle.state::<Arc<AppState>>();
        let (always_show, lang) = {
            let cfg = state.config.lock().unwrap();
            (
                cfg.always_show_pill && cfg.show_floating_pill,
                cfg.language.clone(),
            )
        };
        if always_show {
            if let Some(win) = app_handle.get_webview_window("pill") {
                paste::show_pill_without_focus(&win);
            } else {
                ensure_pill_window(&app_handle);
            }
            emit_pill(&app_handle, "idle", "Click or Alt+Space", &lang, 0.0, true);
        } else if let Some(win) = app_handle.get_webview_window("pill") {
            paste::hide_pill_without_focus(&win);
            let _ = win.close();
        }
    });
}

/// Opens (or re-creates on demand) the main Settings/Dashboard window safely on the main thread.
/// Closing the main window destroys its WebView so background tray RAM stays ultra-low (~15-24 MB).
fn open_main_window(app: &AppHandle) {
    let app_handle = app.clone();
    let _ = app.run_on_main_thread(move || {
        if let Some(win) = app_handle.get_webview_window("main") {
            let _ = win.show();
            let _ = win.unminimize();
            let _ = win.set_focus();
            return;
        }

        let _ = WebviewWindowBuilder::new(&app_handle, "main", WebviewUrl::App("index.html".into()))
            .title("Kotha — AI Voice Assistant")
            .inner_size(940.0, 680.0)
            .min_inner_size(520.0, 460.0)
            .center()
            .visible(true)
            .build();
    });
}

fn push_text_to_active_app(
    app: &AppHandle,
    cfg: &KothaConfig,
    text: &str,
    resolved_lang: &str,
    press_enter: bool,
) -> bool {
    if text.is_empty() || cfg.scratchpad_mode {
        return true;
    }
    match paste::deliver_text(text, &cfg.typing_mode, cfg.preserve_clipboard, press_enter) {
        Ok(PasteOutcome::Pasted) => true,
        Ok(PasteOutcome::CopiedNeedsAccessibility) => {
            let _ = app.emit("kotha:needs-accessibility", "needs_accessibility");
            emit_pill(
                app,
                "done",
                "Copied (⌘V) — allow Accessibility",
                resolved_lang,
                0.0,
                false,
            );
            false
        }
        Err(err) => {
            let _ = app.emit("kotha:error", &err);
            false
        }
    }
}

/// Delivers a finalized utterance (used by both streaming Free Instant and batch AI engines).
fn deliver_final_text(
    app: &AppHandle,
    state: &Arc<AppState>,
    raw_text: String,
    cleaned_text: String,
    resolved_lang: &str,
    active_app: &str,
    provider_used: String,
    duration_ms: u64,
    used_llm_cleanup: bool,
    streaming: bool,
) -> Option<String> {
    let cfg = state.config.lock().unwrap().clone();
    let run_local_filler = !used_llm_cleanup;
    let ruled = rules::apply_rules(&cleaned_text, &cfg, run_local_filler);

    if ruled.hallucination_filtered {
        return None;
    }

    let mut delivered_text: Option<String> = None;

    if !ruled.text.is_empty() {
        let final_output = if streaming {
            let mut sw = state.stream_writer.lock().unwrap();
            sw.push_phrase(
                &ruled.text,
                resolved_lang,
                cfg.auto_punctuation,
                cfg.mix_english_in_bangla,
            )
        } else if !used_llm_cleanup {
            let mut sw = StreamingWriter::new();
            let body = sw.push_phrase(
                &ruled.text,
                resolved_lang,
                cfg.auto_punctuation,
                cfg.mix_english_in_bangla,
            );
            let tail = sw.flush_pause();
            format!("{body}{tail}")
        } else {
            ruled.text.clone()
        };

        if !final_output.is_empty() {
            let record_text = final_output.trim().to_string();
            *state.last_dictated_text.lock().unwrap() = record_text.clone();

            {
                let mut cfg_mut = state.config.lock().unwrap();
                if cfg_mut.scratchpad_mode {
                    if !cfg_mut.scratchpad.is_empty() && !final_output.starts_with(' ') {
                        cfg_mut.scratchpad.push(' ');
                    }
                    cfg_mut.scratchpad.push_str(&final_output);
                }
                cfg_mut.record_session(
                    raw_text,
                    record_text.clone(),
                    resolved_lang.to_string(),
                    active_app.to_string(),
                    provider_used,
                    duration_ms,
                    ruled.fillers_removed,
                );
                let _ = save_config(&cfg_mut);
            }

            let pasted_ok = push_text_to_active_app(
                app,
                &cfg,
                &final_output,
                resolved_lang,
                ruled.should_press_enter,
            );

            if pasted_ok {
                let preview: String = record_text.chars().take(180).collect();
                let pill_state = if streaming { "recording" } else { "done" };
                emit_pill(app, pill_state, &preview, resolved_lang, 0.35, false);
            }
            let _ = app.emit("kotha:dictation-complete", &record_text);
            delivered_text = Some(final_output);
        }
    }

    // Execute interactive Voice Command (works both standalone AND right after a dictated phrase!)
    match ruled.command {
        rules::VoiceCommand::StopDictation => {
            flush_streaming_pause(app, state);
            emit_pill(app, "done", "Stopped by voice", resolved_lang, 0.0, false);
            stop_and_process_internal(app);
        }
        rules::VoiceCommand::OpenKotha => {
            flush_streaming_pause(app, state);
            open_main_window(app);
            emit_pill(app, "recording", "Opened Kotha", resolved_lang, 0.2, false);
        }
        rules::VoiceCommand::SendNow => {
            // If text was empty (standalone "send now" / "সেন্ড নাও"), press Enter directly
            if delivered_text.is_none() && !cfg.scratchpad_mode {
                flush_streaming_pause(app, state);
                let _ = paste::press_enter_only();
                emit_pill(app, "recording", "Sent (Enter)", resolved_lang, 0.2, false);
            }
        }
        rules::VoiceCommand::UndoLast => {
            if !cfg.scratchpad_mode {
                let _ = paste::trigger_undo();
                emit_pill(app, "recording", "Undid last", resolved_lang, 0.2, false);
            }
        }
        rules::VoiceCommand::None => {}
    }

    delivered_text
}

fn flush_streaming_pause(app: &AppHandle, state: &Arc<AppState>) {
    let tail = {
        let mut sw = state.stream_writer.lock().unwrap();
        sw.flush_pause()
    };
    if tail.is_empty() {
        return;
    }
    let cfg = state.config.lock().unwrap().clone();
    let lang = state.active_session_lang.lock().unwrap().clone();

    if cfg.scratchpad_mode {
        let mut cfg_mut = state.config.lock().unwrap();
        cfg_mut.scratchpad.push_str(&tail);
        let _ = save_config(&cfg_mut);
    } else {
        let _ = push_text_to_active_app(app, &cfg, &tail, &lang, false);
    }

    let mut last = state.last_dictated_text.lock().unwrap();
    if !last.is_empty() && !last.ends_with(&tail) {
        last.push_str(&tail);
    }
}

fn should_use_free_browser(cfg: &KothaConfig) -> bool {
    cfg.provider == "free_browser"
        || (cfg.provider == "groq" && cfg.groq_api_key.trim().is_empty())
        || (cfg.provider == "gemini" && cfg.gemini_api_key.trim().is_empty())
}

fn set_escape_shortcut(app: &AppHandle, active: bool) {
    let gs = app.global_shortcut();
    if active {
        if !gs.is_registered("Escape") {
            let _ = gs.on_shortcut("Escape", |app, _, event| {
                if event.state == ShortcutState::Pressed {
                    let state = app.state::<Arc<AppState>>();
                    let is_rec = state.recorder.lock().unwrap().is_some()
                        || state.browser_session.lock().unwrap().is_some();
                    if is_rec {
                        stop_and_process_internal(app);
                    } else {
                        set_escape_shortcut(app, false);
                    }
                }
            });
        }
    } else if gs.is_registered("Escape") {
        let _ = gs.unregister("Escape");
    }
}

fn start_recording_internal(app: &AppHandle) -> Result<(), String> {
    let state = app.state::<Arc<AppState>>().inner().clone();
    if *state.is_processing.lock().unwrap() {
        return Err("Processing previous dictation...".to_string());
    }
    if state.recorder.lock().unwrap().is_some() || state.browser_session.lock().unwrap().is_some() {
        return Ok(());
    }

    let cfg = state.config.lock().unwrap().clone();
    let active_app = paste::get_active_app_name();
    *state.active_app_at_start.lock().unwrap() = active_app.clone();
    let (resolved_lang, _) = cfg.resolve_context_for_app(&active_app);
    *state.active_session_lang.lock().unwrap() = resolved_lang.clone();

    if should_use_free_browser(&cfg) {
        state.stream_writer.lock().unwrap().begin_session();
        state.pause_seq.fetch_add(1, Ordering::SeqCst);

        let app_cb = app.clone();
        let state_cb = state.clone();
        let active_app_cb = active_app.clone();
        let utterance_started: Arc<Mutex<Option<Instant>>> = Arc::new(Mutex::new(None));
        let bcp47 = language_bcp47_with_ui(&resolved_lang, &cfg.ui_language).to_string();

        if cfg.sound_feedback {
            paste::play_sound_cue("start");
        }
        if cfg.show_floating_pill {
            ensure_pill_window(app);
        }
        emit_pill(app, "recording", "Starting mic…", &resolved_lang, 0.14, false);
        let _ = app.emit("kotha:status", "recording");

        let session = browser_speech::start_session(bcp47, move |event| {
            let current_lang = state_cb.active_session_lang.lock().unwrap().clone();
            match event {
                BrowserSpeechEvent::Listening { stuck } => {
                    let msg = if stuck {
                        "Hearing mic, reconnecting speech…"
                    } else {
                        "Listening (Free)…"
                    };
                    emit_pill(&app_cb, "recording", msg, &current_lang, 0.22, false);
                    let _ = app_cb.emit("kotha:status", "recording");
                }
                BrowserSpeechEvent::Speech(on) => {
                    if on {
                        state_cb.pause_seq.fetch_add(1, Ordering::SeqCst);
                        let mut start_slot = utterance_started.lock().unwrap();
                        if start_slot.is_none() {
                            *start_slot = Some(Instant::now());
                        }
                    }
                    emit_pill(
                        &app_cb,
                        "recording",
                        if on { "Hearing speech…" } else { "Listening (Free)…" },
                        &current_lang,
                        if on { 0.82 } else { 0.2 },
                        false,
                    );
                }
                BrowserSpeechEvent::Interim(text) => {
                    state_cb.pause_seq.fetch_add(1, Ordering::SeqCst);
                    {
                        let mut start_slot = utterance_started.lock().unwrap();
                        if start_slot.is_none() {
                            *start_slot = Some(Instant::now());
                        }
                    }
                    let mix = state_cb.config.lock().unwrap().mix_english_in_bangla;
                    let pretty = StreamingWriter::format_preview(&text, &current_lang, mix);
                    emit_pill(&app_cb, "recording", &pretty, &current_lang, 0.68, false);
                    let _ = app_cb.emit("kotha:interim", &pretty);
                }
                BrowserSpeechEvent::Final(raw) => {
                    let words = raw.split_whitespace().count().max(1) as u64;
                    let elapsed_ms = utterance_started
                        .lock()
                        .unwrap()
                        .take()
                        .map(|t| t.elapsed().as_millis() as u64)
                        .unwrap_or(words * 420);
                    // Clamp to realistic utterance speaking bounds so pauses never distort WPM!
                    let dur_ms = elapsed_ms.clamp(450, (words * 1200).max(2500));

                    let delivered = deliver_final_text(
                        &app_cb,
                        &state_cb,
                        raw.clone(),
                        raw,
                        &current_lang,
                        &active_app_cb,
                        "Kotha Free Instant (Zero Key)".to_string(),
                        dur_ms,
                        false,
                        true,
                    );

                    // Schedule 1.8s pause timer to flush held sentence mark (। / . / ?) automatically
                    if delivered.is_some() {
                        let ticket = state_cb.pause_seq.fetch_add(1, Ordering::SeqCst) + 1;
                        let app_p = app_cb.clone();
                        let state_p = state_cb.clone();
                        tauri::async_runtime::spawn(async move {
                            tokio::time::sleep(Duration::from_millis(1800)).await;
                            if state_p.pause_seq.load(Ordering::SeqCst) == ticket
                                && state_p.browser_session.lock().unwrap().is_some()
                            {
                                flush_streaming_pause(&app_p, &state_p);
                            }
                        });
                    }
                }
                BrowserSpeechEvent::Error(err) => {
                    state_cb.pause_seq.fetch_add(1, Ordering::SeqCst);
                    flush_streaming_pause(&app_cb, &state_cb);
                    if state_cb.config.lock().unwrap().sound_feedback {
                        paste::play_sound_cue("error");
                    }
                    emit_pill(&app_cb, "error", &err, &current_lang, 0.0, false);
                    let _ = app_cb.emit("kotha:error", &err);
                    schedule_pill_close(app_cb.clone(), 2800);
                }
                BrowserSpeechEvent::Ended => {
                    state_cb.pause_seq.fetch_add(1, Ordering::SeqCst);
                    flush_streaming_pause(&app_cb, &state_cb);
                    *state_cb.browser_session.lock().unwrap() = None;
                    set_escape_shortcut(&app_cb, false);
                    let _ = app_cb.emit("kotha:status", "idle");
                    schedule_pill_close(app_cb.clone(), 1100);
                }
            }
        })?;

        *state.browser_session.lock().unwrap() = Some(session);
        set_escape_shortcut(app, true);
        return Ok(());
    }

    // Cloud Free AI Mode (Groq Free / Gemini Free / SoftNove Proxy)
    let app_for_lvl = app.clone();
    let lang_for_lvl = resolved_lang.clone();

    let recorder = AudioRecorder::start(&cfg.preferred_mic, cfg.whisper_mode, move |lvl| {
        emit_pill(&app_for_lvl, "recording", "Listening…", &lang_for_lvl, lvl, false);
    })?;

    *state.recorder.lock().unwrap() = Some(recorder);
    set_escape_shortcut(app, true);

    if cfg.sound_feedback {
        paste::play_sound_cue("start");
    }
    if cfg.show_floating_pill {
        ensure_pill_window(app);
    }
    emit_pill(app, "recording", "Listening…", &resolved_lang, 0.15, false);
    let _ = app.emit("kotha:status", "recording");
    Ok(())
}

fn stop_and_process_internal(app: &AppHandle) {
    set_escape_shortcut(app, false);
    let state = app.state::<Arc<AppState>>().inner().clone();

    // Free Instant Browser Speech mode stop
    let browser_sess = state.browser_session.lock().unwrap().take();
    if let Some(sess) = browser_sess {
        let cfg = state.config.lock().unwrap().clone();
        if cfg.sound_feedback {
            paste::play_sound_cue("stop");
        }
        emit_pill(app, "processing", "Finishing…", &cfg.language, 0.0, false);
        let _ = app.emit("kotha:status", "processing");
        sess.stop();
        return;
    }

    // Audio-API mode stop
    let recorder = state.recorder.lock().unwrap().take();
    let Some(recorder) = recorder else {
        return;
    };

    let cfg = state.config.lock().unwrap().clone();
    let active_app = state.active_app_at_start.lock().unwrap().clone();
    let (resolved_lang, resolved_style) = cfg.resolve_context_for_app(&active_app);

    if cfg.sound_feedback {
        paste::play_sound_cue("stop");
    }

    let recording = match recorder.stop() {
        Ok(res) => res,
        Err(err) => {
            emit_pill(app, "error", &err, &resolved_lang, 0.0, false);
            schedule_pill_close(app.clone(), 2200);
            return;
        }
    };

    if recording.duration_ms < 350 || recording.peak_rms < 0.004 {
        emit_pill(app, "idle", "No speech detected", &resolved_lang, 0.0, false);
        let _ = app.emit("kotha:status", "idle");
        schedule_pill_close(app.clone(), 900);
        return;
    }

    *state.is_processing.lock().unwrap() = true;
    emit_pill(app, "processing", "Writing…", &resolved_lang, 0.0, false);
    let _ = app.emit("kotha:status", "processing");

    let app_handle = app.clone();
    tauri::async_runtime::spawn(async move {
        let outcome = api::transcribe_and_refine(
            recording.wav_bytes,
            &cfg,
            &resolved_lang,
            &resolved_style,
            &active_app,
        )
        .await;

        *state.is_processing.lock().unwrap() = false;

        match outcome {
            Ok(res) => {
                let delivered = deliver_final_text(
                    &app_handle,
                    &state,
                    res.raw_text,
                    res.cleaned_text,
                    &resolved_lang,
                    &active_app,
                    res.provider_used,
                    recording.duration_ms,
                    res.used_llm_cleanup,
                    false,
                );
                if delivered.is_none() {
                    emit_pill(&app_handle, "idle", "Filtered silence", &resolved_lang, 0.0, false);
                }
                let _ = app_handle.emit("kotha:status", "idle");
                schedule_pill_close(app_handle, 1400);
            }
            Err(err) => {
                if cfg.sound_feedback {
                    paste::play_sound_cue("error");
                }
                emit_pill(&app_handle, "error", &err, &resolved_lang, 0.0, false);
                let _ = app_handle.emit("kotha:error", &err);
                let _ = app_handle.emit("kotha:status", "idle");
                schedule_pill_close(app_handle, 2800);
            }
        }
    });
}

fn schedule_pill_close(app: AppHandle, delay_ms: u64) {
    tauri::async_runtime::spawn(async move {
        tokio::time::sleep(Duration::from_millis(delay_ms)).await;
        let state = app.state::<Arc<AppState>>();
        let busy = state.recorder.lock().unwrap().is_some()
            || state.browser_session.lock().unwrap().is_some()
            || *state.is_processing.lock().unwrap();
        if !busy {
            hide_or_park_pill_window(&app);
        }
    });
}

fn toggle_dictation_internal(app: &AppHandle) -> Result<String, String> {
    let state = app.state::<Arc<AppState>>();
    let is_recording = state.recorder.lock().unwrap().is_some()
        || state.browser_session.lock().unwrap().is_some();
    if is_recording {
        stop_and_process_internal(app);
        Ok("processing".to_string())
    } else {
        start_recording_internal(app)?;
        Ok("recording".to_string())
    }
}

fn cancel_recording_internal(app: &AppHandle) {
    set_escape_shortcut(app, false);
    let state = app.state::<Arc<AppState>>();
    state.pause_seq.fetch_add(1, Ordering::SeqCst);
    let rec = state.recorder.lock().unwrap().take();
    let browser = state.browser_session.lock().unwrap().take();
    let mut cancelled = false;
    if let Some(rec) = rec {
        rec.cancel();
        cancelled = true;
    }
    if let Some(sess) = browser {
        sess.cancel();
        cancelled = true;
    }
    if cancelled {
        let lang = state.config.lock().unwrap().language.clone();
        emit_pill(app, "idle", "Cancelled", &lang, 0.0, false);
        let _ = app.emit("kotha:status", "idle");
        schedule_pill_close(app.clone(), 500);
    }
}

fn cycle_language_internal(app: &AppHandle) -> Result<String, String> {
    let state = app.state::<Arc<AppState>>();
    let next = {
        let mut cfg = state.config.lock().unwrap();
        let next = cfg.cycle_language();
        save_config(&cfg)?;
        next
    };

    let ui_lang = state.config.lock().unwrap().ui_language.clone();
    *state.active_session_lang.lock().unwrap() = next.clone();
    if let Some(sess) = state.browser_session.lock().unwrap().as_ref() {
        sess.change_language(language_bcp47_with_ui(&next, &ui_lang).to_string());
    }

    let _ = app.emit("kotha:language-changed", &next);
    Ok(next)
}

fn register_hotkeys(app: &AppHandle, cfg: &KothaConfig) {
    let _ = app.global_shortcut().unregister_all();

    let toggle_hk = cfg.toggle_hotkey.trim().to_string();
    let lang_hk = cfg.lang_switch_hotkey.trim().to_string();
    let repaste_hk = cfg.repaste_hotkey.trim().to_string();

    if !toggle_hk.is_empty() {
        let _ = app.global_shortcut().on_shortcut(toggle_hk.as_str(), |app, _, event| {
            if event.state == ShortcutState::Pressed {
                let _ = toggle_dictation_internal(app);
            }
        });
    }

    if !lang_hk.is_empty() {
        let _ = app.global_shortcut().on_shortcut(lang_hk.as_str(), |app, _, event| {
            if event.state == ShortcutState::Pressed {
                if let Ok(next) = cycle_language_internal(app) {
                    let state = app.state::<Arc<AppState>>();
                    let is_rec = state.browser_session.lock().unwrap().is_some()
                        || state.recorder.lock().unwrap().is_some();
                    ensure_pill_window(app);
                    emit_pill(
                        app,
                        if is_rec { "recording" } else { "done" },
                        &format!("Language: {}", language_label(&next)),
                        &next,
                        if is_rec { 0.3 } else { 0.0 },
                        false,
                    );
                    if !is_rec {
                        schedule_pill_close(app.clone(), 1200);
                    }
                }
            }
        });
    }

    if !repaste_hk.is_empty() {
        let _ = app.global_shortcut().on_shortcut(repaste_hk.as_str(), |app, _, event| {
            if event.state == ShortcutState::Pressed {
                let state = app.state::<Arc<AppState>>();
                let text = state.last_dictated_text.lock().unwrap().clone();
                let cfg = state.config.lock().unwrap().clone();
                if !text.is_empty() {
                    let _ = paste::deliver_text(&text, &cfg.typing_mode, cfg.preserve_clipboard, false);
                }
            }
        });
    }
}

// ---------------- Tauri Commands ----------------

#[tauri::command]
fn get_config(state: tauri::State<'_, Arc<AppState>>) -> KothaConfig {
    state.config.lock().unwrap().clone()
}

#[tauri::command]
fn save_app_config(
    app: AppHandle,
    new_config: KothaConfig,
    state: tauri::State<'_, Arc<AppState>>,
) -> Result<(), String> {
    let (hotkeys_changed, pill_pref_changed, lang_changed) = {
        let old = state.config.lock().unwrap();
        (
            old.toggle_hotkey != new_config.toggle_hotkey
                || old.lang_switch_hotkey != new_config.lang_switch_hotkey
                || old.repaste_hotkey != new_config.repaste_hotkey,
            old.always_show_pill != new_config.always_show_pill
                || old.show_floating_pill != new_config.show_floating_pill,
            old.language != new_config.language,
        )
    };

    save_config(&new_config)?;
    *state.config.lock().unwrap() = new_config.clone();

    if hotkeys_changed {
        register_hotkeys(&app, &new_config);
    }
    if lang_changed {
        *state.active_session_lang.lock().unwrap() = new_config.language.clone();
        if let Some(sess) = state.browser_session.lock().unwrap().as_ref() {
            sess.change_language(
                language_bcp47_with_ui(&new_config.language, &new_config.ui_language).to_string(),
            );
        }
    }
    if pill_pref_changed {
        let busy = state.recorder.lock().unwrap().is_some()
            || state.browser_session.lock().unwrap().is_some()
            || *state.is_processing.lock().unwrap();
        if !busy {
            hide_or_park_pill_window(&app);
        }
    }
    Ok(())
}

#[tauri::command]
fn get_languages() -> Vec<LanguageOption> {
    SUPPORTED_LANGUAGES.to_vec()
}

#[tauri::command]
fn get_microphones() -> Vec<String> {
    audio::list_input_devices()
}

#[tauri::command]
async fn test_microphone(preferred_mic: String) -> Result<MicTestResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let (device_name, peak_percent) = audio::test_mic_level(&preferred_mic)?;
        Ok(MicTestResult {
            device_name,
            peak_percent,
        })
    })
    .await
    .map_err(|e| format!("Mic test task failed: {e}"))?
}

#[tauri::command]
fn get_permissions() -> PermissionStatus {
    PermissionStatus {
        platform: std::env::consts::OS.to_string(),
        accessibility_trusted: paste::is_accessibility_trusted(),
        browser_available: browser_speech::find_browser_path().is_some(),
        browser_name: browser_speech::browser_display_name(),
        typing_backend: paste::typing_backend_label(),
    }
}

#[tauri::command]
fn open_permission_settings(kind: String) -> Result<(), String> {
    paste::open_permission_settings(&kind)
}

#[tauri::command]
fn toggle_dictation(app: AppHandle) -> Result<String, String> {
    toggle_dictation_internal(&app)
}

#[tauri::command]
fn cancel_dictation(app: AppHandle) {
    cancel_recording_internal(&app);
}

#[tauri::command]
fn cycle_language(app: AppHandle) -> Result<String, String> {
    cycle_language_internal(&app)
}

#[tauri::command]
fn save_pill_position(
    x: f64,
    y: f64,
    state: tauri::State<'_, Arc<AppState>>,
) -> Result<(), String> {
    let mut cfg = state.config.lock().unwrap();
    cfg.pill_x = Some(x);
    cfg.pill_y = Some(y);
    save_config(&cfg)
}

#[tauri::command]
fn reset_pill_position(
    app: AppHandle,
    state: tauri::State<'_, Arc<AppState>>,
) -> Result<(), String> {
    {
        let mut cfg = state.config.lock().unwrap();
        cfg.pill_x = None;
        cfg.pill_y = None;
        save_config(&cfg)?;
    }
    let app_handle = app.clone();
    let _ = app.run_on_main_thread(move || {
        if let Some(win) = app_handle.get_webview_window("pill") {
            let (x, y) = clamp_pill_position(&win, None);
            let _ = win.set_position(tauri::LogicalPosition::new(x, y));
        }
    });
    Ok(())
}

#[tauri::command]
async fn check_for_updates() -> Result<UpdateCheckResult, String> {
    let current = env!("CARGO_PKG_VERSION").to_string();
    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(7))
        .user_agent(format!("Kotha-Desktop/{current}"))
        .build()
        .map_err(|e| format!("HTTP client error: {e}"))?;

    let resp = client
        .get("https://api.github.com/repos/roniahamed/kotha-voice-to-text/releases/latest")
        .send()
        .await
        .map_err(|e| format!("Update check failed: {e}"))?;

    if !resp.status().is_success() {
        return Err(format!("GitHub returned HTTP {}", resp.status()));
    }

    let body: serde_json::Value = resp
        .json()
        .await
        .map_err(|e| format!("Invalid update response: {e}"))?;

    let tag = body
        .get("tag_name")
        .and_then(|v| v.as_str())
        .unwrap_or(&current)
        .trim_start_matches('v')
        .to_string();
    let release_title = body
        .get("name")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim()
        .to_string();
    let release_url = body
        .get("html_url")
        .and_then(|v| v.as_str())
        .unwrap_or("https://kotha.softnove.com/releases")
        .to_string();

    let update_available = parse_semver(&tag) > parse_semver(&current);

    Ok(UpdateCheckResult {
        current_version: current,
        latest_version: tag,
        update_available,
        release_title,
        download_url: platform_download_url().to_string(),
        release_url,
    })
}

#[tauri::command]
async fn download_and_open_update(download_url: String) -> Result<String, String> {
    if !download_url.starts_with("https://") {
        return Err("Only HTTPS download URLs are allowed".to_string());
    }
    let file_name = download_url
        .rsplit('/')
        .next()
        .filter(|s| !s.is_empty() && !s.contains(".."))
        .unwrap_or("Kotha-update");
    let target_dir = dirs::download_dir()
        .or_else(dirs::home_dir)
        .unwrap_or_else(std::env::temp_dir);
    let target_path = target_dir.join(file_name);

    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(90))
        .user_agent(format!("Kotha-Desktop/{}", env!("CARGO_PKG_VERSION")))
        .build()
        .map_err(|e| format!("HTTP client error: {e}"))?;

    let resp = client
        .get(&download_url)
        .send()
        .await
        .map_err(|e| format!("Download failed: {e}"))?;
    if !resp.status().is_success() {
        return Err(format!("Download server returned HTTP {}", resp.status()));
    }
    let bytes = resp
        .bytes()
        .await
        .map_err(|e| format!("Failed reading update bytes: {e}"))?;
    if bytes.len() < 100_000 {
        return Err("Downloaded file was unexpectedly small.".to_string());
    }
    std::fs::write(&target_path, &bytes)
        .map_err(|e| format!("Could not save update to Downloads: {e}"))?;
    paste::open_local_file(&target_path)?;
    Ok(target_path.to_string_lossy().to_string())
}

#[tauri::command]
fn open_external_url(url: String) -> Result<(), String> {
    paste::open_external_url(&url)
}

#[tauri::command]
fn reset_stats(state: tauri::State<'_, Arc<AppState>>) -> Result<KothaConfig, String> {
    let mut cfg = state.config.lock().unwrap();
    cfg.reset_stats();
    save_config(&cfg)?;
    Ok(cfg.clone())
}

#[tauri::command]
fn repaste_last(state: tauri::State<'_, Arc<AppState>>) -> Result<String, String> {
    let text = state.last_dictated_text.lock().unwrap().clone();
    if text.is_empty() {
        return Err("No previous dictation found yet.".to_string());
    }
    let cfg = state.config.lock().unwrap().clone();
    match paste::deliver_text(&text, &cfg.typing_mode, cfg.preserve_clipboard, false)? {
        PasteOutcome::Pasted => Ok("pasted".to_string()),
        PasteOutcome::CopiedNeedsAccessibility => Ok("copied_needs_accessibility".to_string()),
    }
}

#[tauri::command]
fn paste_text_now(text: String, state: tauri::State<'_, Arc<AppState>>) -> Result<String, String> {
    let cfg = state.config.lock().unwrap().clone();
    match paste::deliver_text(&text, &cfg.typing_mode, cfg.preserve_clipboard, false)? {
        PasteOutcome::Pasted => Ok("pasted".to_string()),
        PasteOutcome::CopiedNeedsAccessibility => Ok("copied_needs_accessibility".to_string()),
    }
}

#[tauri::command]
fn clear_history(state: tauri::State<'_, Arc<AppState>>) -> Result<(), String> {
    let mut cfg = state.config.lock().unwrap();
    cfg.history.clear();
    save_config(&cfg)
}

#[tauri::command]
fn export_settings_json(state: tauri::State<'_, Arc<AppState>>) -> Result<String, String> {
    let mut cfg = state.config.lock().unwrap().clone();
    cfg.groq_api_key.clear();
    cfg.gemini_api_key.clear();
    cfg.softnove_auth_token.clear();
    cfg.history.clear();
    serde_json::to_string_pretty(&cfg).map_err(|e| e.to_string())
}

#[tauri::command]
fn import_settings_json(
    json_str: String,
    state: tauri::State<'_, Arc<AppState>>,
) -> Result<KothaConfig, String> {
    let imported: KothaConfig =
        serde_json::from_str(&json_str).map_err(|e| format!("Invalid JSON: {e}"))?;
    let mut cfg = state.config.lock().unwrap();
    cfg.personal_dictionary = imported.personal_dictionary;
    cfg.replacements = imported.replacements;
    cfg.snippets = imported.snippets;
    cfg.app_profiles = imported.app_profiles;
    cfg.favorite_languages = imported.favorite_languages;
    cfg.custom_instructions = imported.custom_instructions;
    save_config(&cfg)?;
    Ok(cfg.clone())
}

#[tauri::command]
async fn test_connection(state: tauri::State<'_, Arc<AppState>>) -> Result<String, String> {
    let cfg = state.config.lock().unwrap().clone();
    api::test_provider_connection(&cfg).await
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let initial_cfg = load_config();
    let app_state = Arc::new(AppState {
        config: Mutex::new(initial_cfg.clone()),
        recorder: Mutex::new(None),
        browser_session: Mutex::new(None),
        stream_writer: Mutex::new(StreamingWriter::new()),
        active_session_lang: Mutex::new(initial_cfg.language.clone()),
        pause_seq: Arc::new(AtomicU64::new(0)),
        is_processing: Mutex::new(false),
        last_dictated_text: Mutex::new(String::new()),
        active_app_at_start: Mutex::new(String::new()),
    });

    tauri::Builder::default()
        .manage(app_state)
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .setup(move |app| {
            let open_item = MenuItem::with_id(app, "open", "Open Kotha", true, None::<&str>)?;
            let toggle_item =
                MenuItem::with_id(app, "toggle", "Start / Stop Dictation", true, None::<&str>)?;
            let lang_item =
                MenuItem::with_id(app, "cycle_lang", "Switch Language", true, None::<&str>)?;
            let reset_pill_item = MenuItem::with_id(
                app,
                "reset_pill",
                "Reset Floating Mic Position",
                true,
                None::<&str>,
            )?;
            let check_updates_item = MenuItem::with_id(
                app,
                "check_updates",
                "Check for Updates…",
                true,
                None::<&str>,
            )?;
            let quit_item = MenuItem::with_id(app, "quit", "Quit Kotha", true, None::<&str>)?;
            let menu = Menu::with_items(
                app,
                &[
                    &open_item,
                    &toggle_item,
                    &lang_item,
                    &reset_pill_item,
                    &check_updates_item,
                    &quit_item,
                ],
            )?;

            let mut tray_builder = TrayIconBuilder::new()
                .menu(&menu)
                .tooltip(format!("Kotha v{} — AI Voice Assistant", env!("CARGO_PKG_VERSION")))
                .on_menu_event(|app, event| match event.id.as_ref() {
                    "open" => open_main_window(app),
                    "toggle" => {
                        let _ = toggle_dictation_internal(app);
                    }
                    "cycle_lang" => {
                        let _ = cycle_language_internal(app);
                    }
                    "reset_pill" => {
                        let state = app.state::<Arc<AppState>>();
                        {
                            let mut cfg = state.config.lock().unwrap();
                            cfg.pill_x = None;
                            cfg.pill_y = None;
                            let _ = save_config(&cfg);
                        }
                        let app_handle = app.clone();
                        let _ = app.run_on_main_thread(move || {
                            if let Some(win) = app_handle.get_webview_window("pill") {
                                let (x, y) = clamp_pill_position(&win, None);
                                let _ = win.set_position(tauri::LogicalPosition::new(x, y));
                            }
                        });
                    }
                    "check_updates" => {
                        open_main_window(app);
                        let app_u = app.clone();
                        tauri::async_runtime::spawn(async move {
                            tokio::time::sleep(Duration::from_millis(300)).await;
                            let _ = app_u.emit("kotha:trigger-update-check", true);
                        });
                    }
                    "quit" => {
                        cancel_recording_internal(app);
                        app.exit(0);
                    }
                    _ => {}
                })
                .on_tray_icon_event(|tray, event| {
                    if let TrayIconEvent::Click {
                        button: MouseButton::Left,
                        button_state: MouseButtonState::Up,
                        ..
                    } = event
                    {
                        open_main_window(tray.app_handle());
                    }
                });

            if let Some(icon) = app.default_window_icon().cloned() {
                tray_builder = tray_builder.icon(icon);
            }
            tray_builder.build(app)?;

            register_hotkeys(app.handle(), &initial_cfg);
            if initial_cfg.always_show_pill && initial_cfg.show_floating_pill {
                hide_or_park_pill_window(app.handle());
            }
            Ok(())
        })
        .on_window_event(|window, event| {
            if window.label() == "pill" {
                if let WindowEvent::Moved(pos) = event {
                    let scale = window.scale_factor().unwrap_or(1.0);
                    let lx = pos.x as f64 / scale;
                    let ly = pos.y as f64 / scale;
                    let state = window.app_handle().state::<Arc<AppState>>();
                    let mut cfg = state.config.lock().unwrap();
                    cfg.pill_x = Some(lx);
                    cfg.pill_y = Some(ly);
                    let _ = save_config(&cfg);
                }
            }
        })
        .invoke_handler(tauri::generate_handler![
            get_config,
            save_app_config,
            get_languages,
            get_microphones,
            test_microphone,
            get_permissions,
            open_permission_settings,
            toggle_dictation,
            cancel_dictation,
            cycle_language,
            save_pill_position,
            reset_pill_position,
            check_for_updates,
            download_and_open_update,
            open_external_url,
            reset_stats,
            repaste_last,
            paste_text_now,
            clear_history,
            export_settings_json,
            import_settings_json,
            test_connection,
        ])
        .build(tauri::generate_context!())
        .expect("error building Kotha application")
        .run(|app_handle, event| match event {
            tauri::RunEvent::ExitRequested { api, code, .. } => {
                if code.is_none() {
                    api.prevent_exit();
                } else {
                    cancel_recording_internal(app_handle);
                }
            }
            tauri::RunEvent::Exit => {
                cancel_recording_internal(app_handle);
            }
            _ => {}
        });
}
