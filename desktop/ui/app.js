const { invoke } = window.__TAURI__.core;
const { listen } = window.__TAURI__.event;
const I18n = window.KothaI18n;
const t = (key, vars) => I18n.t(key, vars);

let cfg = null;
let allLanguages = [];
let currentStatus = "idle";
let activeTab = "home";
let pendingTabSwitch = null;
const dirtyTabs = new Set();

const SAVE_BTN_BY_TAB = {
  settings: "btn-save-settings",
  language: "btn-save-lang",
  custom: "btn-save-custom",
  notes: "btn-save-scratchpad",
  api: "btn-save-api",
};

function setTabDirty(tabName, isDirty) {
  if (isDirty) dirtyTabs.add(tabName);
  else dirtyTabs.delete(tabName);

  const banner = $(`dirty-${tabName}`);
  if (banner) banner.hidden = !isDirty;

  const navBtn = document.querySelector(`.nav-btn[data-tab="${tabName}"]`);
  if (navBtn) navBtn.classList.toggle("has-dirty", isDirty);

  const saveBtnId = SAVE_BTN_BY_TAB[tabName];
  if (saveBtnId && $(saveBtnId)) {
    $(saveBtnId).classList.toggle("needs-save", isDirty);
  }
}

function clearAllDirty() {
  Object.keys(SAVE_BTN_BY_TAB).forEach((tab) => setTabDirty(tab, false));
}

const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const el = $("toast");
  el.classList.remove("is-error");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
}

let recentErrors = [];

async function reportErrorById(errorId, triggerBtn) {
  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.textContent = t("btn_reporting");
  }
  try {
    const res = await invoke("report_error_to_server", {
      errorId: errorId || null,
      note: null,
    });
    if (triggerBtn) triggerBtn.textContent = t("btn_reported");
    await refreshErrorLog();
    showToast(res || t("err_reported_toast"));
  } catch (e) {
    if (triggerBtn) {
      triggerBtn.disabled = false;
      triggerBtn.textContent = t("btn_report_error");
    }
    showToast(String(e));
  }
}

function showErrorToast(entryOrMsg, source = "app") {
  const el = $("toast");
  const isEntry = entryOrMsg && typeof entryOrMsg === "object" && "message" in entryOrMsg;
  const msg = isEntry ? entryOrMsg.message : String(entryOrMsg || "Unknown error");
  const entryId = isEntry ? entryOrMsg.id : null;

  const renderInteractive = (id) => {
    el.innerHTML = "";
    el.classList.add("is-error");
    const span = document.createElement("span");
    span.className = "toast-msg";
    span.textContent = msg;
    const btn = document.createElement("button");
    btn.className = "toast-btn";
    btn.type = "button";
    btn.textContent = t("btn_report_error");
    btn.addEventListener("click", () => reportErrorById(id, btn));
    const closeBtn = document.createElement("button");
    closeBtn.className = "toast-close";
    closeBtn.type = "button";
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", () => {
      clearTimeout(showToast._t);
      el.classList.remove("show", "is-error");
    });
    el.append(span, btn, closeBtn);
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show", "is-error"), 9000);
  };

  if (entryId) {
    renderInteractive(entryId);
    refreshErrorLog();
  } else {
    invoke("record_frontend_error", { source, message: msg })
      .then((entry) => {
        renderInteractive(entry.id);
        refreshErrorLog();
      })
      .catch(() => renderInteractive(null));
  }
}

async function refreshErrorLog() {
  try {
    recentErrors = await invoke("get_recent_errors");
  } catch {
    recentErrors = [];
  }
  const pill = $("err-count-pill");
  const listEl = $("error-log-list");
  const reportBtn = $("btn-report-latest-error");
  const clearBtn = $("btn-clear-errors");
  if (!listEl) return;

  if (!recentErrors.length) {
    if (pill) {
      pill.className = "update-pill ok";
      pill.textContent = t("err_none_pill");
    }
    if (reportBtn) reportBtn.hidden = true;
    if (clearBtn) clearBtn.hidden = true;
    listEl.innerHTML = "";
    return;
  }

  if (pill) {
    pill.className = "update-pill err";
    pill.textContent = t("err_count_pill", { n: recentErrors.length });
  }
  if (reportBtn) {
    reportBtn.hidden = false;
    reportBtn.disabled = recentErrors[0].reported;
    reportBtn.textContent = recentErrors[0].reported ? t("btn_reported") : t("btn_report_latest");
  }
  if (clearBtn) clearBtn.hidden = false;

  listEl.innerHTML = "";
  recentErrors.slice(0, 8).forEach((err) => {
    const row = document.createElement("div");
    row.className = "error-log-item";
    const left = document.createElement("div");
    const meta = document.createElement("div");
    meta.className = "error-log-meta";
    meta.textContent = `${err.timestamp} · ${err.source}`;
    const text = document.createElement("div");
    text.className = "error-log-text";
    text.textContent = err.message;
    left.append(meta, text);

    const btn = document.createElement("button");
    btn.className = "btn sm secondary";
    btn.type = "button";
    btn.disabled = !!err.reported;
    btn.textContent = err.reported ? t("btn_reported") : t("btn_report_error");
    btn.addEventListener("click", () => reportErrorById(err.id, btn));

    row.append(left, btn);
    listEl.appendChild(row);
  });
}

function initTheme() {
  const saved = localStorage.getItem("kotha-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  applyTheme(theme);
  $("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("kotha-theme", next);
    applyTheme(next);
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("theme-toggle").textContent = theme === "dark" ? t("theme_light") : t("theme_dark");
}

function populateUiLanguagePickers(selected) {
  ["rail-ui-lang", "opt-ui-lang"].forEach((id) => {
    const sel = $(id);
    if (!sel) return;
    sel.innerHTML = "";
    for (const item of I18n.UI_LANG_LIST) {
      const opt = document.createElement("option");
      opt.value = item.code;
      opt.textContent = item.label;
      if (item.code === selected) opt.selected = true;
      sel.appendChild(opt);
    }
  });
}

function applyUiLanguage(pref) {
  I18n.applyLanguage(pref || "auto");
  applyTheme(document.documentElement.dataset.theme || "light");
  renderStudioState(currentStatus);
  if (cfg) {
    renderProviderSection();
    renderLatestAndHistory();
    refreshPermissions();
  }
}

function performSwitchTab(tabName) {
  activeTab = tabName;
  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".panel").forEach((p) => {
    p.classList.toggle("active", p.id === "tab-" + tabName);
  });
}

function switchTab(tabName) {
  if (tabName === activeTab) return;
  if (dirtyTabs.has(activeTab)) {
    pendingTabSwitch = tabName;
    $("unsaved-modal").hidden = false;
    return;
  }
  performSwitchTab(tabName);
}

async function saveTabByName(tabName) {
  if (tabName === "settings") {
    cfg.uiLanguage = $("opt-ui-lang").value || "auto";
    cfg.preferredMic = $("opt-mic").value;
    cfg.typingMode = $("opt-typing-mode").value;
    cfg.toggleHotkey = $("opt-toggle-hotkey").value.trim() || "Alt+Space";
    cfg.langSwitchHotkey = $("opt-lang-hotkey").value.trim() || "Alt+Shift+L";
    cfg.repasteHotkey = $("opt-repaste-hotkey").value.trim() || "Alt+Shift+V";
    applyUiLanguage(cfg.uiLanguage);
    await persist(t("toast_settings_applied"));
  } else if (tabName === "language") {
    await persist("Language & profiles saved");
  } else if (tabName === "custom") {
    cfg.customInstructions = $("opt-custom-instructions").value;
    await persist("Custom rules saved");
  } else if (tabName === "notes") {
    cfg.scratchpad = $("scratchpad-text").value;
    await persist("Scratchpad saved");
  } else if (tabName === "api") {
    cfg.groqApiKey = $("input-groq-key").value.trim();
    cfg.geminiApiKey = $("input-gemini-key").value.trim();
    cfg.softnoveProxyUrl = $("input-proxy-url").value.trim();
    cfg.softnoveAuthToken = $("input-proxy-token").value.trim();
    await persist("Engine settings saved locally");
  }
  setTabDirty(tabName, false);
}

function initTabs() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  $("modal-btn-save").addEventListener("click", async () => {
    const target = pendingTabSwitch;
    const from = activeTab;
    $("unsaved-modal").hidden = true;
    pendingTabSwitch = null;
    await saveTabByName(from);
    if (target) performSwitchTab(target);
  });

  $("modal-btn-discard").addEventListener("click", async () => {
    const target = pendingTabSwitch;
    $("unsaved-modal").hidden = true;
    pendingTabSwitch = null;
    cfg = await invoke("get_config");
    clearAllDirty();
    hydrateUI();
    showToast(t("toast_discarded"));
    if (target) performSwitchTab(target);
  });

  $("modal-btn-stay").addEventListener("click", () => {
    $("unsaved-modal").hidden = true;
    pendingTabSwitch = null;
  });
}

function languageLabel(code) {
  const found = allLanguages.find((l) => l.code === code);
  return found ? found.nativeName : code.toUpperCase();
}

function populateLanguageSelect(selectEl, selectedCode, filterText = "") {
  const q = filterText.trim().toLowerCase();
  const filtered = q
    ? allLanguages.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.nativeName.toLowerCase().includes(q) ||
          l.code.toLowerCase().includes(q) ||
          l.region.toLowerCase().includes(q)
      )
    : allLanguages;

  selectEl.innerHTML = "";
  for (const lang of filtered) {
    const opt = document.createElement("option");
    opt.value = lang.code;
    opt.textContent = `${lang.nativeName} — ${lang.name}`;
    if (lang.code === selectedCode) opt.selected = true;
    selectEl.appendChild(opt);
  }
}

function renderProviderSection() {
  document.querySelectorAll("#provider-group .seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.provider === cfg.provider);
  });
  $("cfg-free").hidden = cfg.provider !== "free_browser";
  $("cfg-groq").hidden = cfg.provider !== "groq";
  $("cfg-gemini").hidden = cfg.provider !== "gemini";
  $("cfg-proxy").hidden = cfg.provider !== "softnove_proxy";

  const labels = {
    free_browser: "Free (No Key)",
    groq: "Groq AI",
    gemini: "Gemini AI",
    softnove_proxy: "SoftNove Proxy",
  };
  $("rail-provider-badge").textContent = labels[cfg.provider] || cfg.provider;

  const missingKey =
    (cfg.provider === "groq" && !cfg.groqApiKey.trim()) ||
    (cfg.provider === "gemini" && !cfg.geminiApiKey.trim());
  const alertEl = $("home-alert");
  if (missingKey) {
    alertEl.hidden = false;
    alertEl.className = "notice";
    alertEl.textContent = t("alert_missing_key");
  } else {
    alertEl.hidden = true;
  }
}

async function refreshPermissions() {
  try {
    const p = await invoke("get_permissions");

    const accessBadge = $("step-access-badge");
    const accessDesc = $("step-access-desc");
    const btnAllow = $("btn-allow-access");
    const browserBadge = $("step-browser-badge");
    const browserDesc = $("step-browser-desc");
    const backendHelp = $("typing-backend-help");

    if (backendHelp) {
      backendHelp.textContent = `Active OS typing backend (${p.platform}): ${p.typingBackend}`;
    }

    if (p.accessibilityTrusted) {
      accessBadge.className = "step-badge ok";
      accessBadge.textContent = "✓";
      accessDesc.textContent = t("step1_ok", { backend: p.typingBackend });
      btnAllow.hidden = true;
    } else {
      accessBadge.className = "step-badge";
      accessBadge.textContent = "!";
      accessDesc.textContent = t("step1_need");
      btnAllow.hidden = false;
    }

    if (p.browserAvailable) {
      browserBadge.className = "step-badge ok";
      browserBadge.textContent = "✓";
      browserDesc.textContent = t("step2_ok", { browser: p.browserName });
    } else {
      browserBadge.className = "step-badge";
      browserBadge.textContent = "!";
      browserDesc.textContent = t("step2_need");
    }

    // Show setup card automatically whenever Accessibility is missing, unless user dismissed AND all green
    const allGood = p.accessibilityTrusted && p.browserAvailable;
    $("setup-card").hidden = allGood && Boolean(cfg && cfg.onboardingDismissed);
  } catch {
    // Ignore on startup
  }
}

function renderStats() {
  const s = cfg.stats || {};
  const words = s.totalWords || 0;
  const minsAudio = (s.totalAudioMs || 0) / 60000;
  const wpm = minsAudio > 0.02 ? Math.round(words / minsAudio) : 0;
  const savedMins = Math.max(0, Math.round(words / 38 - minsAudio));

  $("stat-words").textContent = words.toLocaleString();
  $("stat-wpm").textContent = wpm;
  $("stat-saved").textContent = `${savedMins}m`;
  $("stat-streak").textContent = `${s.currentStreakDays || 0}d`;
}

function renderStudioState(state) {
  currentStatus = state;
  const hero = $("studio-hero");
  const statusEl = $("studio-status-text");
  const btn = $("btn-toggle-rec");

  hero.classList.toggle("is-recording", state === "recording");
  if (state === "recording") {
    statusEl.textContent = t("status_listening");
    btn.textContent = t("btn_stop");
  } else if (state === "processing") {
    statusEl.textContent = t("status_processing");
    btn.textContent = t("btn_working");
  } else if (state === "standby") {
    statusEl.textContent = t("status_standby");
    btn.textContent = t("btn_start");
  } else {
    statusEl.textContent = t("status_ready");
    btn.textContent = t("btn_start");
  }
}

function renderLatestAndHistory() {
  const list = $("history-list");
  list.innerHTML = "";

  if (!cfg.history || cfg.history.length === 0) {
    $("latest-empty").hidden = false;
    $("latest-content").hidden = true;
    list.innerHTML = `<div class="empty-state">${escapeHtml(t("history_empty"))}</div>`;
    return;
  }

  $("latest-empty").hidden = true;
  $("latest-content").hidden = false;
  $("latest-text").textContent = cfg.history[0].finalText;

  for (const item of cfg.history) {
    const row = document.createElement("div");
    row.className = "list-item";
    row.innerHTML = `
      <div class="list-item-main">
        <strong>${escapeHtml(item.finalText)}</strong>
        <span>${escapeHtml(item.timestamp)} · ${escapeHtml(item.activeApp)} · ${escapeHtml(languageLabel(item.language))} · ${item.wordCount} words</span>
      </div>
      <div style="display:flex;gap:6px;flex:none;">
        <button class="btn sm subtle" data-copy>Copy</button>
        <button class="btn sm secondary" data-paste>Paste</button>
      </div>
    `;
    row.querySelector("[data-copy]").addEventListener("click", async () => {
      await navigator.clipboard.writeText(item.finalText);
      showToast("Copied");
    });
    row.querySelector("[data-paste]").addEventListener("click", async () => {
      await invoke("paste_text_now", { text: item.finalText });
      showToast("Pasted");
    });
    list.appendChild(row);
  }
}

function renderCustomLists() {
  // Favorite languages
  const favWrap = $("fav-lang-chips");
  favWrap.innerHTML = "";
  (cfg.favoriteLanguages || []).forEach((code, idx) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.innerHTML = `<span>${escapeHtml(languageLabel(code))}</span><button type="button" aria-label="Remove ${escapeHtml(languageLabel(code))}" title="Remove">×</button>`;
    chip.querySelector("button").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (cfg.favoriteLanguages.length <= 1) {
        showToast(t("toast_fav_min"));
        return;
      }
      cfg.favoriteLanguages.splice(idx, 1);
      renderCustomLists();
      setTabDirty("language", true);
    });
    favWrap.appendChild(chip);
  });

  // Personal Dictionary
  const dictWrap = $("dict-chips");
  dictWrap.innerHTML = "";
  (cfg.personalDictionary || []).forEach((word, idx) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.innerHTML = `<span>${escapeHtml(word)}</span><button type="button" aria-label="Remove ${escapeHtml(word)}" title="Remove">×</button>`;
    chip.querySelector("button").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      cfg.personalDictionary.splice(idx, 1);
      renderCustomLists();
      setTabDirty("custom", true);
    });
    dictWrap.appendChild(chip);
  });

  // Replacements
  const repList = $("replacements-list");
  repList.innerHTML = "";
  if (!cfg.replacements.length) {
    repList.innerHTML = '<div class="empty-state">No replacement rules yet.</div>';
  }
  cfg.replacements.forEach((r, idx) => {
    const row = document.createElement("div");
    row.className = "list-item";
    row.innerHTML = `
      <div class="list-item-main"><strong>${escapeHtml(r.from)} → ${escapeHtml(r.to)}</strong></div>
      <button class="btn sm danger" type="button">Remove</button>
    `;
    row.querySelector("button").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      cfg.replacements.splice(idx, 1);
      renderCustomLists();
      setTabDirty("custom", true);
    });
    repList.appendChild(row);
  });

  // Snippets
  const snipList = $("snippets-list");
  snipList.innerHTML = "";
  if (!cfg.snippets.length) {
    snipList.innerHTML = '<div class="empty-state">No voice snippets yet.</div>';
  }
  cfg.snippets.forEach((s, idx) => {
    const row = document.createElement("div");
    row.className = "list-item";
    row.innerHTML = `
      <div class="list-item-main">
        <strong>“${escapeHtml(s.trigger)}”</strong>
        <span>${escapeHtml(s.expansion)}</span>
      </div>
      <button class="btn sm danger" type="button">Remove</button>
    `;
    row.querySelector("button").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      cfg.snippets.splice(idx, 1);
      renderCustomLists();
      setTabDirty("custom", true);
    });
    snipList.appendChild(row);
  });

  // App profiles
  const profList = $("profiles-list");
  profList.innerHTML = "";
  if (!cfg.appProfiles.length) {
    profList.innerHTML = '<div class="empty-state">No per-app rules yet.</div>';
  }
  cfg.appProfiles.forEach((p, idx) => {
    const row = document.createElement("div");
    row.className = "list-item";
    row.innerHTML = `
      <div class="list-item-main">
        <strong>${escapeHtml(p.appPattern)}</strong>
        <span>${escapeHtml(languageLabel(p.language))} · ${escapeHtml(p.style)}</span>
      </div>
      <button class="btn sm danger" type="button">Remove</button>
    `;
    row.querySelector("button").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      cfg.appProfiles.splice(idx, 1);
      renderCustomLists();
      setTabDirty("language", true);
    });
    profList.appendChild(row);
  });
}

function hydrateUI() {
  populateUiLanguagePickers(cfg.uiLanguage || "auto");
  I18n.applyLanguage(cfg.uiLanguage || "auto");
  applyTheme(document.documentElement.dataset.theme || "light");

  populateLanguageSelect($("quick-language"), cfg.language);
  populateLanguageSelect($("full-language"), cfg.language);
  populateLanguageSelect($("fav-lang-picker"), "bn");
  populateLanguageSelect($("new-profile-lang"), "auto");

  $("btn-cycle-lang").textContent = languageLabel(cfg.language);
  $("quick-style").value = cfg.writingStyle;
  $("hint-hotkey").textContent = cfg.toggleHotkey;
  $("hint-lang-hk").textContent = cfg.langSwitchHotkey;

  $("quick-auto-punct").checked = cfg.autoPunctuation !== false;
  $("quick-mix-english").checked = cfg.mixEnglishInBangla !== false;
  $("quick-wake-word").checked = Boolean(cfg.wakeWordEnabled);

  $("opt-auto-punct").checked = cfg.autoPunctuation !== false;
  $("opt-mix-english").checked = cfg.mixEnglishInBangla !== false;
  $("opt-wake-word").checked = Boolean(cfg.wakeWordEnabled);
  $("opt-ai-cleanup").checked = cfg.aiCleanupEnabled;
  $("opt-preserve-clipboard").checked = cfg.preserveClipboard;
  $("opt-whisper-mode").checked = cfg.whisperMode;
  $("opt-scratchpad-mode").checked = cfg.scratchpadMode;
  $("opt-floating-pill").checked = cfg.showFloatingPill;
  $("opt-always-pill").checked = Boolean(cfg.alwaysShowPill);
  $("opt-sound-feedback").checked = cfg.soundFeedback;
  $("opt-voice-commands").checked = cfg.voiceCommandsEnabled !== false;
  $("opt-auto-send").checked = cfg.autoSendTrigger;
  $("opt-zero-retention").checked = cfg.privacyZeroRetention;
  $("opt-typing-mode").value = cfg.typingMode || "smart";
  $("opt-toggle-hotkey").value = cfg.toggleHotkey || "Alt+Space";
  $("opt-lang-hotkey").value = cfg.langSwitchHotkey || "Alt+Shift+L";
  $("opt-repaste-hotkey").value = cfg.repasteHotkey || "Alt+Shift+V";
  $("opt-custom-instructions").value = cfg.customInstructions || "";

  $("input-groq-key").value = cfg.groqApiKey || "";
  $("input-gemini-key").value = cfg.geminiApiKey || "";
  $("input-proxy-url").value = cfg.softnoveProxyUrl || "";
  $("input-proxy-token").value = cfg.softnoveAuthToken || "";
  $("scratchpad-text").value = cfg.scratchpad || "";

  renderProviderSection();
  renderStats();
  renderLatestAndHistory();
  renderCustomLists();
}

async function persist(toastMsg = "Saved") {
  await invoke("save_app_config", { newConfig: cfg });
  $("hint-hotkey").textContent = cfg.toggleHotkey;
  $("hint-lang-hk").textContent = cfg.langSwitchHotkey;
  renderProviderSection();
  if (toastMsg) showToast(toastMsg);
}

async function loadMicrophones() {
  const mics = await invoke("get_microphones");
  const sel = $("opt-mic");
  sel.innerHTML = '<option value="">System Default Microphone</option>';
  for (const name of mics) {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    if (name === cfg.preferredMic) opt.selected = true;
    sel.appendChild(opt);
  }
}

async function runMicTest(targetDescEl = null) {
  const label = $("mic-meter-label");
  const fill = $("mic-meter-fill");
  label.textContent = "Listening 1s…";
  fill.style.width = "18%";
  if (targetDescEl) targetDescEl.textContent = t("toast_mic_listening");
  try {
    const res = await invoke("test_microphone", { preferredMic: cfg.preferredMic || "" });
    const pct = Math.max(4, res.peakPercent || 0);
    fill.style.width = `${pct}%`;
    label.textContent = `${pct}% peak`;
    const msg =
      pct >= 12
        ? t("toast_mic_ok", { dev: res.deviceName, pct })
        : t("toast_mic_low", { dev: res.deviceName, pct });
    if (targetDescEl) targetDescEl.textContent = msg;
    showToast(msg);
  } catch (err) {
    fill.style.width = "0%";
    label.textContent = "Error";
    if (targetDescEl) targetDescEl.textContent = String(err);
    showToast(String(err));
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function bindEvents() {
  $("btn-toggle-rec").addEventListener("click", async () => {
    try {
      await invoke("toggle_dictation");
    } catch (err) {
      showToast(String(err));
    }
  });

  $("btn-cycle-lang").addEventListener("click", async () => {
    const next = await invoke("cycle_language");
    cfg.language = next;
    hydrateUI();
    showToast(`Language: ${languageLabel(next)}`);
  });

  $("btn-goto-engine").addEventListener("click", () => switchTab("api"));
  $("btn-open-settings-quick").addEventListener("click", () => switchTab("settings"));

  $("btn-dismiss-setup").addEventListener("click", async () => {
    cfg.onboardingDismissed = true;
    $("setup-card").hidden = true;
    await persist("Setup guide hidden (Settings থেকে আবার দেখতে পারবেন)");
  });

  $("btn-show-setup").addEventListener("click", async () => {
    cfg.onboardingDismissed = false;
    await persist("");
    switchTab("home");
    $("setup-card").hidden = false;
  });

  $("quick-language").addEventListener("change", async (e) => {
    cfg.language = e.target.value;
    $("full-language").value = cfg.language;
    $("btn-cycle-lang").textContent = languageLabel(cfg.language);
    await persist("Language updated");
  });

  $("full-language").addEventListener("change", (e) => {
    cfg.language = e.target.value;
    $("quick-language").value = cfg.language;
    $("btn-cycle-lang").textContent = languageLabel(cfg.language);
    setTabDirty("language", true);
  });

  $("lang-search").addEventListener("input", (e) => {
    populateLanguageSelect($("full-language"), cfg.language, e.target.value);
  });

  $("quick-style").addEventListener("change", async (e) => {
    cfg.writingStyle = e.target.value;
    await persist("Writing style updated");
  });

  const bindPairedToggle = (ids, key) => {
    ids.forEach((id) => {
      $(id).addEventListener("change", async (e) => {
        cfg[key] = e.target.checked;
        ids.forEach((other) => {
          if (other !== id) $(other).checked = cfg[key];
        });
        await persist("Saved");
      });
    });
  };

  bindPairedToggle(["quick-auto-punct", "opt-auto-punct"], "autoPunctuation");
  bindPairedToggle(["quick-mix-english", "opt-mix-english"], "mixEnglishInBangla");
  bindPairedToggle(["quick-wake-word", "opt-wake-word"], "wakeWordEnabled");

  const bindToggle = (id, key) => {
    $(id).addEventListener("change", async (e) => {
      cfg[key] = e.target.checked;
      await persist("Saved");
    });
  };
  bindToggle("opt-ai-cleanup", "aiCleanupEnabled");
  bindToggle("opt-preserve-clipboard", "preserveClipboard");
  bindToggle("opt-whisper-mode", "whisperMode");
  bindToggle("opt-scratchpad-mode", "scratchpadMode");
  bindToggle("opt-floating-pill", "showFloatingPill");
  bindToggle("opt-always-pill", "alwaysShowPill");
  bindToggle("opt-sound-feedback", "soundFeedback");
  bindToggle("opt-voice-commands", "voiceCommandsEnabled");
  bindToggle("opt-auto-send", "autoSendTrigger");
  bindToggle("opt-zero-retention", "privacyZeroRetention");

  ["opt-toggle-hotkey", "opt-lang-hotkey", "opt-repaste-hotkey"].forEach((id) => {
    $(id).addEventListener("input", () => setTabDirty("settings", true));
  });
  ["input-groq-key", "input-gemini-key", "input-proxy-url", "input-proxy-token"].forEach((id) => {
    $(id).addEventListener("input", () => setTabDirty("api", true));
  });
  $("opt-custom-instructions").addEventListener("input", () => setTabDirty("custom", true));
  $("scratchpad-text").addEventListener("input", () => setTabDirty("notes", true));

  $("opt-mic").addEventListener("change", async (e) => {
    cfg.preferredMic = e.target.value;
    await persist("Microphone updated");
  });

  $("opt-typing-mode").addEventListener("change", async (e) => {
    cfg.typingMode = e.target.value;
    await persist("Typing mode updated");
  });

  $("btn-test-mic").addEventListener("click", () => runMicTest($("step-mic-desc")));
  $("btn-quick-mic-test").addEventListener("click", () => runMicTest($("step-mic-desc")));

  ["rail-ui-lang", "opt-ui-lang"].forEach((id) => {
    $(id).addEventListener("change", async (e) => {
      cfg.uiLanguage = e.target.value;
      populateUiLanguagePickers(cfg.uiLanguage);
      applyUiLanguage(cfg.uiLanguage);
      await persist(t("toast_saved"));
    });
  });

  $("btn-save-settings").addEventListener("click", () => saveTabByName("settings"));

  $("btn-reset-pill").addEventListener("click", async () => {
    await invoke("reset_pill_position");
    showToast("Floating mic position reset");
  });

  $("btn-reset-stats").addEventListener("click", async () => {
    cfg = await invoke("reset_stats");
    renderStats();
    showToast(t("toast_stats_reset"));
  });

  $("btn-copy-latest").addEventListener("click", async () => {
    if (cfg.history[0]) {
      await navigator.clipboard.writeText(cfg.history[0].finalText);
      showToast("Copied");
    }
  });

  $("btn-repaste-latest").addEventListener("click", async () => {
    try {
      await invoke("repaste_last");
      showToast("Pasted");
    } catch (err) {
      showToast(String(err));
    }
  });

  // Language & Profile edits
  $("btn-add-fav-lang").addEventListener("click", () => {
    const code = $("fav-lang-picker").value;
    if (code && !cfg.favoriteLanguages.includes(code)) {
      cfg.favoriteLanguages.push(code);
      renderCustomLists();
      setTabDirty("language", true);
    }
  });

  $("btn-add-profile").addEventListener("click", () => {
    const appPattern = $("new-profile-app").value.trim();
    if (!appPattern) return;
    cfg.appProfiles.push({
      appPattern,
      language: $("new-profile-lang").value,
      style: $("new-profile-style").value,
    });
    $("new-profile-app").value = "";
    renderCustomLists();
    setTabDirty("language", true);
  });

  $("btn-save-lang").addEventListener("click", () => saveTabByName("language"));

  // Dictionary, Replacements & Snippets
  $("btn-add-dict").addEventListener("click", () => {
    const w = $("new-dict-word").value.trim();
    if (w && !cfg.personalDictionary.includes(w)) {
      cfg.personalDictionary.push(w);
      $("new-dict-word").value = "";
      renderCustomLists();
      setTabDirty("custom", true);
    }
  });

  $("btn-add-rep").addEventListener("click", () => {
    const from = $("new-rep-from").value.trim();
    const to = $("new-rep-to").value.trim();
    if (!from || !to) return;
    cfg.replacements.push({ from, to });
    $("new-rep-from").value = "";
    $("new-rep-to").value = "";
    renderCustomLists();
    setTabDirty("custom", true);
  });

  $("btn-add-snip").addEventListener("click", () => {
    const trigger = $("new-snip-trigger").value.trim();
    const expansion = $("new-snip-expansion").value.trim();
    if (!trigger || !expansion) return;
    cfg.snippets.push({ trigger, expansion });
    $("new-snip-trigger").value = "";
    $("new-snip-expansion").value = "";
    renderCustomLists();
    setTabDirty("custom", true);
  });

  $("btn-save-custom").addEventListener("click", () => saveTabByName("custom"));

  $("btn-export-json").addEventListener("click", async () => {
    const json = await invoke("export_settings_json");
    const box = $("json-io-box");
    box.hidden = false;
    box.value = json;
    await navigator.clipboard.writeText(json);
    showToast("Backup JSON copied (API keys excluded)");
  });

  $("btn-import-json").addEventListener("click", async () => {
    const box = $("json-io-box");
    if (box.hidden) {
      box.hidden = false;
      box.value = "";
      box.focus();
      showToast("Paste JSON below, then click Import JSON again");
      return;
    }
    try {
      cfg = await invoke("import_settings_json", { jsonStr: box.value });
      box.hidden = true;
      hydrateUI();
      showToast("Settings imported");
    } catch (err) {
      showToast(String(err));
    }
  });

  // Scratchpad & History
  $("btn-save-scratchpad").addEventListener("click", () => saveTabByName("notes"));

  $("btn-copy-scratchpad").addEventListener("click", async () => {
    await navigator.clipboard.writeText($("scratchpad-text").value);
    showToast("Scratchpad copied");
  });

  $("btn-clear-scratchpad").addEventListener("click", async () => {
    cfg.scratchpad = "";
    $("scratchpad-text").value = "";
    await persist("Scratchpad cleared");
  });

  $("btn-clear-history").addEventListener("click", async () => {
    await invoke("clear_history");
    cfg.history = [];
    renderLatestAndHistory();
    showToast("Local history deleted");
  });

  $("btn-allow-access").addEventListener("click", async () => {
    await invoke("open_permission_settings", { kind: "accessibility" });
    showToast("System Settings -> Accessibility-তে Kotha চালু করুন");
  });

  $("btn-allow-mic").addEventListener("click", async () => {
    await invoke("open_permission_settings", { kind: "microphone" });
  });

  $("btn-test-cursor-paste").addEventListener("click", async () => {
    const pad = $("try-pad");
    pad.focus();
    setTimeout(async () => {
      try {
        const res = await invoke("paste_text_now", {
          text: t("sample_paste_text"),
        });
        if (res === "copied_needs_accessibility") {
          showToast(t("toast_needs_access"));
        } else {
          showToast(t("toast_autotype_ok"));
        }
        refreshPermissions();
      } catch (err) {
        showToast(String(err));
      }
    }, 120);
  });

  $("btn-clear-try-pad").addEventListener("click", () => {
    $("try-pad").value = "";
    $("try-pad").focus();
  });

  // Engine & Privacy
  document.querySelectorAll("#provider-group .seg-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      cfg.provider = btn.dataset.provider;
      renderProviderSection();
      await persist("Engine updated");
    });
  });

  $("btn-save-api").addEventListener("click", () => saveTabByName("api"));

  $("btn-test-api").addEventListener("click", async () => {
    cfg.groqApiKey = $("input-groq-key").value.trim();
    cfg.geminiApiKey = $("input-gemini-key").value.trim();
    cfg.softnoveProxyUrl = $("input-proxy-url").value.trim();
    cfg.softnoveAuthToken = $("input-proxy-token").value.trim();
    await persist("");

    const out = $("api-test-result");
    out.hidden = false;
    out.className = "notice";
    out.textContent = "Testing connection…";
    try {
      const msg = await invoke("test_connection");
      out.textContent = msg;
    } catch (err) {
      out.className = "notice error";
      out.textContent = String(err);
    }
  });

  // Update checker (Sidebar button + Settings Refresh button + Studio Banner)
  $("btn-check-updates").addEventListener("click", () => runUpdateCheck(true));
  $("btn-refresh-updates").addEventListener("click", () => runUpdateCheck(true));
  $("btn-dismiss-update").addEventListener("click", () => {
    $("update-banner").hidden = true;
  });
  $("btn-download-update").addEventListener("click", () => installUpdateNow());
  $("btn-settings-install-update").addEventListener("click", () => installUpdateNow());
  $("btn-banner-notes").addEventListener("click", () => openReleaseNotes());
  $("btn-settings-release-notes").addEventListener("click", () => openReleaseNotes());
}

let lastUpdateInfo = null;

function setCheckingVisual(active) {
  $("btn-check-updates")?.classList.toggle("is-checking", active);
  $("btn-refresh-updates")?.classList.toggle("is-checking", active);
  if ($("btn-refresh-updates")) $("btn-refresh-updates").disabled = active;
}

async function openReleaseNotes() {
  const url = (lastUpdateInfo && lastUpdateInfo.releaseUrl) || "https://kotha.softnove.com/releases";
  try {
    await invoke("open_external_url", { url });
  } catch (err) {
    showToast(String(err));
  }
}

async function installUpdateNow() {
  if (!lastUpdateInfo || !lastUpdateInfo.downloadUrl) return;
  const ver = lastUpdateInfo.latestVersion;
  const pill = $("update-status-pill");
  const btns = [$("btn-download-update"), $("btn-settings-install-update")].filter(Boolean);
  btns.forEach((b) => { b.disabled = true; });
  if (pill) {
    pill.className = "update-pill available";
    pill.textContent = t("upd_status_downloading");
  }
  showToast(t("upd_toast_downloading", { ver }));
  try {
    await invoke("download_and_open_update", { downloadUrl: lastUpdateInfo.downloadUrl });
    showToast(t("upd_toast_opened"));
  } catch (err) {
    // Fallback to browser download if direct write fails
    try {
      await invoke("open_external_url", { url: lastUpdateInfo.downloadUrl });
      showToast(t("upd_toast_downloading", { ver }));
    } catch {
      showToast(String(err));
    }
  } finally {
    btns.forEach((b) => { b.disabled = false; });
    if (pill && lastUpdateInfo.updateAvailable) {
      pill.textContent = t("upd_status_available", { ver });
    }
  }
}

async function runUpdateCheck(manual = false) {
  const verBtn = $("btn-check-updates");
  const verLabel = $("rail-version-label");
  const pill = $("update-status-pill");
  const desc = $("update-status-desc");
  const curLabel = $("update-current-label");
  const actionRow = $("update-action-row");

  setCheckingVisual(true);
  if (pill) {
    pill.className = "update-pill";
    pill.textContent = t("upd_status_checking");
  }
  if (manual) showToast(t("upd_toast_checking"));

  try {
    const info = await invoke("check_for_updates");
    lastUpdateInfo = info;
    const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (curLabel) curLabel.textContent = `Kotha v${info.currentVersion}`;
    if (verLabel) verLabel.textContent = `v${info.currentVersion}`;

    if (info.updateAvailable) {
      verBtn?.classList.add("has-update");
      if (verLabel) verLabel.textContent = `v${info.latestVersion} ↑`;
      if (pill) {
        pill.className = "update-pill available";
        pill.textContent = t("upd_status_available", { ver: info.latestVersion });
      }
      if (desc) {
        desc.textContent = info.releaseTitle
          ? `${t("upd_desc_available", { ver: info.latestVersion })} (${info.releaseTitle})`
          : t("upd_desc_available", { ver: info.latestVersion });
      }
      if (actionRow) actionRow.hidden = false;

      $("update-banner-title").textContent = `Kotha v${info.latestVersion} — ${info.releaseTitle || t("upd_toast_found", { ver: info.latestVersion })}`;
      $("update-banner-sub").textContent = t("upd_desc_available", { ver: info.latestVersion });
      $("update-banner").hidden = false;
      if (manual) showToast(t("upd_toast_found", { ver: info.latestVersion }));
    } else {
      verBtn?.classList.remove("has-update");
      if (pill) {
        pill.className = "update-pill ok";
        pill.textContent = t("upd_status_latest");
      }
      if (desc) {
        desc.textContent = t("upd_desc_latest", { ver: info.currentVersion, time: nowTime });
      }
      if (actionRow) actionRow.hidden = true;
      $("update-banner").hidden = true;
      if (manual) showToast(t("upd_toast_latest", { ver: info.currentVersion }));
    }
  } catch (err) {
    if (pill) {
      pill.className = "update-pill err";
      pill.textContent = t("upd_status_error");
    }
    if (desc) desc.textContent = String(err);
    if (manual) showErrorToast(String(err), "updater");
  } finally {
    setCheckingVisual(false);
  }
}

async function boot() {
  initTheme();
  initTabs();
  allLanguages = await invoke("get_languages");
  cfg = await invoke("get_config");
  hydrateUI();
  try {
    const st = await invoke("get_status");
    renderStudioState(st);
  } catch {}
  await loadMicrophones();
  await refreshPermissions();
  await refreshErrorLog();
  setInterval(refreshPermissions, 3000);
  bindEvents();
  $("btn-report-latest-error")?.addEventListener("click", (e) => {
    reportErrorById(recentErrors[0]?.id || null, e.currentTarget);
  });
  $("btn-clear-errors")?.addEventListener("click", async () => {
    await invoke("clear_recent_errors");
    await refreshErrorLog();
  });
  setTimeout(() => runUpdateCheck(false), 3000);
  setInterval(() => runUpdateCheck(false), 6 * 60 * 60 * 1000);

  await listen("kotha:status", ({ payload }) => renderStudioState(payload));
  await listen("kotha:interim", ({ payload }) => {
    $("studio-status-text").textContent = String(payload || "Listening…");
  });
  await listen("kotha:needs-accessibility", () => {
    showToast(t("toast_needs_access"));
    refreshPermissions();
  });
  await listen("kotha:language-changed", ({ payload }) => {
    cfg.language = payload;
    hydrateUI();
  });
  await listen("kotha:dictation-complete", async () => {
    cfg = await invoke("get_config");
    hydrateUI();
  });
  await listen("kotha:error", ({ payload }) => {
    showErrorToast(payload, "backend");
  });
  await listen("kotha:config-updated", async () => {
    cfg = await invoke("get_config");
    hydrateUI();
    try {
      const st = await invoke("get_status");
      renderStudioState(st);
    } catch {}
  });
  await listen("kotha:trigger-update-check", () => {
    switchTab("settings");
    $("update-settings-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
    runUpdateCheck(true);
  });
}

boot();
