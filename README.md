# Kotha: Voice to Text

<img src="store/screenshot-1-bangla.png" alt="Dictating a Bangla message with Kotha" width="720">

A browser extension that puts a mic on every text box. Click it, speak, and your words are typed there. It works in Bangla, Banglish, English and 37 more languages. Made by [SoftNove](https://softnove.com).

## Use it

1. Click a text box: a chat, an email, a search field, a form.
2. Click the mic on its corner, the Kotha icon, or press `Alt+Shift+V` (`⌥⇧V` on a Mac).
3. Speak. Press `Esc` or **Stop** to finish.

Dictation also stops when you leave the tab. If no text box is selected, Kotha keeps the words and offers **Copy**.

## Punctuation

Pause at the end of a sentence and Kotha adds a full stop or a question mark. It guesses from the words, so check important messages. You can also say the mark:

| Mark | Bangla | English |
| --- | --- | --- |
| । or . | দাঁড়ি | full stop |
| , | কমা | comma |
| ? | প্রশ্নবোধক চিহ্ন | question mark |
| ! | বিস্ময়বোধক চিহ্ন | exclamation mark |

Search boxes and single-line fields get no automatic marks. Spoken marks work in Bangla, Banglish and English. Tamil, Telugu, Thai and some other languages have no automatic marks yet.

## Banglish

Choose **Banglish** in the language menu and speak Bangla. আমি কাল আসব is typed as Ami kal asbo. English words in the speech follow their Bangla spelling, so মোবাইল becomes mobail.

## Install from this repository

1. Download the code and open `chrome://extensions`.
2. Turn on **Developer mode**, choose **Load unpacked** and select the `extension` folder.
3. On the page that opens, click **Allow microphone**.

## Limits

- Needs an internet connection. The browser's own speech service does the recognition.
- Made for Chrome. Edge has the same feature but is not tested yet. Firefox has no speech recognition, so Kotha cannot run there.
- Google Docs draws its own text area, so words are offered for copying instead of typed.
- Password fields never get a mic.

## Develop

There is no build step. After a change, reload the extension on `chrome://extensions`.

```bash
npm install
npm test          # checks the writing rules, then runs the extension in Chrome with a fake speech engine
npm run package   # makes kotha.zip for the stores
```

| File | Job |
| --- | --- |
| `extension/content.js` | The mic, the dictation bar, and typing into the page |
| `extension/writing.js` | Punctuation, capitals and Banglish |
| `extension/offscreen.js` | Speech recognition, in one place so one microphone permission covers every site |
| `extension/background.js` | The toolbar icon and shortcut |
| `extension/welcome.*` | Setup page |
| `store/` | Store text and images |

[Privacy policy](PRIVACY.md)
