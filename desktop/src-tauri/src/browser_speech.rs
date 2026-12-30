use base64::Engine;
use futures_util::{SinkExt, StreamExt};
use serde_json::{json, Value};
use std::path::PathBuf;
use std::process::Stdio;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::Arc;
use std::time::{Duration, Instant, SystemTime, UNIX_EPOCH};
use tokio::io::{AsyncBufReadExt, BufReader};
use tokio::process::Command;
use tokio::sync::mpsc;
use tokio_tungstenite::tungstenite::Message;

const VIRTUAL_ORIGIN: &str = "https://kotha.internal";
const VIRTUAL_PAGE: &str = "https://kotha.internal/";

#[derive(Debug, Clone)]
pub enum BrowserSpeechEvent {
    Listening { stuck: bool },
    Speech(bool),
    Interim(String),
    Final(String),
    Error(String),
    Ended,
}

enum SessionCommand {
    Stop,
    Cancel,
    ChangeLang(String),
}

/// Handle to a live Free Zero-Key browser speech session (Chrome/Edge CDP, no Electron/Puppeteer).
pub struct BrowserSpeechSession {
    cmd_tx: mpsc::UnboundedSender<SessionCommand>,
    stopped: Arc<AtomicBool>,
}

impl BrowserSpeechSession {
    pub fn stop(&self) {
        if !self.stopped.swap(true, Ordering::SeqCst) {
            let _ = self.cmd_tx.send(SessionCommand::Stop);
        }
    }

    pub fn cancel(&self) {
        self.stopped.store(true, Ordering::SeqCst);
        let _ = self.cmd_tx.send(SessionCommand::Cancel);
    }

    pub fn change_language(&self, bcp47_lang: String) {
        if !self.stopped.load(Ordering::SeqCst) {
            let _ = self.cmd_tx.send(SessionCommand::ChangeLang(bcp47_lang));
        }
    }
}

/// Finds an installed Chromium-based browser (Chrome / Edge / Brave / Chromium) for zero-API-key speech.
pub fn find_browser_path() -> Option<PathBuf> {
    let candidates = candidate_browser_paths();
    candidates.into_iter().find(|p| p.exists())
}

pub fn browser_display_name() -> String {
    match find_browser_path() {
        Some(p) => {
            let s = p.to_string_lossy();
            if s.contains("Chrome") || s.contains("chrome") {
                "Google Chrome".to_string()
            } else if s.contains("Edge") || s.contains("msedge") {
                "Microsoft Edge".to_string()
            } else if s.contains("Brave") || s.contains("brave") {
                "Brave".to_string()
            } else {
                "Chromium".to_string()
            }
        }
        None => "Not found".to_string(),
    }
}

fn candidate_browser_paths() -> Vec<PathBuf> {
    #[cfg(target_os = "macos")]
    {
        let mut out = Vec::new();
        let names = [
            ("Google Chrome.app", "Google Chrome"),
            ("Microsoft Edge.app", "Microsoft Edge"),
            ("Brave Browser.app", "Brave Browser"),
            ("Chromium.app", "Chromium"),
        ];
        for (app_bundle, bin) in names {
            out.push(PathBuf::from(format!(
                "/Applications/{app_bundle}/Contents/MacOS/{bin}"
            )));
            if let Some(home) = dirs::home_dir() {
                out.push(home.join(format!("Applications/{app_bundle}/Contents/MacOS/{bin}")));
            }
        }
        out
    }

    #[cfg(target_os = "windows")]
    {
        let mut out = Vec::new();
        let roots: Vec<String> = ["ProgramFiles", "ProgramFiles(x86)", "LOCALAPPDATA"]
            .into_iter()
            .filter_map(|k| std::env::var(k).ok())
            .collect();
        let rels = [
            r"Google\Chrome\Application\chrome.exe",
            r"Microsoft\Edge\Application\msedge.exe",
            r"BraveSoftware\Brave-Browser\Application\brave.exe",
        ];
        for rel in rels {
            for root in &roots {
                out.push(PathBuf::from(root).join(rel));
            }
        }
        out
    }

    #[cfg(target_os = "linux")]
    {
        vec![
            PathBuf::from("/usr/bin/google-chrome-stable"),
            PathBuf::from("/usr/bin/google-chrome"),
            PathBuf::from("/usr/bin/microsoft-edge-stable"),
            PathBuf::from("/usr/bin/microsoft-edge"),
            PathBuf::from("/usr/bin/brave-browser"),
            PathBuf::from("/usr/bin/chromium"),
            PathBuf::from("/usr/bin/chromium-browser"),
        ]
    }
}

/// Builds the ultra-responsive, self-healing Web Speech harness:
/// 1. Fast Phrase Commit: commits interim text within ~550ms after speech pause, ~1.25s when interim
///    stabilizes, or after 15 continuous words — so text types at the cursor almost immediately!
/// 2. Hard Watchdog + Detach Fallback: if `abort()` / `stop()` hangs without firing `onend`, a 750ms
///    fallback timer detaches the dead recognizer and launches a fresh one unconditionally!
/// 3. Automatic Browser Respawn: if 2 consecutive rounds stall (or `onstart` fails to fire), signals
///    Rust (`respawn_browser`) to transparently relaunch headless Chrome in ~210ms — eliminating the
///    need to ever manually toggle Alt+Space off/on!
/// 4. Heartbeat ping every 5s so Rust immediately detects a frozen headless renderer.
fn build_speech_html(bcp47_lang: &str) -> String {
    let lang_json = serde_json::to_string(bcp47_lang).unwrap_or_else(|_| "\"bn-BD\"".to_string());
    format!(
        r#"<!doctype html><meta charset="utf-8"><script>
(() => {{
  const send = (obj) => window.kothaReport(JSON.stringify(obj));
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {{
    send({{ type: "error", error: "SpeechRecognition unavailable in browser" }});
    return;
  }}

  const PASSING = new Set(["aborted", "network", "audio-capture"]);
  const MAX_RETRIES = 5;
  const FIRST_ANSWER_MS = 4000;
  const ANSWER_MS = 6500;
  const SPEECH_END_COMMIT_MS = 550;
  const INTERIM_STABLE_MS = 1250;
  const MAX_CONTINUOUS_WORDS = 15;

  let currentLang = {lang_json};
  let stopping = false;
  let failure = null;
  let failed = 0;
  let silentRounds = 0;
  let unanswered = false;
  let restarting = false;
  let interimBuffer = "";
  let lastFinalText = "";
  let lastFinalAt = 0;

  let watchTimer = null;
  let retryTimer = null;
  let commitTimer = null;
  let forceEndTimer = null;
  let startWatchTimer = null;
  let recognition = null;
  let gen = 0;

  const heartbeat = setInterval(() => {{
    if (!stopping) send({{ type: "ping" }});
  }}, 5000);

  const emitFinal = (text) => {{
    let clean = (text || "").trim().replace(/\s+/g, " ");
    if (!clean) return;
    const now = Date.now();
    if (lastFinalText && now - lastFinalAt < 3800) {{
      if (clean === lastFinalText || lastFinalText.startsWith(clean)) {{
        return;
      }}
      // If Chrome re-emitted the previous phrase plus extra trailing words, emit ONLY the new suffix!
      if (clean.startsWith(lastFinalText + " ")) {{
        const prevFull = clean;
        clean = clean.slice(lastFinalText.length).trim();
        lastFinalText = prevFull;
        lastFinalAt = now;
        if (clean) send({{ type: "final", text: clean }});
        return;
      }}
    }}
    lastFinalText = clean;
    lastFinalAt = now;
    send({{ type: "final", text: clean }});
  }};

  const clearTimers = () => {{
    if (watchTimer) {{ clearTimeout(watchTimer); watchTimer = null; }}
    if (retryTimer) {{ clearTimeout(retryTimer); retryTimer = null; }}
    if (commitTimer) {{ clearTimeout(commitTimer); commitTimer = null; }}
    if (forceEndTimer) {{ clearTimeout(forceEndTimer); forceEndTimer = null; }}
    if (startWatchTimer) {{ clearTimeout(startWatchTimer); startWatchTimer = null; }}
  }};

  const detachRec = (rec) => {{
    if (!rec) return;
    rec.onstart = null;
    rec.onspeechstart = null;
    rec.onspeechend = null;
    rec.onresult = null;
    rec.onerror = null;
    rec.onend = null;
    try {{ rec.abort(); }} catch {{}}
  }};

  // Forces a clean commit via rec.stop() WITHOUT double-emitting interimBuffer beforehand.
  // Chrome flushes the true isFinal inside onresult; only if it doesn't, onend/forceEndTimer flushes interimBuffer.
  const commitAndRecycle = () => {{
    if (stopping || restarting || !recognition) return;
    if (commitTimer) {{ clearTimeout(commitTimer); commitTimer = null; }}
    if (watchTimer) {{ clearTimeout(watchTimer); watchTimer = null; }}
    restarting = true;
    const activeGen = gen;
    const rec = recognition;
    try {{ rec.stop(); }} catch {{}}
    // Hard fallback: if Chromium fails to emit onend after stop/abort, flush remaining interim and restart fresh!
    if (forceEndTimer) clearTimeout(forceEndTimer);
    forceEndTimer = setTimeout(() => {{
      forceEndTimer = null;
      if (stopping || gen !== activeGen) return;
      if (interimBuffer) {{
        emitFinal(interimBuffer);
        interimBuffer = "";
      }}
      detachRec(rec);
      recognition = null;
      restarting = false;
      startFresh();
    }}, 750);
  }};

  const scheduleCommit = (ms) => {{
    if (commitTimer) clearTimeout(commitTimer);
    commitTimer = setTimeout(() => {{
      commitTimer = null;
      if (!stopping && interimBuffer) commitAndRecycle();
    }}, ms);
  }};

  const expectAnswer = (ms = ANSWER_MS) => {{
    if (watchTimer) clearTimeout(watchTimer);
    watchTimer = setTimeout(() => {{
      watchTimer = null;
      if (stopping || !recognition) return;
      if (unanswered) {{
        silentRounds++;
        if (silentRounds >= 2) {{
          // Browser audio service is wedged — ask Rust to transparently respawn Chrome!
          clearTimers();
          clearInterval(heartbeat);
          detachRec(recognition);
          recognition = null;
          send({{ type: "respawn_browser" }});
          return;
        }}
      }}
      commitAndRecycle();
    }}, ms);
  }};

  const createRecognition = (myGen) => {{
    const rec = new SR();
    rec.lang = currentLang;
    rec.continuous = true;
    rec.interimResults = true;

    rec.onstart = () => {{
      if (myGen !== gen) return;
      if (startWatchTimer) {{ clearTimeout(startWatchTimer); startWatchTimer = null; }}
      restarting = false;
      send({{ type: "listening", stuck: silentRounds > 0 }});
    }};

    rec.onspeechstart = () => {{
      if (myGen !== gen) return;
      unanswered = true;
      if (commitTimer) {{ clearTimeout(commitTimer); commitTimer = null; }}
      if (!stopping) expectAnswer(FIRST_ANSWER_MS);
      send({{ type: "speech", on: true }});
    }};

    rec.onspeechend = () => {{
      if (myGen !== gen) return;
      send({{ type: "speech", on: false }});
      // User paused speaking -> commit interim promptly so it types right away!
      if (!stopping && interimBuffer) {{
        scheduleCommit(SPEECH_END_COMMIT_MS);
      }}
    }};

    rec.onresult = (event) => {{
      if (myGen !== gen) return;
      failed = 0;
      silentRounds = 0;
      unanswered = false;
      if (!stopping) expectAnswer(ANSWER_MS);

      let interim = "";
      let gotFinal = false;
      for (let i = event.resultIndex; i < event.results.length; i++) {{
        const res = event.results[i];
        const text = (res[0] && res[0].transcript) ? res[0].transcript : "";
        if (res.isFinal) {{
          gotFinal = true;
          emitFinal(text);
        }} else {{
          interim += text;
        }}
      }}
      interimBuffer = interim.trim();
      if (gotFinal && !interimBuffer && commitTimer) {{
        clearTimeout(commitTimer);
        commitTimer = null;
      }}
      if (interimBuffer) {{
        send({{ type: "interim", text: interimBuffer }});
        const wordCount = interimBuffer.split(/\s+/).length;
        if (wordCount >= MAX_CONTINUOUS_WORDS) {{
          commitAndRecycle();
        }} else {{
          scheduleCommit(INTERIM_STABLE_MS);
        }}
      }} else if (commitTimer) {{
        clearTimeout(commitTimer);
        commitTimer = null;
      }}
    }};

    rec.onerror = (ev) => {{
      if (myGen !== gen) return;
      const err = ev.error || "unknown";
      if (err === "no-speech") return;
      if (restarting && err === "aborted") return;
      failure = err;
    }};

    rec.onend = () => {{
      if (myGen !== gen) return;
      if (watchTimer) {{ clearTimeout(watchTimer); watchTimer = null; }}
      if (commitTimer) {{ clearTimeout(commitTimer); commitTimer = null; }}
      if (forceEndTimer) {{ clearTimeout(forceEndTimer); forceEndTimer = null; }}
      if (startWatchTimer) {{ clearTimeout(startWatchTimer); startWatchTimer = null; }}

      if (interimBuffer) {{
        emitFinal(interimBuffer);
        interimBuffer = "";
      }}
      if (unanswered) silentRounds++;
      unanswered = false;
      restarting = false;

      if (stopping) {{
        clearTimers();
        clearInterval(heartbeat);
        send({{ type: "ended" }});
        return;
      }}

      if (silentRounds >= 2) {{
        clearTimers();
        clearInterval(heartbeat);
        send({{ type: "respawn_browser" }});
        return;
      }}

      if (!failure) {{
        scheduleRestart(50);
        return;
      }}

      if (PASSING.has(failure) && failed < MAX_RETRIES) {{
        failed++;
        failure = null;
        scheduleRestart(250 * failed);
        return;
      }}

      if (PASSING.has(failure)) {{
        clearTimers();
        clearInterval(heartbeat);
        send({{ type: "respawn_browser" }});
        return;
      }}

      clearTimers();
      clearInterval(heartbeat);
      send({{ type: "error", error: failure }});
      send({{ type: "ended" }});
    }};

    return rec;
  }};

  const scheduleRestart = (delayMs) => {{
    if (stopping) return;
    if (retryTimer) clearTimeout(retryTimer);
    retryTimer = setTimeout(() => {{
      retryTimer = null;
      if (!stopping) startFresh();
    }}, delayMs);
  }};

  const startFresh = () => {{
    if (stopping) return;
    gen++;
    const myGen = gen;
    if (recognition) detachRec(recognition);
    try {{
      recognition = createRecognition(myGen);
      if (startWatchTimer) clearTimeout(startWatchTimer);
      startWatchTimer = setTimeout(() => {{
        startWatchTimer = null;
        if (!stopping && gen === myGen) {{
          // Recognizer never started — ask Rust to respawn fresh Chrome
          clearTimers();
          clearInterval(heartbeat);
          detachRec(recognition);
          recognition = null;
          send({{ type: "respawn_browser" }});
        }}
      }}, 3500);
      recognition.start();
    }} catch (err) {{
      if (failed < MAX_RETRIES) {{
        failed++;
        scheduleRestart(280 * failed);
      }} else {{
        clearTimers();
        clearInterval(heartbeat);
        send({{ type: "respawn_browser" }});
      }}
    }}
  }};

  window.__kothaStop = () => {{
    stopping = true;
    clearTimers();
    clearInterval(heartbeat);
    if (!recognition) {{
      if (interimBuffer) {{
        emitFinal(interimBuffer);
        interimBuffer = "";
      }}
      send({{ type: "ended" }});
      return;
    }}
    try {{
      recognition.stop();
      setTimeout(() => send({{ type: "ended" }}), 1200);
    }} catch {{
      send({{ type: "ended" }});
    }}
  }};

  window.__kothaSetLang = (nextLang) => {{
    if (!nextLang || nextLang === currentLang) return;
    currentLang = nextLang;
    if (stopping) return;
    commitAndRecycle();
  }};

  startFresh();
}})();
</script>"#
    )
}

fn friendly_speech_error(code: &str) -> String {
    match code {
        "not-allowed" => "Microphone permission denied. Enable Microphone access for Chrome/Kotha in System Settings.".to_string(),
        "audio-capture" => "No microphone detected. Connect a microphone and try again.".to_string(),
        "network" => "Could not reach the free speech service. Please check your internet connection.".to_string(),
        "language-not-supported" => "This language is not supported in Free Instant mode. Switch language or use Groq/Gemini Free.".to_string(),
        "service-not-allowed" => "Browser speech service is disabled. You can switch to Groq Free or Gemini Free in Engine & Privacy.".to_string(),
        other => format!("Free speech error: {other}"),
    }
}

/// Starts a live zero-API-key dictation session using the system's Chrome/Edge over CDP.
/// Auto-respawns Chrome transparently if the speech engine stalls, renderer freezes, or OS terminates
/// headless Chrome mid-session, and guarantees cleanup via `kill_on_drop(true)`.
pub fn start_session<F>(bcp47_lang: String, on_event: F) -> Result<BrowserSpeechSession, String>
where
    F: Fn(BrowserSpeechEvent) + Send + Sync + 'static,
{
    let browser = find_browser_path().ok_or_else(|| {
        "Free Instant mode requires Google Chrome or Microsoft Edge installed (or add a free Groq/Gemini API key in Engine & Privacy).".to_string()
    })?;

    let (cmd_tx, mut cmd_rx) = mpsc::unbounded_channel::<SessionCommand>();
    let stopped = Arc::new(AtomicBool::new(false));
    let on_event = Arc::new(on_event);

    tauri::async_runtime::spawn(async move {
        let mut active_lang = bcp47_lang;
        let mut consecutive_fast_failures = 0u8;

        loop {
            let started = Instant::now();
            match run_cdp_once(&browser, &mut active_lang, &mut cmd_rx, on_event.clone()).await {
                Ok(LoopExit::UserStopped) | Ok(LoopExit::SpeechEndedCleanly) => break,
                Ok(LoopExit::RespawnRequested) | Ok(LoopExit::BrowserDisconnected) => {
                    if started.elapsed() >= Duration::from_secs(4) {
                        consecutive_fast_failures = 0;
                    } else {
                        consecutive_fast_failures += 1;
                    }
                    if consecutive_fast_failures >= 4 {
                        on_event(BrowserSpeechEvent::Error(
                            "Speech engine stopped unexpectedly. Check your microphone & internet, then try again.".to_string(),
                        ));
                        break;
                    }
                    tokio::time::sleep(Duration::from_millis(180)).await;
                    continue;
                }
                Err(err) => {
                    on_event(BrowserSpeechEvent::Error(err));
                    break;
                }
            }
        }
        on_event(BrowserSpeechEvent::Ended);
    });

    Ok(BrowserSpeechSession { cmd_tx, stopped })
}

enum LoopExit {
    UserStopped,
    SpeechEndedCleanly,
    BrowserDisconnected,
    RespawnRequested,
}

async fn run_cdp_once<F>(
    browser: &PathBuf,
    bcp47_lang: &mut String,
    cmd_rx: &mut mpsc::UnboundedReceiver<SessionCommand>,
    on_event: Arc<F>,
) -> Result<LoopExit, String>
where
    F: Fn(BrowserSpeechEvent) + Send + Sync + 'static,
{
    let stamp = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_millis();
    let profile_dir = std::env::temp_dir().join(format!("kotha-speech-{stamp}"));
    let _ = std::fs::create_dir_all(&profile_dir);

    let mut cmd = Command::new(browser);
    cmd.kill_on_drop(true)
        .arg("--headless=new")
        .arg("--remote-debugging-port=0")
        .arg(format!("--user-data-dir={}", profile_dir.display()))
        .arg("--no-first-run")
        .arg("--no-default-browser-check")
        .arg("--mute-audio")
        .arg("--disable-extensions")
        .arg("--disable-sync")
        .arg("--disable-background-timer-throttling")
        .arg("--disable-renderer-backgrounding")
        .arg("--disable-backgrounding-occluded-windows")
        .arg("--autoplay-policy=no-user-gesture-required")
        .arg("--use-fake-ui-for-media-stream");

    #[cfg(target_os = "windows")]
    {
        const CREATE_NO_WINDOW: u32 = 0x08000000;
        cmd.creation_flags(CREATE_NO_WINDOW);
    }

    cmd.stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::piped());

    let mut child = cmd
        .spawn()
        .map_err(|e| format!("Failed to start browser speech engine: {e}"))?;

    let stderr = child
        .stderr
        .take()
        .ok_or_else(|| "Browser stderr unavailable".to_string())?;

    let port_res = tokio::time::timeout(Duration::from_secs(7), async move {
        let mut reader = BufReader::new(stderr).lines();
        while let Ok(Some(line)) = reader.next_line().await {
            if let Some(idx) = line.find("ws://127.0.0.1:") {
                let rest = &line[idx + "ws://127.0.0.1:".len()..];
                if let Some(slash) = rest.find('/') {
                    if let Ok(port) = rest[..slash].parse::<u16>() {
                        return Ok::<u16, String>(port);
                    }
                }
            }
        }
        Err("Browser closed before speech engine could connect.".to_string())
    })
    .await;

    let port = match port_res {
        Ok(Ok(p)) => p,
        Ok(Err(e)) => {
            cleanup_browser(child, &profile_dir).await;
            return Err(e);
        }
        Err(_) => {
            cleanup_browser(child, &profile_dir).await;
            return Err("Timed out starting free browser speech engine.".to_string());
        }
    };

    let http = reqwest::Client::builder()
        .timeout(Duration::from_secs(4))
        .build()
        .map_err(|e| e.to_string())?;

    let mut page_ws_url = None;
    for _ in 0..12 {
        if let Ok(resp) = http.get(format!("http://127.0.0.1:{port}/json/list")).send().await {
            if let Ok(list) = resp.json::<Vec<Value>>().await {
                if let Some(ws) = list
                    .iter()
                    .find(|t| t["type"].as_str() == Some("page"))
                    .and_then(|t| t["webSocketDebuggerUrl"].as_str())
                {
                    page_ws_url = Some(ws.to_string());
                    break;
                }
            }
        }
        tokio::time::sleep(Duration::from_millis(80)).await;
    }

    let Some(page_ws_url) = page_ws_url else {
        cleanup_browser(child, &profile_dir).await;
        return Err("Could not attach to browser speech tab.".to_string());
    };

    let (ws_stream, _) = match tokio_tungstenite::connect_async(&page_ws_url).await {
        Ok(pair) => pair,
        Err(e) => {
            cleanup_browser(child, &profile_dir).await;
            return Err(format!("CDP WebSocket error: {e}"));
        }
    };

    let (mut ws_tx, mut ws_rx) = ws_stream.split();
    let mut next_id: u64 = 1;

    let mut send_cdp = |method: &str, params: Value| -> String {
        let id = next_id;
        next_id += 1;
        json!({ "id": id, "method": method, "params": params }).to_string()
    };

    let init_cmds = [
        send_cdp(
            "Browser.grantPermissions",
            json!({ "origin": VIRTUAL_ORIGIN, "permissions": ["audioCapture"] }),
        ),
        send_cdp("Runtime.enable", json!({})),
        send_cdp("Runtime.addBinding", json!({ "name": "kothaReport" })),
        send_cdp(
            "Fetch.enable",
            json!({ "patterns": [{ "urlPattern": format!("{VIRTUAL_ORIGIN}/*") }] }),
        ),
        send_cdp("Page.enable", json!({})),
        send_cdp("Page.navigate", json!({ "url": VIRTUAL_PAGE })),
    ];

    for msg in init_cmds {
        if let Err(e) = ws_tx.send(Message::Text(msg)).await {
            cleanup_browser(child, &profile_dir).await;
            return Err(format!("CDP init send failed: {e}"));
        }
    }

    let html_b64 =
        base64::engine::general_purpose::STANDARD.encode(build_speech_html(bcp47_lang));
    let mut stop_deadline: Option<tokio::time::Instant> = None;
    let mut quiet_deadline = tokio::time::Instant::now() + Duration::from_secs(120);
    let mut health_deadline = tokio::time::Instant::now() + Duration::from_secs(18);
    let mut pending_interim = String::new();
    let mut user_stopped = false;
    let exit_reason;

    loop {
        let stop_fut = async {
            if let Some(deadline) = stop_deadline {
                tokio::time::sleep_until(deadline).await;
            } else {
                std::future::pending::<()>().await;
            }
        };

        tokio::select! {
            _ = stop_fut => {
                exit_reason = LoopExit::UserStopped;
                break;
            }
            _ = tokio::time::sleep_until(health_deadline) => {
                // Renderer/speech tab stopped sending heartbeats — auto-respawn Chrome!
                if !pending_interim.is_empty() && !user_stopped {
                    on_event(BrowserSpeechEvent::Final(std::mem::take(&mut pending_interim)));
                }
                exit_reason = LoopExit::RespawnRequested;
                break;
            }
            _ = tokio::time::sleep_until(quiet_deadline) => {
                let stop_msg = send_cdp(
                    "Runtime.evaluate",
                    json!({ "expression": "window.__kothaStop && window.__kothaStop()" }),
                );
                let _ = ws_tx.send(Message::Text(stop_msg)).await;
                user_stopped = true;
                stop_deadline = Some(tokio::time::Instant::now() + Duration::from_millis(1200));
                quiet_deadline = tokio::time::Instant::now() + Duration::from_secs(30);
            }
            maybe_cmd = cmd_rx.recv() => {
                match maybe_cmd {
                    Some(SessionCommand::Stop) => {
                        user_stopped = true;
                        let stop_msg = send_cdp(
                            "Runtime.evaluate",
                            json!({ "expression": "window.__kothaStop && window.__kothaStop()" }),
                        );
                        let _ = ws_tx.send(Message::Text(stop_msg)).await;
                        stop_deadline = Some(tokio::time::Instant::now() + Duration::from_millis(1800));
                    }
                    Some(SessionCommand::ChangeLang(new_lang)) => {
                        *bcp47_lang = new_lang.clone();
                        quiet_deadline = tokio::time::Instant::now() + Duration::from_secs(120);
                        health_deadline = tokio::time::Instant::now() + Duration::from_secs(18);
                        let lang_lit = serde_json::to_string(&new_lang).unwrap_or_else(|_| "\"bn-BD\"".into());
                        let msg = send_cdp(
                            "Runtime.evaluate",
                            json!({ "expression": format!("window.__kothaSetLang && window.__kothaSetLang({lang_lit})") }),
                        );
                        let _ = ws_tx.send(Message::Text(msg)).await;
                    }
                    Some(SessionCommand::Cancel) | None => {
                        exit_reason = LoopExit::UserStopped;
                        break;
                    }
                }
            }
            maybe_ws = ws_rx.next() => {
                let Some(Ok(frame)) = maybe_ws else {
                    if !pending_interim.is_empty() && !user_stopped {
                        on_event(BrowserSpeechEvent::Final(std::mem::take(&mut pending_interim)));
                    }
                    exit_reason = if user_stopped {
                        LoopExit::UserStopped
                    } else {
                        LoopExit::BrowserDisconnected
                    };
                    break;
                };
                if let Message::Text(text) = frame {
                    if let Ok(val) = serde_json::from_str::<Value>(&text) {
                        let method = val["method"].as_str().unwrap_or("");
                        if method == "Fetch.requestPaused" {
                            if let Some(req_id) = val["params"]["requestId"].as_str() {
                                let fulfill = send_cdp("Fetch.fulfillRequest", json!({
                                    "requestId": req_id,
                                    "responseCode": 200,
                                    "responseHeaders": [
                                        { "name": "Content-Type", "value": "text/html; charset=utf-8" }
                                    ],
                                    "body": html_b64,
                                }));
                                let _ = ws_tx.send(Message::Text(fulfill)).await;
                            }
                        } else if method == "Runtime.bindingCalled"
                            && val["params"]["name"].as_str() == Some("kothaReport")
                        {
                            if let Some(payload_str) = val["params"]["payload"].as_str() {
                                if let Ok(p) = serde_json::from_str::<Value>(payload_str) {
                                    health_deadline = tokio::time::Instant::now() + Duration::from_secs(18);
                                    match p["type"].as_str().unwrap_or("") {
                                        "ping" => {}
                                        "listening" => {
                                            let stuck = p["stuck"].as_bool().unwrap_or(false);
                                            on_event(BrowserSpeechEvent::Listening { stuck });
                                        }
                                        "speech" => {
                                            let on = p["on"].as_bool().unwrap_or(false);
                                            if on {
                                                quiet_deadline = tokio::time::Instant::now() + Duration::from_secs(120);
                                            }
                                            on_event(BrowserSpeechEvent::Speech(on));
                                        }
                                        "interim" => {
                                            if let Some(t) = p["text"].as_str() {
                                                quiet_deadline = tokio::time::Instant::now() + Duration::from_secs(120);
                                                pending_interim = t.to_string();
                                                on_event(BrowserSpeechEvent::Interim(t.to_string()));
                                            }
                                        }
                                        "final" => {
                                            if let Some(t) = p["text"].as_str() {
                                                quiet_deadline = tokio::time::Instant::now() + Duration::from_secs(120);
                                                pending_interim.clear();
                                                on_event(BrowserSpeechEvent::Final(t.to_string()));
                                            }
                                        }
                                        "respawn_browser" => {
                                            if !pending_interim.is_empty() && !user_stopped {
                                                on_event(BrowserSpeechEvent::Final(std::mem::take(&mut pending_interim)));
                                            }
                                            exit_reason = LoopExit::RespawnRequested;
                                            break;
                                        }
                                        "error" => {
                                            let code = p["error"].as_str().unwrap_or("unknown");
                                            on_event(BrowserSpeechEvent::Error(friendly_speech_error(code)));
                                            exit_reason = LoopExit::SpeechEndedCleanly;
                                            break;
                                        }
                                        "ended" => {
                                            exit_reason = if user_stopped {
                                                LoopExit::UserStopped
                                            } else {
                                                LoopExit::SpeechEndedCleanly
                                            };
                                            break;
                                        }
                                        _ => {}
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    let _ = ws_tx.close().await;
    cleanup_browser(child, &profile_dir).await;
    Ok(exit_reason)
}

async fn cleanup_browser(mut child: tokio::process::Child, profile_dir: &PathBuf) {
    let _ = child.kill().await;
    let _ = child.wait().await;
    let _ = std::fs::remove_dir_all(profile_dir);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn builds_valid_speech_html_with_locale_and_watchdog() {
        let html = build_speech_html("bn-BD");
        assert!(html.contains("\"bn-BD\""));
        assert!(html.contains("webkitSpeechRecognition"));
        assert!(html.contains("expectAnswer"));
        assert!(html.contains("commitAndRecycle"));
        assert!(html.contains("respawn_browser"));
        assert!(html.contains("__kothaSetLang"));
        assert!(html.contains("__kothaStop"));
    }
}
