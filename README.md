# Kotha: Voice to Text

<img src="store/screenshot-1-bangla.png" alt="Dictating a Bangla message with Kotha" width="720">

A browser extension that puts a mic on every text box. Click it, speak, and your words are typed there. It works in Bangla, Banglish, English and 37 more languages. Free for everyone. Made by [SoftNove](https://softnove.com).

**[kotha.softnove.com](https://kotha.softnove.com)** has the download and the steps to install it.

## Use it

1. Click a text box: a chat, an email, a search field, a form.
2. Click the mic on its corner, the Kotha icon, or press `Alt+Shift+V` (`⌥⇧V` on a Mac).
3. Speak. Press `Esc` or **Stop** to finish.

Dictation also stops when you leave the tab. If no text box is selected, Kotha keeps the words and offers **Copy**.

## Shortcuts

| Keys | What they do |
| --- | --- |
| Ctrl twice | Start or stop, in a text box |
| Alt+Shift+V | Start or stop, anywhere in Chrome. Change it on `chrome://extensions/shortcuts` |
| Esc | Stop |
| Alt+Shift+L | While dictating, switch between your last two languages |

## Punctuation

Pause at the end of a sentence and Kotha adds the mark your language uses: । in Bangla and Hindi, ؟ in Urdu and Arabic, 。 in Japanese and Chinese, ¿…? in Spanish. Short cheers such as "happy birthday" get an exclamation mark, and some commas are added. It guesses from the words, so check important messages.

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

Search boxes and single-line fields get no automatic marks. Thai has none, because Thai does not end sentences with a mark. The rules for each language are in `extension/writing.js`; corrections from native speakers are welcome.

## Banglish

Choose **Banglish** in the language menu and speak Bangla. আমি কাল আসব is typed as Ami kal asbo.

## Bangla with English words

Choose **বাংলা + English** and everyday English words are typed in English: কাল office-এ meeting আছে। The browser returns those words in Bangla letters, so Kotha looks them up in a list of about 500. Missing one? Add it to `extension/english-words.js`. Banglish uses the same list.

## First language

Until you choose a language, Kotha uses the main language of your country: Hindi in India, Urdu in Pakistan, Japanese in Japan. It reads the country from your computer's time zone, so it needs no location permission.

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
| `extension/writing.js` | Punctuation, capitals, English words and Banglish |
| `extension/english-words.js` | The English words and their Bangla spellings |
| `extension/local-language.js` | The first language for each country |
| `extension/offscreen.js` | Speech recognition, in one place so one microphone permission covers every site |
| `extension/background.js` | The toolbar icon and shortcut |
| `extension/welcome.*` | Setup page |
| `store/` | Store text and images |
| `site/` | kotha.softnove.com |

[Privacy policy](PRIVACY.md)
