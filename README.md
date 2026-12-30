<p align="center">
  <a href="https://kotha.softnove.com"><img src="store/banner.png" alt="Kotha. Say it, and it’s written." width="100%"></a>
</p>

<p align="center">
  <a href="https://kotha.softnove.com"><b>Website</b></a> &nbsp;&nbsp;
  <a href="#install-the-chrome-extension"><b>Extension</b></a> &nbsp;&nbsp;
  <a href="#the-desktop-app"><b>Desktop app</b></a> &nbsp;&nbsp;
  <a href="https://kotha.softnove.com/privacy"><b>Privacy</b></a> &nbsp;&nbsp;
  <a href="https://kotha.softnove.com/releases"><b>What’s new</b></a> &nbsp;&nbsp;
  <a href="CONTRIBUTING.md"><b>Contribute</b></a> &nbsp;&nbsp;
  <a href="https://kotha.softnove.com/report"><b>Report a problem</b></a>
</p>

# Kotha: Voice to Text

Kotha (কথা, “words”) types what you say. It is free and comes in two forms:

- **A Chrome extension (v1.8.2)** that puts a mic on every text box: in a chat, an email, a comment or a form.
- **A native Rust desktop app (v1.8.2 · ~5.2 MB · ~24 MB RAM)** for Mac, Windows and Linux that types in every program on your computer — 100% free with zero API key, or optional free Groq/Gemini BYOK AI for 100+ languages.

It writes in **45+ free / 100+ AI languages**, has an **11-language app interface**, supports **hands-free voice commands** (`Kotha stop`, `Kotha open`, `Send now`, `Undo last`), and adds automatic punctuation. The [website](https://kotha.softnove.com) speaks 40 languages too.

العربية &nbsp;বাংলা &nbsp;中文 &nbsp;Čeština &nbsp;Deutsch &nbsp;Ελληνικά &nbsp;English &nbsp;Español &nbsp;فارسی &nbsp;Filipino &nbsp;Français &nbsp;ગુજરાતી &nbsp;עברית &nbsp;हिन्दी &nbsp;Magyar &nbsp;Bahasa Indonesia &nbsp;Italiano &nbsp;日本語 &nbsp;ಕನ್ನಡ &nbsp;한국어 &nbsp;മലയാളം &nbsp;मराठी &nbsp;Bahasa Melayu &nbsp;नेपाली &nbsp;Nederlands &nbsp;Polski &nbsp;Português &nbsp;Română &nbsp;Русский &nbsp;සිංහල &nbsp;Svenska &nbsp;Kiswahili &nbsp;தமிழ் &nbsp;తెలుగు &nbsp;ไทย &nbsp;Türkçe &nbsp;Українська &nbsp;اردو &nbsp;Tiếng Việt

<p align="center">
  <img src="site/public/img/demo.webp" alt="Spoken Bangla being typed into a chat, with the English words in English" width="860">
</p>

## What it writes

| You say | Language menu | Kotha types |
| --- | --- | --- |
| are you bringing the report | English | Are you bringing the report? |
| wann kommst du | Deutsch | Wann kommst du? |
| 明日来ますか | 日本語 | 明日来ますか？ |
| آپ کب آئیں گے | اردو | آپ کب آئیں گے؟ |
| কাল অফিসে মিটিং আছে | বাংলা + English | কাল office-এ meeting আছে। |
| আজকের কাজটা শেষ করে ফোন দিব | Banglish | Ajker kaj ta shesh kore phone dibo. |
| তুমি কখন আসবে | শুধু বাংলা অক্ষর | তুমি কখন আসবে? |

## Features

<table>
  <tr>
    <td width="50%"><img src="store/screenshot-1-mixed.png" alt="A Bangla message with office, meeting, report and email in English"></td>
    <td width="50%"><img src="store/screenshot-3-banglish.png" alt="A Bangla sentence typed in Banglish"></td>
  </tr>
  <tr>
    <td valign="top"><b>English words stay English.</b> Kotha knows 4,208 English words that people use in Bangla, and types them in English. The list is the same in Chrome and in the Rust desktop app.</td>
    <td valign="top"><b>Natural Banglish.</b> Speak Bangla and get it in English letters, spelled the way people write in chats.</td>
  </tr>
  <tr>
    <td><img src="store/screenshot-4-english.png" alt="An English message with a comma, a full stop and a question mark"></td>
    <td><img src="store/screenshot-5-shortcuts.png" alt="The keyboard shortcuts"></td>
  </tr>
  <tr>
    <td valign="top"><b>Punctuation without typing.</b> Pause, and Kotha adds the mark your language uses. You can also say “comma” or “দাঁড়ি”.</td>
    <td valign="top"><b>No mouse needed.</b> Start, stop and change language from the keyboard.</td>
  </tr>
</table>

- **Starts in your language.** Hindi in India, Urdu in Pakistan, Japanese in Japan. Kotha reads the country from your computer’s time zone, so it asks for no location permission.
- **Out of your way.** Drag the mic anywhere. Kotha remembers the place on each site.
- **One permission for every site.** Allow the microphone once and it works everywhere.
- **Private.** There is no account, server, advertising or tracking. Password fields never get a mic.

## Install the Chrome extension

Kotha is not in the Chrome Web Store yet, so you add it by hand. It takes about two minutes.

1. [Download kotha.zip](https://accounts.softnove.com/download/kotha.zip) and unzip it. Keep the folder, because Chrome runs Kotha from there.
2. Open `chrome://extensions` and turn on **Developer mode** at the top right.
3. Choose **Load unpacked** and select the unzipped folder.
4. On the page that opens, click **Allow microphone**.

**To update,** download the new file, replace the contents of the folder, and press the reload button on Kotha’s card in `chrome://extensions`. Then refresh the tabs you have open.

## Use it

1. Click a text box.
2. Click the mic on its corner, or press `Ctrl` twice.
3. Speak. Press `Esc` or **Stop** to finish.

| Keys | What they do |
| --- | --- |
| `Ctrl` `Ctrl` | Start or stop, in a text box |
| `Alt` `Shift` `V` (`⌥` `⇧` `V` on a Mac) | Start or stop, anywhere in Chrome. Change it on `chrome://extensions/shortcuts` |
| `Alt` `Shift` `L` | While dictating, switch between your last two languages |
| `Esc` | Stop |

Dictation also stops when you leave the tab. If no text box is selected, Kotha keeps the words and offers **Copy**.

<details>
<summary><b>Punctuation in detail</b></summary>

<br>

Pause at the end of a sentence and Kotha adds the mark your language uses: । in Bangla and Hindi, ؟ in Urdu and Arabic, 。 in Japanese and Chinese, ¿…? in Spanish. Short cheers such as “happy birthday” get an exclamation mark, and some commas are added. It guesses from the words, so check important messages.

You can also say the mark, in the language you are dictating:

| Mark | Bangla | English |
| --- | --- | --- |
| । or . | দাঁড়ি | full stop |
| , | কমা | comma |
| ? | প্রশ্নবোধক চিহ্ন | question mark |
| ! | বিস্ময়বোধক চিহ্ন | exclamation mark |
| “ ” | উদ্ধৃতি শুরু, উদ্ধৃতি শেষ | open quote, close quote |
| ( ) | বন্ধনী শুরু, বন্ধনী শেষ | open bracket, close bracket |
| - – | হাইফেন, ড্যাশ | hyphen, em dash |
| ; : … / | সেমিকোলন, কোলন, ডট ডট ডট, স্ল্যাশ | semicolon, colon, dot dot dot, forward slash |

Search boxes and single-line fields get no automatic marks. Thai has none, because Thai does not end sentences with a mark.

</details>

## The desktop app

<p align="center">
  <img src="site/public/img/desktop-live.webp" alt="The Kotha bar at the top of the screen while spoken Bangla is typed into a letter" width="860">
</p>

The desktop app is rebuilt natively in **Rust + Tauri v2 (~5.2 MB installer, ~24 MB RAM)** — ~50× smaller on disk and ~8× lighter in RAM than Electron.

The first time you open it, a 1-minute **Quick Setup Checklist** guides you through permissions and a 1-click microphone test. After that it waits quietly in the menu bar on a Mac, or beside the clock on Windows. Click where you write, press `Alt` `Space` (`⌥` `Space` on a Mac) and speak. A draggable shadowless floating bar shows what it hears without stealing cursor focus. Press `Esc`, press `Alt` `Space` again, or say **“Kotha stop”** / **“কথা স্টপ”** to finish.

- **Hands-free Voice Commands:** Say `Kotha stop` / `কথা স্টপ` (stop), `Kotha open` / `কথা ওপেন` (open window), `Send now` / `সেন্ড নাও` (press Enter), or `Undo last` / `মুছে ফেলো` (undo).
- **11-Language App Interface:** Switch all menus, guides, and settings between English, বাংলা, हिन्दी, Español, Français, Deutsch, العربية (RTL), 中文, 日本語, Português, and Bahasa Indonesia.
- **Zero-Key Free + Optional $0 AI Mode:** Works 100% free with zero API key out of the box, or add your own free Groq (8 hrs/day) or Gemini API key locally in **Engine & Privacy** for 100+ language auto-detection and Wispr-grade AI cleanup. Keys stay strictly on your computer.

<p align="center">
  <img src="site/public/img/settings.webp" alt="The Kotha window with the tabs Settings, Permissions, Help and About" width="860">
</p>

This is what you see the first time:

<p align="center">
  <img src="site/public/img/setup.webp" alt="The setup window: Chrome and the microphone are ready, typing in your apps is still to be allowed" width="860">
</p>

| System | Download | First start |
| --- | --- | --- |
| Windows 10 and 11 | [Kotha-windows.exe](https://accounts.softnove.com/download/Kotha-windows.exe) | If a blue warning appears, choose **More info**, then **Run anyway** |
| Mac, Apple chip | [Kotha-mac-arm64.dmg](https://accounts.softnove.com/download/Kotha-mac-arm64.dmg) | Drag Kotha to Applications and open it. If it is stopped, choose **Open Anyway** in System Settings, Privacy & Security. Then allow the microphone and typing in the window that opens |
| Mac, Intel | [Kotha-mac-x64.dmg](https://accounts.softnove.com/download/Kotha-mac-x64.dmg) | The same |
| Ubuntu, Debian, Mint | [Kotha-linux.deb](https://accounts.softnove.com/download/Kotha-linux.deb) | `sudo apt install ./Kotha-linux.deb` |

- **It needs Google Chrome or Microsoft Edge on the computer.** Kotha listens through that browser, out of sight, because it knows Bangla and the speech services of Windows and macOS do not. Windows already has Edge.
- **The warnings appear because Kotha has no paid certificate** from Apple or Microsoft yet. The installers are built from this repository by [GitHub Actions](.github/workflows/desktop.yml).
- **It keeps itself up to date.** On Windows and Mac a new version installs by itself while you are not dictating. On Linux it offers the update and asks for your password.
- **Coming from version 1.4.0?** Install the new version by hand once. On a Mac, also remove Kotha from the Accessibility list in System Settings and add it again.
- **Words get lost on your Mac?** macOS may be closing the Chrome that Kotha listens through. Open System Settings, General, Login Items & Extensions, and turn on Google Chrome under **App Background Activity**.
- **On Linux with Wayland,** which is the standard on newer systems, the desktop asks once whether Kotha may type. Turn on **Allow Remote Interaction** and choose **Share**. The mic stays on the screen there: click it to start, and **Stop** to finish. For a keyboard shortcut, add one in your system settings that runs `kotha-desktop --toggle`. If your desktop cannot let programs type, Kotha copies your words and you press `Ctrl` `V`.
- **It types wherever the cursor is,** and it cannot tell a password field from any other.
- The microphone turns off after a minute without words.

## Something not working?

Find the fix for your device: [Mac](https://kotha.softnove.com/help/mac), [Windows](https://kotha.softnove.com/help/windows), [Linux](https://kotha.softnove.com/help/linux) or [Chrome](https://kotha.softnove.com/help/chrome). If it is not there, [report the problem](https://kotha.softnove.com/report).

## Good to know

- Kotha needs an internet connection. The browser’s own speech service does the recognition.
- It is made for Chrome on a computer. Edge has the same feature but is not tested yet. Firefox has no speech recognition, so the extension cannot run there. The desktop app can type into it.
- Google Docs draws its own text area, so words are offered for copying instead of typed.

## Help make it better

Kotha is open source, and everyone is welcome to improve it. [CONTRIBUTING.md](CONTRIBUTING.md) shows how to send a change.

- **An English word came out in Bangla letters?** Add it to [`extension/english-words.js`](extension/english-words.js), or [open an issue](https://github.com/roniahamed/kotha-voice-to-text/issues) with the word.
- **The marks are wrong in your language?** The rules are in [`extension/writing.js`](extension/writing.js). Corrections from native speakers are very welcome.
- **Kotha helps you?** Give the repository a star, so other people can find it.

## Develop

There is no build step. Load the `extension` folder in Chrome, and reload it on `chrome://extensions` after a change.

```bash
npm install
npm test          # checks the writing rules and all 40 website languages
npm run package   # makes kotha.zip (Chrome extension v1.8.2)

cd desktop
npm install
npm run dev       # runs the Rust + Tauri v2 desktop app (requires Rust toolchain)
npm run build     # builds the native installer for this OS
cd src-tauri && cargo test --release
```

| File | Job |
| --- | --- |
| `extension/content.js` | The mic, the dictation bar, and typing into the page |
| `extension/writing.js` | Punctuation, capitals, English words and Banglish |
| `extension/english-words.js` | The English words and their Bangla spellings |
| `extension/local-language.js` | The languages, and the first one for each country |
| `extension/offscreen.js` | Speech recognition, in one place so one microphone permission covers every site |
| `extension/background.js` | The toolbar icon and shortcut |
| `extension/welcome.*` | Setup page |
| `desktop/app.js` | The desktop app: the bar, the menu and the shortcut |
| `desktop/setup.*` | The window with the settings, permissions, help and version |
| `desktop/speech.js` | Listens through the browser on the computer, using `extension/offscreen.js` |
| `desktop/type.*` | Types into the program in front, on each system |
| `desktop/updates.js` | Fetches new versions from the releases of this repository |
| `site/` | [kotha.softnove.com](https://kotha.softnove.com). What is new in each version is in `site/releases.js` |
| `store/` | Store text and pictures |
| `test/` | The checks |

## Licence

[MIT](LICENSE). Use it, change it and share it, also in your own products.

<p align="center">
  <br>
  Made by <a href="https://softnove.com"><b>SoftNove</b></a>
</p>
