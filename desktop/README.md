# Kotha Desktop (by SoftNove)

Ultra-lightweight, privacy-first **AI Voice Writing Assistant** built with **Rust + Tauri v2**.
Works across **macOS, Windows, and Linux** in **100+ languages** (including Bangla, English, Banglish, Hindi, Arabic, and automatic code-switching).

## Why Kotha vs Wispr Flow?

| Metric | Wispr Flow (Electron) | Kotha Desktop (Rust + Tauri v2) |
| --- | --- | --- |
| Disk / Installer Size | ~200–500 MB | **~6–12 MB** |
| Background Idle RAM | ~800 MB – 2 GB | **~10–25 MB** (WebView closes cleanly when hidden) |
| Languages | 100+ | **100+ (Auto-detect & code-switching)** |
| Data Privacy | Cloud account required | **100% local keys, dictionary, snippets & history** |
| Cost | Paid subscription | **100% Free** (BYOK Groq 8 hrs/day free or Gemini Free + optional SoftNove Proxy) |

## Included Features
- **Global Hotkeys:** `Alt+Space` (Start/Stop), `Alt+Shift+L` (Cycle favorite languages), `Alt+Shift+V` (Re-paste last dictation), `Esc` (Cancel).
- **Floating Pill HUD:** SoftNove pine-emerald pill with live acoustic waveform bars.
- **Smart Paste & Clipboard Restore:** Preserves and restores your previous clipboard automatically.
- **Wispr-Grade AI Cleanup:** Filler removal, verbal self-correction, auto lists & punctuation, 6 writing styles, Personal Dictionary hints, and Per-App Auto Profiles (Power Mode).
- **Zero-Latency Rule Engine:** Whisper hallucination guard, Bangla + English spoken punctuation, deterministic word replacements, voice snippets, and “Press Enter / সেন্ড করো” auto-send.
- **Whisper / Quiet Room Mode & Bluetooth Mic Lock:** Built-in mic locking so AirPods stay in stereo quality.
- **Voice Scratchpad, Local Stats & Daily Streak, Zero-Retention Privacy Mode & JSON Backup.**

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Optional SoftNove Cloudflare Proxy (`proxy-worker/`)

```bash
cd proxy-worker
npx wrangler secret put GROQ_API_KEY
npx wrangler deploy
```
