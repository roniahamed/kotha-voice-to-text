// Every page in the languages besides English and Bangla. The privacy policy is only in those two.
import { cards, details, DEVICES, places, problems, stuck } from './help.js';
import { LOCAL } from './languages.js';
import { more, MORE, MORE_ENGLISH } from './local-texts.js';
import { articleSchema, EMAIL, form, I, local, mayShow, rich, shell, stars } from './page.js';
import { RELEASES } from './releases.js';

/** t(English) gives the line in the language, ready for the page. */
const phrases = (lang) => {
  const own = { '': `/${lang}`, 'Write on WhatsApp': 'WhatsApp', 'Chrome extension': 'Chrome' };
  return (english) => own[english] ?? rich(more(lang, english) ?? LOCAL[lang].t(english));
};
const day = (lang, date) => new Intl.DateTimeFormat(LOCAL[lang].speech, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
// A message as Kotha or the computer shows it, always in English.
const shown = (text) => `<bdi lang="en">“${text}”</bdi>`;

const mac = (t) => t('If the Mac stops it, open *System Settings*, then *Privacy & Security*, and choose *Open Anyway*.');
const link = (lang, id, label) => ` <a class="link" href="/${lang}#${id}">${label}</a>`;

const listening = (t, mic) => [
  [shown('Kotha needs your microphone.'), mic],
  [shown('No microphone found. Connect one and try again.'), t('Connect the microphone again. In the sound settings, the right microphone must be chosen as the input and must not be muted.')],
  [shown('Another program keeps taking the microphone. Close it and try again.'), t('Close calls and recorders such as Zoom, Meet, Teams or OBS, then start Kotha again.')],
  [shown('Could not reach the speech service. Check your internet connection.'), t('Check your internet. If it works, turn off your VPN or try another network: some offices and schools block the speech service.')],
];
const inApp = (t, mic) => [
  [shown('Kotha needs Google Chrome to hear you.'), t('Install Google Chrome or Microsoft Edge. Safari, Chromium and Chrome from Flatpak do not work.')],
  ...listening(t, mic),
  [shown('Chrome’s speech service is turned off or blocked on this computer.'), t('This happens mostly on computers managed by an office or school. Ask the person who looks after it to allow speech recognition in Chrome.')],
  [shown('Chrome closes as soon as Kotha opens it.'), t('Restart the computer. If it stays the same, open Chrome, let it finish updating and try again.')],
  [t('It stops by itself'), t('After a minute without words Kotha turns the microphone off. Start it again with the shortcut.')],
  [t('The green bars do not move'), t('Animations are turned off on your computer. Everything else works as usual.')],
];
const wrongWords = (t) => [t('Words or marks are wrong'), t('Check the language first. Then speak whole sentences at a normal pace, close to the microphone. Names and numbers go wrong most often, so read them once.')];
const otherKeys = (t) => t('Another app probably uses the same keys. Click the Kotha icon, open *Settings…*, press *Change* next to the shortcut and choose others.');
const update = (t, lang, id) => [t('It does not update'), t('Click the Kotha icon, choose *About* and press *Check for updates*. If that fails, download the newest version and install it over the old one. Your settings stay.') + link(lang, id, t('Download Kotha'))];
const INSTALLING = 'Installing and opening', KEYS = 'Shortcut and updates', LOST = 'I cannot find Kotha after opening it';

/** For each device: groups of [title, [problem, what to do]]. The same problems as in help.js. */
const PROBLEMS = {
  mac: (t, lang) => [
    [INSTALLING, [
      [t('The Mac could not verify Kotha'), mac(t)],
      [t('The Mac says the app is not supported'), t('You have the file for the other chip. Look at the chip under *About This Mac* in the Apple menu and download the file for it.') + link(lang, 'mac', t('Download Kotha'))],
      [t(LOST), t('It waits in the menu bar at the top, not in the Dock. If the camera notch hides it, open Kotha again from *Applications*.')],
    ]],
    ['Listening', [
      [shown('Your Mac keeps closing Chrome while Kotha listens, so some words get lost.'), t('The Mac closes the Chrome that Kotha listens through. Open *System Settings*, *General*, *Login Items & Extensions*, and turn on *Google Chrome* under *App Background Activity*.')],
      ...inApp(t, t('Open *System Settings*, *Privacy & Security*, *Microphone*, and turn on Kotha. Then quit Kotha and open it again.')),
    ]],
    ['Typing', [
      [shown('Copied. Press ⌘V to paste.'), t('Click the Kotha icon and open *Settings…*, *Permissions*. Press *Allow* next to typing. If Kotha is already on in the Mac’s list, remove it there and allow it again.')],
      wrongWords(t),
    ]],
    [KEYS, [[t('The shortcut does not work'), otherKeys(t)], update(t, lang, 'mac')]],
  ],
  windows: (t, lang) => [
    [INSTALLING, [
      [shown('Windows protected your PC'), t('If a warning appears, choose *More info*, then *Run anyway*.')],
      [shown('Smart App Control blocked an app'), t('This Windows blocks every app without a paid certificate, and one app cannot be allowed alone. Leave that protection on and use Kotha for Chrome.') + link(lang, 'chrome', 'Kotha · Chrome')],
      [t('The antivirus removes the file'), t('Check that you downloaded it from kotha.softnove.com. Do not turn the antivirus off. Report it to us and use Kotha for Chrome meanwhile.') + link(lang, 'chrome', 'Kotha · Chrome')],
      [t(LOST), t('It waits beside the clock. Click the *^* arrow there to see hidden icons, or open Kotha again from the Start menu.')],
    ]],
    ['Listening', inApp(t, t('Open *Settings*, *Privacy & security*, *Microphone*, and turn on *Microphone access* and *Let desktop apps access your microphone*.'))],
    ['Typing', [[t('The words do not land in my program'), t('Click in the text first, so the cursor blinks there. If only one program does this, it may be running as administrator. Open it the normal way.')], wrongWords(t)]],
    [KEYS, [[t('The shortcut does not work'), `${t('Windows may use {Alt} {Shift} to switch keyboards.')} ${otherKeys(t)}`], update(t, lang, 'windows')]],
  ],
  linux: (t, lang) => [
    [INSTALLING, [
      [t('The .deb file does not open'), t('Open a terminal in the folder of the file and run ~sudo apt install ./Kotha-linux.deb~. It is for Ubuntu, Debian and Mint on a 64-bit Intel or AMD computer.')],
      [t(LOST), t('Some desktops hide it until you add the extension *AppIndicator and KStatusNotifierItem Support*. Opening Kotha again from the app menu shows its window.')],
    ]],
    ['Listening', inApp(t, t('Connect the microphone again. In the sound settings, the right microphone must be chosen as the input and must not be muted.'))],
    ['Typing', [
      [shown('Allow Remote Interaction'), `${t('If the system asks, turn on *Allow Remote Interaction* and choose *Share*.')} ${t('If you refused it, quit Kotha and open it again to be asked once more.')}`],
      [shown('Copied. Press Ctrl+V to paste.'), t('Your desktop does not let Kotha type, so paste the words with {Ctrl} {V}. On older systems (X11), check that ~xdotool~ is installed.')],
      [t('Nothing appears in the terminal'), t('Terminals do not paste with {Ctrl} {V}. Dictate in a text editor and copy it over.')],
      wrongWords(t),
    ]],
    [KEYS, [
      [t('The shortcut does not work'), `${otherKeys(t)} ${t('On newer systems (Wayland), add a shortcut in the keyboard settings that runs ~kotha-desktop --toggle~. The *Stop* button on the bar works too.')}`],
      [t('It asks for my password to update'), t('Your own system asks, because only an administrator may install apps. Kotha does not see the password.')],
      update(t, lang, 'linux'),
    ]],
  ],
  chrome: (t, lang) => [
    [INSTALLING, [
      [shown('Manifest file is missing or unreadable'), t('Unzip *kotha.zip* first. Then choose *Load unpacked* and pick the folder that has the file *manifest.json*.')],
      [t('Kotha disappeared or is turned off'), t('Open ~chrome://extensions~ and keep *Developer mode* on. If the folder was moved or deleted, unzip it again and choose *Load unpacked*.')],
      [t('It does not update'), t('The extension does not update itself. Download the new file, replace what is in the folder and press the reload button on Kotha’s card in ~chrome://extensions~.') + link(lang, 'chrome', t('Download Kotha'))],
      [t('No mic appears on the text box'), t('Refresh the page. Password boxes and Chrome’s own pages never get a mic.')],
      [t('The mic covers something'), t('Drag it to another place. Kotha remembers the place on each site.')],
    ]],
    ['Listening', [
      [shown('This browser has speech recognition turned off.'), t('Use Google Chrome. Brave and some other browsers come without its speech service.')],
      ...listening(t, t('Press *Allow microphone* in the bar and choose *Allow*. If Chrome does not ask, open ~chrome://settings/content/microphone~ and remove Kotha from the blocked list.')),
      [t('It stops when I change tabs'), t('That is on purpose, so the microphone never stays on in a tab you cannot see. To speak while you move between windows, use the desktop app.') + link(lang, 'install', t('Download Kotha'))],
    ]],
    ['Typing', [
      ['Google Docs', t('An extension cannot type in Google Docs. Press *Copy* and paste, or use the desktop app.')],
      wrongWords(t),
      [t('The shortcut does not work'), t('{Ctrl} twice works only inside a text box. Set the other shortcut in ~chrome://extensions/shortcuts~.')],
    ]],
  ],
};

function help(lang) {
  const t = phrases(lang);
  const lead = t('Choose where you use Kotha, then the problem you see.');
  return shell(lang, '/help', { title: `Kotha: ${t('Help')}`, description: lead, main: `<h1>${t('Help')}</h1>
<p>${lead}</p>
${cards(t)}
<h2>${t('Try these first')}</h2>
<ol>
${['Open any website to check your internet. Kotha needs it to hear you.', 'Quit Kotha and open it again. In Chrome, refresh the page.', 'In the app, open *Settings…* and *Permissions*. Everything there should have a green tick.'].map((step) => `<li>${t(step)}</li>`).join('\n')}
</ol>
${stuck(t)}` });
}

const helpFor = (device, name) => (lang) => {
  const t = phrases(lang);
  const title = t('{D}: solve problems with Kotha').replace('{D}', name);
  const lead = t('Choose where you use Kotha, then the problem you see.');
  return shell(lang, `/help/${device}`, { title, description: `${title}. ${lead}`, main: `<h1>${title}</h1>
<p>${lead}</p>
${cards(t, device)}
${PROBLEMS[device](t, lang).map(([group, items]) => `<section class="ask"><h2>${t(group)}</h2>
${items.map(([problem, fix]) => `<details><summary><span>${problem}</span></summary><p>${fix}</p></details>`).join('\n')}</section>`).join('\n')}
${stuck(t, device)}` });
};

function report(lang) {
  const t = phrases(lang);
  const lead = t('Tell us what goes wrong, so we can fix it. No account needed. We answer by email, usually within one working day.');
  return shell(lang, '/report', { title: `Kotha: ${t('Report a problem')}`, description: lead, main: `<h1>${t('Report a problem')}</h1>
<p>${lead} <a class="link" href="/${lang}/help">${t('Help')}</a></p>
${form(t, places(t) + problems(t), t('What did you do, and what happened?'), details(t, t('In the app, open *Help*, press *Copy details* and paste here. It has the version of Kotha and of your computer, and nothing you dictated.')), t('Send report'))}
<p class="hint"><a class="link" href="https://wa.me/8801616092707">WhatsApp</a>, <a class="link" href="mailto:${EMAIL}">${EMAIL}</a></p>
` });
}

function review(lang) {
  const t = phrases(lang);
  const lead = t('Tell us what works and what does not. You do not need an account, and we never show your email.');
  return shell(lang, '/review', { title: `Kotha: ${t('Write a review')}`, description: lead, main: `<h1>${t('Write a review')}</h1>
<p>${lead}</p>
${form(t, stars(t), t('Your review'), mayShow(t), t('Send review'))}
` });
}

/** How to type by voice in the reader's own language. The English and Bangla guide is about typing Bangla. */
function guide(lang) {
  const t = phrases(lang);
  const title = t('How to type by voice'), lead = t('Three free ways to type by speaking: in Google Docs, in any program with Kotha, and on an Android phone.');
  const list = (tag, ...lines) => `<${tag}>${lines.map((line) => `<li>${t(line)}</li>`).join('')}</${tag}>`;
  return shell(lang, '/voice-typing', { title, description: lead, head: articleSchema(lang, '/voice-typing', title, lead), main: `<h1>${title}</h1>
<p>${lead}</p>
<h2>${t('In Google Docs')}</h2>
${list('ol', 'Open a document at docs.google.com in Chrome.', 'Choose *Tools*, then *Voice typing*, or press {Ctrl} {Shift} {S}.', 'Choose your language above the microphone, click the microphone and speak.')}
<p>${t('This works only in Google Docs. To use the text in a chat or an email, copy it over.')}</p>
<h2>${t('In any text box or program')}</h2>
<p>${t('Kotha is free. Its Chrome extension puts a mic on the text box you are using, and its app types in every program on your computer.')}</p>
<div class="actions"><a class="btn" href="/${lang}#install">${I('download')}${t('Download Kotha')}</a></div>
<h2>${t('On an Android phone')}</h2>
${list('ol', 'Install Gboard from Google Play if your phone does not have it, and make it your keyboard.', 'In the settings of Gboard, open *Languages* and add your language.', 'Open any app, choose that language on the keyboard, tap the microphone and speak.')}
<h2>${t('If it does not work')}</h2>
${list('ul', 'Check that the browser or app may use the microphone and that no other program is using it.', 'Check that the chosen language is the one you speak.', 'Speak whole sentences close to the microphone, and check your internet.')}
<p>${t('Read the text once before you send it. Names and numbers go wrong most often.')}</p>
<p><a class="link" href="/${lang}/help">${t('Help')}</a></p>
` });
}

function releases(lang) {
  const t = phrases(lang);
  const lead = t('Every version of Kotha, newest first.');
  const notes = MORE[lang].slice(MORE_ENGLISH.indexOf('Every version of Kotha, newest first.') + 1);
  // Counted from the first version, so a new one without a line here shows its English title.
  const note = (i) => (RELEASES.length - i > notes.length ? RELEASES[i].title[0] : rich(notes.at(i - RELEASES.length)));
  return shell(lang, '/releases', { title: `Kotha: ${t('What’s new')}`, description: lead, main: `<h1>${t('What’s new')}</h1>
<p>${lead}</p>
${RELEASES.map(({ version, date }, i) => `<article class="release" id="v${version}">
  <header><b>${version}</b><time datetime="${date}">${day(lang, date)}</time></header>
  <div><p>${note(i)}</p>${i ? '' : `<div class="actions"><a class="btn small" href="/${lang}#install">${I('download')}${t('Download Kotha')}</a></div>`}</div>
</article>`).join('\n')}
` });
}

export const LOCAL_PAGES = { '': local, '/voice-typing': guide, '/review': review, '/releases': releases, '/help': help, '/report': report, ...Object.fromEntries(DEVICES.map(([id, name]) => [`/help/${id}`, helpFor(id, name)])) };
