// The pages that solve problems, one for each kind of computer, and the page to report one.
// Every heading that is a message of Kotha is worded as the app or the extension shows it, so people can search for it.
import { EMAIL, form, I, shell, words } from './page.js';

export const DEVICES = [['mac', 'Mac'], ['windows', 'Windows'], ['linux', 'Linux'], ['chrome', 'Chrome']];

const Q = (t, text, bangla) => `“${text}”${t('', `<small>${bangla}</small>`)}`;

// The same in the app on every computer.
const listening = (t, mic) => [
  [Q(t, 'Kotha needs your microphone.', 'মাইক্রোফোনের অনুমতি নেই'), mic],
  [Q(t, 'No microphone found. Connect one and try again.', 'মাইক্রোফোন পাওয়া যাচ্ছে না'), t('Plug the microphone or headset in again, or reconnect it by Bluetooth. Then look in the sound settings of your computer: the right microphone must be chosen as the input, and its level must move when you speak.', 'মাইক্রোফোন বা হেডসেট খুলে আবার লাগান, Bluetooth হলে আবার কানেক্ট করুন। তারপর কম্পিউটারের সাউন্ড সেটিংসে দেখুন ইনপুট হিসেবে ঠিক মাইক্রোফোনটা বাছা আছে কি না, আর কথা বললে লেভেলটা নড়ে কি না।')],
  [Q(t, 'Another program keeps taking the microphone. Close it and try again.', 'অন্য অ্যাপ মাইক্রোফোন নিয়ে রেখেছে'), t('Close calls and recorders such as Zoom, Meet, Teams or OBS, then start Kotha again.', 'Zoom, Meet, Teams বা OBS-এর মতো কল বা রেকর্ডিংয়ের অ্যাপ বন্ধ করে Kotha আবার চালু করুন।')],
  [Q(t, 'Could not reach the speech service. Check your internet connection.', 'ইন্টারনেট বা স্পিচ সার্ভিস পাওয়া যাচ্ছে না'), t('Kotha needs the internet while you speak. Open any website to check it. If that works, turn off your VPN or try another network, such as your phone’s hotspot: some offices and schools block the speech service.', 'কথা বলার সময় ইন্টারনেট লাগে। যেকোনো ওয়েবসাইট খুলে দেখুন নেট আছে কি না। থাকলে VPN বন্ধ করুন, অথবা মোবাইলের হটস্পট দিয়ে চেষ্টা করুন। কিছু অফিস বা স্কুলের নেটওয়ার্ক স্পিচ সার্ভিস আটকে রাখে।')],
  [Q(t, 'I hear you, but no words are coming back. Check your internet connection.', 'কথা শুনছে, কিন্তু লেখা আসছে না'), t('The microphone works, but the speech service sends nothing back. Kotha keeps trying by itself. Check the internet, turn off your VPN or try another network. Music or a noisy fan can cause it too.', 'মাইক্রোফোন ঠিক আছে, কিন্তু স্পিচ সার্ভিস থেকে লেখা আসছে না। Kotha নিজেই আবার চেষ্টা করতে থাকে। ইন্টারনেট দেখুন, VPN বন্ধ করুন বা অন্য নেটওয়ার্ক দিয়ে চেষ্টা করুন। গান বা ফ্যানের আওয়াজেও এমন হতে পারে।')],
];
const browser = (t) => [
  [Q(t, 'Chrome’s speech service is turned off or blocked on this computer.', 'Chrome-এর স্পিচ সার্ভিস বন্ধ'), t('This happens mostly on computers that an office or school manages. Ask the person who looks after the computer to allow speech recognition in Chrome.', 'অফিস বা স্কুলের কম্পিউটারে এটা বেশি হয়। কম্পিউটারটা যিনি দেখেন, তাঁকে Chrome-এ speech recognition চালু করে দিতে বলুন।')],
  [Q(t, 'Chrome closes as soon as Kotha opens it.', 'Chrome খুলেই বন্ধ হয়ে যাচ্ছে'), t('Restart the computer. If it stays the same, open Chrome yourself, let it finish updating, and try again.', 'কম্পিউটার রিস্টার্ট দিন। তাতেও না হলে নিজে Chrome খুলে আপডেট শেষ হতে দিন, তারপর আবার চেষ্টা করুন।')],
];
const wrongWords = (t) => [
  [t('The words are wrong', 'ভুল শব্দ লেখা হচ্ছে'), t('Check the language first. Then speak whole sentences at a normal pace, close to the microphone, and turn off music or a fan. Names and numbers go wrong most often, so read them once.', 'আগে ভাষাটা ঠিক আছে কি না দেখুন। তারপর মাইক্রোফোনের কাছে, স্বাভাবিক গতিতে পুরো বাক্য বলুন। গান বা ফ্যান বন্ধ রাখুন। নাম আর সংখ্যায় ভুল বেশি হয়, তাই একবার পড়ে নিন।')],
  [t('A Bangla word comes out in English, or the other way round', 'বাংলা শব্দ ইংরেজিতে, বা ইংরেজি শব্দ বাংলায় লেখা হচ্ছে'), t('Kotha knows 3,982 English words used in Bangla, and sometimes picks the wrong one. For no English letters at all, choose the Bangla-only language in the list. Please report the word, so we can correct it for everyone.', 'বাংলায় চলা ৩,৯৮২টা ইংরেজি শব্দ Kotha চেনে, মাঝেমধ্যে ভুল করে। একদমই ইংরেজি অক্ষর না চাইলে ভাষার তালিকা থেকে “শুধু বাংলা অক্ষর” বেছে নিন। আর শব্দটা আমাদের জানান, সবার জন্য ঠিক করে দেব।')],
];
const appStops = (t) => [
  [t('It stops by itself', 'নিজে থেকে বন্ধ হয়ে যায়'), t('After a minute without words Kotha turns the microphone off. Start it again with the shortcut. If it stops while you are speaking, please report it.', 'এক মিনিট কোনো কথা না শুনলে Kotha নিজেই মাইক্রোফোন বন্ধ করে। শর্টকাট চেপে আবার চালু করুন। কথা বলার মাঝখানে বন্ধ হলে আমাদের জানান।')],
  [t('The green bars do not move', 'সবুজ দাগগুলো নড়ে না'), t('Kotha follows your computer’s own setting. If animations are turned off there, the bars stay still, and everything else works as usual.', 'কম্পিউটারের নিজের সেটিংসে অ্যানিমেশন বন্ধ থাকলে Kotha-র দাগগুলোও স্থির থাকে। বাকি সব আগের মতোই কাজ করে।')],
];
const update = (t, file) => [t('It does not update', 'আপডেট হচ্ছে না'), t(`Click the Kotha icon, choose <b>About</b> and press <b>Check for updates</b>. If that fails, download <a class="link" href="/#${file}">the newest version</a> and install it over the old one. Your settings stay.`, `Kotha-র আইকনে ক্লিক করে <b>About</b> খুলুন, তারপর <b>Check for updates</b> চাপুন। তাতে না হলে <a class="link" href="/bn#${file}">নতুন ভার্সনটা</a> নামিয়ে আগেরটার উপরেই ইনস্টল করুন। আপনার সেটিংস থেকে যাবে।`)];

/** For each device: groups of [problem, what to do]. */
const PROBLEMS = {
  mac: (t) => [
    [t('Installing and opening', 'ইনস্টল করা ও খোলা'), [
      [t('The Mac says it could not verify Kotha', 'Mac বলছে Kotha যাচাই করা যায়নি'), t('Close the message. Open <b>System Settings</b>, then <b>Privacy &amp; Security</b>, scroll down and choose <b>Open Anyway</b> next to Kotha. You do this once. The Mac says it because Kotha has no paid Apple certificate yet.', 'বার্তাটা বন্ধ করুন। <b>System Settings</b> থেকে <b>Privacy &amp; Security</b> খুলে নিচে যান, Kotha-র পাশে <b>Open Anyway</b> চাপুন। এটা একবারই করতে হয়। Kotha-র এখনো Apple-এর পেইড সার্টিফিকেট নেই বলে Mac এমন বলে।')],
      [t('The Mac says the app is not supported', 'Mac বলছে অ্যাপটা এই Mac-এ চলে না'), t('You have the file for the other chip. Open the Apple menu, choose <b>About This Mac</b> and look at the chip. Then download the file for <b>Apple chip</b> or <b>Intel</b>.', 'অন্য চিপের ফাইল নামানো হয়েছে। Apple মেনু থেকে <b>About This Mac</b> খুলে চিপের নাম দেখুন, তারপর <b>Apple চিপ</b> বা <b>Intel</b>, আপনারটার ফাইল নামান।')],
      [t('I cannot find Kotha after opening it', 'খোলার পর Kotha কোথাও দেখা যায় না'), t('It waits in the menu bar at the top, not in the Dock. If many icons are there, the camera notch can hide it. Open Kotha again from <b>Applications</b> and its window appears. On newer Macs, also check that Kotha is on under <b>System Settings</b>, <b>Menu Bar</b>.', 'Kotha থাকে উপরের মেনু বারে, Dock-এ নয়। অনেক আইকন থাকলে ক্যামেরার খাঁজের আড়ালে চলে যেতে পারে। <b>Applications</b> থেকে Kotha আবার খুলুন, জানালাটা চলে আসবে। নতুন Mac-এ <b>System Settings</b>-এর <b>Menu Bar</b>-এ Kotha চালু আছে কি না তাও দেখুন।')],
    ]],
    [t('Listening', 'শোনা'), [
      [Q(t, 'Your Mac keeps closing Chrome while Kotha listens, so some words get lost.', 'কিছুক্ষণ পর পর থেমে যায়, কিছু কথা হারায়'), t('The Mac closes the Chrome that Kotha listens through about every 30 seconds. Open <b>System Settings</b>, <b>General</b>, <b>Login Items &amp; Extensions</b>, and turn on <b>Google Chrome</b> under <b>App Background Activity</b>.', 'Kotha আড়ালে যে Chrome দিয়ে শোনে, Mac সেটা প্রায় ৩০ সেকেন্ড পর পর বন্ধ করে দেয়। <b>System Settings</b>, <b>General</b>, <b>Login Items &amp; Extensions</b> খুলে <b>App Background Activity</b>-র নিচে <b>Google Chrome</b> চালু করুন।')],
      [Q(t, 'Kotha needs Google Chrome to hear you.', 'Chrome পাওয়া যাচ্ছে না'), t('Install Google Chrome or Microsoft Edge and put it in <b>Applications</b>. Safari cannot do this.', 'Google Chrome বা Microsoft Edge ইনস্টল করে <b>Applications</b>-এ রাখুন। Safari দিয়ে হয় না।')],
      ...listening(t, t('Open <b>System Settings</b>, <b>Privacy &amp; Security</b>, <b>Microphone</b>, and turn on Kotha. Then quit Kotha and open it again.', '<b>System Settings</b>, <b>Privacy &amp; Security</b>, <b>Microphone</b> খুলে Kotha চালু করুন। তারপর Kotha বন্ধ করে আবার খুলুন।')),
      ...browser(t), ...appStops(t),
    ]],
    [t('Typing', 'লেখা'), [
      [Q(t, 'Copied. Press ⌘V to paste.', 'নিজে লেখে না, কপি করে দেয়'), t('Kotha may not type in your apps yet. Click its icon, choose <b>Settings…</b>, open <b>Permissions</b> and press <b>Allow</b> next to typing. If Kotha is already on in the Mac’s list, remove it there with the − button and allow it again.', 'অন্য অ্যাপে লেখার অনুমতি এখনো নেই। Kotha-র আইকনে ক্লিক করে <b>Settings…</b>, তারপর <b>Permissions</b> খুলে লেখার পাশে <b>Allow</b> চাপুন। Mac-এর তালিকায় Kotha আগে থেকেই চালু থাকলে − বোতাম দিয়ে সরিয়ে আবার অনুমতি দিন।')],
      ...wrongWords(t),
    ]],
    [t('Shortcut and updates', 'শর্টকাট ও আপডেট'), [
      [t('⌥ ⇧ K does nothing', '⌥ ⇧ K চাপলে কিছু হয় না'), t('Check that the Kotha icon is in the menu bar. If it is, another app probably uses the same keys: open <b>Settings…</b>, press <b>Change</b> next to the shortcut and choose others.', 'মেনু বারে Kotha-র আইকন আছে কি না দেখুন। থাকলে সম্ভবত অন্য অ্যাপ একই কী ব্যবহার করছে। <b>Settings…</b> খুলে শর্টকাটের পাশে <b>Change</b> চেপে অন্য কী বেছে নিন।')],
      update(t, 'mac'),
    ]],
  ],
  windows: (t) => [
    [t('Installing and opening', 'ইনস্টল করা ও খোলা'), [
      [t('“Windows protected your PC”', '“Windows protected your PC” লেখা আসে'), t('Choose <b>More info</b>, then <b>Run anyway</b>. Windows says it because Kotha has no paid certificate yet.', '<b>More info</b>, তারপর <b>Run anyway</b> চাপুন। Kotha-র এখনো পেইড সার্টিফিকেট নেই বলে Windows এমন বলে।')],
      [t('“Smart App Control blocked an app”', 'Smart App Control আটকে দিয়েছে'), t('Some Windows 11 computers block every app without a paid certificate, and there is no way to allow just one. Leave that protection on and use <a class="link" href="/#chrome">Kotha for Chrome</a> instead.', 'কিছু Windows 11 কম্পিউটার সার্টিফিকেট ছাড়া সব অ্যাপ আটকে দেয়, একটাকে আলাদা করে ছাড় দেওয়া যায় না। এই সুরক্ষা বন্ধ না করে <a class="link" href="/bn#chrome">Chrome-এর Kotha</a> ব্যবহার করুন।')],
      [t('The antivirus removes the file', 'অ্যান্টিভাইরাস ফাইলটা মুছে দেয়'), t('Make sure you downloaded it from kotha.softnove.com. Do not turn the antivirus off. Tell us its name on the report page, and use <a class="link" href="/#chrome">Kotha for Chrome</a> meanwhile.', 'ফাইলটা kotha.softnove.com থেকেই নামিয়েছেন কি না দেখুন। অ্যান্টিভাইরাস বন্ধ করবেন না। রিপোর্ট পেজে অ্যান্টিভাইরাসের নামটা জানান, আপাতত <a class="link" href="/bn#chrome">Chrome-এর Kotha</a> ব্যবহার করুন।')],
      [t('I cannot find Kotha after opening it', 'খোলার পর Kotha কোথাও দেখা যায় না'), t('It waits beside the clock. Click the <b>^</b> arrow there to see hidden icons, and drag Kotha out to keep it in view. Opening Kotha again from the Start menu shows its window.', 'Kotha থাকে ঘড়ির পাশে। ওখানকার <b>^</b> তীরে ক্লিক করলে লুকানো আইকন দেখা যায়, টেনে বাইরে আনলে সব সময় চোখে পড়বে। Start মেনু থেকে Kotha আবার খুললে জানালাটা চলে আসে।')],
    ]],
    [t('Listening', 'শোনা'), [
      [Q(t, 'Kotha needs Google Chrome to hear you.', 'Chrome বা Edge পাওয়া যাচ্ছে না'), t('Windows normally has Microsoft Edge, and Kotha uses it. If Edge was removed, install Google Chrome.', 'Windows-এ সাধারণত Microsoft Edge থাকে, Kotha সেটা দিয়েই চলে। Edge মুছে ফেলা হলে Google Chrome ইনস্টল করুন।')],
      ...listening(t, t('Open <b>Settings</b>, <b>Privacy &amp; security</b>, <b>Microphone</b>. Turn on <b>Microphone access</b> and <b>Let desktop apps access your microphone</b>.', '<b>Settings</b>, <b>Privacy &amp; security</b>, <b>Microphone</b> খুলুন। <b>Microphone access</b> আর <b>Let desktop apps access your microphone</b>, দুটোই চালু করুন।')),
      ...browser(t), ...appStops(t),
    ]],
    [t('Typing', 'লেখা'), [
      [t('The words show in the bar but not in my program', 'বারে লেখা দেখা যায়, কিন্তু অ্যাপে লেখা হয় না'), t('Click in the text first, so the cursor blinks there. If it happens in one program only, that program may be running as administrator, and Windows lets no normal app type into it. Open that program the normal way.', 'আগে লেখার জায়গায় ক্লিক করুন, যেন কার্সর ওখানে থাকে। শুধু একটা অ্যাপে এমন হলে সেটা হয়তো administrator হিসেবে চলছে। Windows তখন অন্য অ্যাপকে সেখানে লিখতে দেয় না। অ্যাপটা সাধারণভাবে খুলুন।')],
      ...wrongWords(t),
    ]],
    [t('Shortcut and updates', 'শর্টকাট ও আপডেট'), [
      [t('Alt Shift K changes the keyboard language, or does nothing', 'Alt Shift K চাপলে কিবোর্ডের ভাষা বদলায়, বা কিছুই হয় না'), t('Windows uses <kbd>Alt</kbd> <kbd>Shift</kbd> to switch keyboards when you have more than one. Click the Kotha icon, choose <b>Settings…</b>, press <b>Change</b> next to the shortcut and choose other keys, such as <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>D</kbd>.', 'একাধিক কিবোর্ড থাকলে Windows <kbd>Alt</kbd> <kbd>Shift</kbd> দিয়ে কিবোর্ড বদলায়। Kotha-র আইকনে ক্লিক করে <b>Settings…</b> খুলুন, শর্টকাটের পাশে <b>Change</b> চেপে অন্য কী বেছে নিন, যেমন <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>D</kbd>।')],
      update(t, 'windows'),
    ]],
  ],
  linux: (t) => [
    [t('Installing and opening', 'ইনস্টল করা ও খোলা'), [
      [t('The .deb file does not open or install', '.deb ফাইল খোলে না বা ইনস্টল হয় না'), t('Open a terminal in the folder of the file and run <code>sudo apt install ./Kotha-linux.deb</code>. It also installs what Kotha needs. The file is for Ubuntu, Debian and Mint on a 64-bit Intel or AMD computer.', 'ফাইলের ফোল্ডারে টার্মিনাল খুলে <code>sudo apt install ./Kotha-linux.deb</code> চালান। Kotha-র যা যা লাগে তাও ইনস্টল হবে। ফাইলটা ৬৪-বিট Intel বা AMD কম্পিউটারের Ubuntu, Debian ও Mint-এর জন্য।')],
      [t('There is no Kotha icon in the panel', 'প্যানেলে Kotha-র আইকন নেই'), t('Some desktops, such as plain GNOME, hide such icons until you add the extension <b>AppIndicator and KStatusNotifierItem Support</b>. You can also open Kotha again from the app menu to see its window, or right-click its mic.', 'সাধারণ GNOME-এর মতো কিছু ডেস্কটপ এই আইকন দেখায় না, যতক্ষণ না <b>AppIndicator and KStatusNotifierItem Support</b> এক্সটেনশন যোগ করেন। অ্যাপের মেনু থেকে Kotha আবার খুললে জানালাটা আসে, মাইকে ডান ক্লিক করলেও মেনু পাবেন।')],
    ]],
    [t('Listening', 'শোনা'), [
      [Q(t, 'Kotha needs Google Chrome to hear you.', 'Chrome পাওয়া যাচ্ছে না'), t('Install Google Chrome or Microsoft Edge from the maker’s own <b>.deb</b> file. Chromium, and Chrome from Flatpak, do not work.', 'Google Chrome বা Microsoft Edge তাদের নিজেদের <b>.deb</b> ফাইল থেকে ইনস্টল করুন। Chromium বা Flatpak-এর Chrome দিয়ে চলে না।')],
      ...listening(t, t('Open the sound settings of your system, choose your microphone as the input and check that it is not muted. Then start Kotha again.', 'সিস্টেমের সাউন্ড সেটিংসে ইনপুট হিসেবে আপনার মাইক্রোফোন বেছে নিন, আর সেটা মিউট করা কি না দেখুন। তারপর Kotha আবার চালু করুন।')),
      ...browser(t), ...appStops(t),
    ]],
    [t('Typing', 'লেখা'), [
      [t('It asks to allow remote interaction', '“Allow Remote Interaction” চায়'), t('Newer systems (Wayland) ask this before one app may type into another. Turn on <b>Allow Remote Interaction</b> and choose <b>Share</b>. If you refused it, quit Kotha and open it again to be asked once more.', 'নতুন Linux-এ (Wayland) এক অ্যাপ আরেক অ্যাপে লিখতে গেলে এই অনুমতি লাগে। <b>Allow Remote Interaction</b> চালু করে <b>Share</b> চাপুন। আগে না করে থাকলে Kotha বন্ধ করে আবার খুলুন, আবার জিজ্ঞেস করবে।')],
      [Q(t, 'Copied. Press Ctrl+V to paste.', 'নিজে লেখে না, কপি করে দেয়'), t('Your desktop does not let apps type into each other, or the permission was refused. Paste the words with <kbd>Ctrl</kbd> <kbd>V</kbd>. On older systems (X11), check that <code>xdotool</code> is installed.', 'আপনার ডেস্কটপ এক অ্যাপকে আরেক অ্যাপে লিখতে দেয় না, অথবা অনুমতি দেওয়া হয়নি। <kbd>Ctrl</kbd> <kbd>V</kbd> চেপে পেস্ট করুন। পুরোনো সিস্টেমে (X11) <code>xdotool</code> ইনস্টল করা আছে কি না দেখুন।')],
      [t('Nothing appears in the terminal', 'টার্মিনালে লেখা আসে না'), t('On X11, terminals do not paste with <kbd>Ctrl</kbd> <kbd>V</kbd>, which Kotha uses. Dictate in a text editor and copy it over.', 'X11-এ Kotha <kbd>Ctrl</kbd> <kbd>V</kbd> দিয়ে লেখে, টার্মিনাল সেটা নেয় না। টেক্সট এডিটরে লিখে কপি করে আনুন।')],
      ...wrongWords(t),
    ]],
    [t('Shortcut and updates', 'শর্টকাট ও আপডেট'), [
      [t('The shortcut or Esc does nothing', 'শর্টকাট বা Esc কাজ করে না'), t('Wayland keeps keys away from apps in the background. In the keyboard settings of your system, add a shortcut that runs <code>kotha-desktop --toggle</code>. It starts and stops Kotha. The <b>Stop</b> button on the bar works too.', 'Wayland পেছনে থাকা অ্যাপকে কিবোর্ডের কী ধরতে দেয় না। সিস্টেমের কিবোর্ড সেটিংসে একটা শর্টকাট বানান, কমান্ড দিন <code>kotha-desktop --toggle</code>। এটা দিয়ে চালু ও বন্ধ, দুটোই হয়। বারের <b>Stop</b> বোতামেও থামে।')],
      [t('It asks for my password to update', 'আপডেটের সময় পাসওয়ার্ড চায়'), t('That is your own system asking, because only an administrator may install apps. Kotha does not see the password.', 'এটা আপনার সিস্টেম চায়, কারণ অ্যাপ ইনস্টল করতে administrator লাগে। Kotha পাসওয়ার্ডটা দেখতে পায় না।')],
      update(t, 'linux'),
    ]],
  ],
  chrome: (t) => [
    [t('Installing and updating', 'ইনস্টল ও আপডেট'), [
      [t('“Manifest file is missing or unreadable”', '“Manifest file is missing or unreadable” লেখা আসে'), t('Unzip <b>kotha.zip</b> first. Then choose <b>Load unpacked</b> and pick the folder in which you see the file <b>manifest.json</b>.', 'আগে <b>kotha.zip</b> আনজিপ করুন। তারপর <b>Load unpacked</b> চেপে সেই ফোল্ডারটা বাছুন, যার ভেতরে <b>manifest.json</b> ফাইলটা দেখা যায়।')],
      [t('Kotha disappeared or is turned off', 'Kotha উধাও, বা বন্ধ হয়ে গেছে'), t('Open <code>chrome://extensions</code>. Keep <b>Developer mode</b> on: Chrome turns Kotha off without it. If the folder was moved or deleted, unzip it again to a place where it can stay and choose <b>Load unpacked</b>.', '<code>chrome://extensions</code> খুলুন। <b>Developer mode</b> চালু রাখুন, বন্ধ করলে Chrome Kotha-কেও বন্ধ করে দেয়। ফোল্ডারটা সরিয়ে বা মুছে ফেললে আবার আনজিপ করে এমন জায়গায় রাখুন যেখানে থাকবে, তারপর <b>Load unpacked</b> চাপুন।')],
      [t('How do I update it?', 'আপডেট করব কীভাবে?'), t('The extension does not update itself. <a class="link" href="/#chrome">Download the new file</a>, replace what is in the folder, and press the reload button on Kotha’s card in <code>chrome://extensions</code>. Then refresh your open tabs.', 'এক্সটেনশন নিজে আপডেট হয় না। <a class="link" href="/bn#chrome">নতুন ফাইলটা নামিয়ে</a> আগের ফোল্ডারের ফাইলগুলো বদলে দিন। <code>chrome://extensions</code>-এ Kotha-র কার্ডে রিলোড চাপুন, তারপর খোলা ট্যাবগুলো রিফ্রেশ করুন।')],
    ]],
    [t('The mic', 'মাইক'), [
      [t('No mic appears on the text box', 'টেক্সট বক্সে মাইক আসে না'), t('Refresh the page: tabs that were open before you installed or updated Kotha need it. Password boxes never get a mic, and Chrome keeps extensions out of its own pages and the Web Store.', 'পাতাটা রিফ্রেশ করুন। Kotha ইনস্টল বা আপডেটের আগে খোলা ট্যাবে এটা লাগে। পাসওয়ার্ডের বক্সে মাইক কখনো আসে না। Chrome-এর নিজের পাতা আর Web Store-এ কোনো এক্সটেনশনই চলে না।')],
      [t('The mic covers something', 'মাইকটা কিছু ঢেকে রাখে'), t('Drag it to another place. Kotha remembers the place on each site.', 'টেনে অন্য জায়গায় রাখুন। কোন সাইটে কোথায় রেখেছেন, Kotha মনে রাখে।')],
    ]],
    [t('Listening', 'শোনা'), [
      [Q(t, 'Kotha needs your microphone.', 'মাইক্রোফোনের অনুমতি নেই'), t('Press <b>Allow microphone</b> in the bar and choose <b>Allow</b>. If Chrome does not ask, open <code>chrome://settings/content/microphone</code> and remove Kotha from the blocked list. Your computer must also allow Chrome to use the microphone: look in its privacy settings.', 'বারের <b>Allow microphone</b> চেপে <b>Allow</b> দিন। Chrome জিজ্ঞেস না করলে <code>chrome://settings/content/microphone</code> খুলে ব্লক তালিকা থেকে Kotha সরান। কম্পিউটারের প্রাইভেসি সেটিংসেও Chrome-এর মাইক্রোফোন ব্যবহারের অনুমতি থাকতে হবে।')],
      [Q(t, 'This browser has speech recognition turned off.', 'এই ব্রাউজারে স্পিচ সার্ভিস নেই'), t('Use Google Chrome. Brave and some other browsers are built like Chrome but come without its speech service.', 'Google Chrome ব্যবহার করুন। Brave-এর মতো কিছু ব্রাউজার দেখতে Chrome-এর মতো, কিন্তু স্পিচ সার্ভিসটা থাকে না।')],
      ...listening(t, '').filter(([, text], i) => text && i !== 2),
      [t('It stops when I change tabs', 'অন্য ট্যাবে গেলে থেমে যায়'), t('That is on purpose, so the microphone never stays on in a tab you cannot see. To speak while you move between windows, use <a class="link" href="/#install">the desktop app</a>.', 'ইচ্ছা করেই এমন রাখা, যেন চোখের আড়ালে মাইক্রোফোন চালু না থাকে। জানালা বদলাতে বদলাতে লিখতে চাইলে <a class="link" href="/bn#install">ডেস্কটপ অ্যাপ</a> নিন।')],
    ]],
    [t('Typing', 'লেখা'), [
      [t('In Google Docs the words are only offered to copy', 'Google Docs-এ লেখা বসে না, শুধু Copy দেখায়'), t('Google Docs draws its own page, so an extension cannot type there. Press <b>Copy</b> and paste, or use <a class="link" href="/#install">the desktop app</a>.', 'Google Docs নিজের মতো করে পাতা আঁকে, তাই এক্সটেনশন সেখানে লিখতে পারে না। <b>Copy</b> চেপে পেস্ট করুন, অথবা <a class="link" href="/bn#install">ডেস্কটপ অ্যাপ</a> ব্যবহার করুন।')],
      ...wrongWords(t),
      [t('The shortcut does nothing', 'শর্টকাট কাজ করে না'), t('Pressing <kbd>Ctrl</kbd> twice works only inside a text box. For the other shortcut, open <code>chrome://extensions/shortcuts</code> and set the keys you like.', '<kbd>Ctrl</kbd> দুবার চাপা কাজ করে শুধু টেক্সট বক্সের ভেতরে। অন্য শর্টকাটটার জন্য <code>chrome://extensions/shortcuts</code> খুলে পছন্দমতো কী বসান।')],
    ]],
  ],
};

export const cards = (t, here) => `<nav class="where" aria-label="${t('Where do you use Kotha?', 'Kotha কোথায় ব্যবহার করছেন?')}" data-yours="${t('Your computer', 'আপনার কম্পিউটার')}">${DEVICES.map(([id, name]) => `<a href="${t('', '/bn')}/help/${id}" data-device="${id}"${id === here ? ' aria-current="page"' : ''}>${I(id)}<b>${name}</b><small>${id === 'chrome' ? t('The extension', 'এক্সটেনশন') : t('The app', 'অ্যাপ')}</small></a>`).join('')}</nav>`;

export const stuck = (t, device) => `<section class="stuck">
  <h2>${t('Still not working?', 'এখনো কাজ করছে না?')}</h2>
  <p>${t('Tell us what happens. We read every report and answer by email.', 'কী হচ্ছে আমাদের জানান। প্রতিটা রিপোর্ট আমরা পড়ি, উত্তর দিই ইমেইলে।')}</p>
  <div class="actions"><a class="btn" href="${t('', '/bn')}/report${device ? `#${device}` : ''}">${t('Report a problem', 'সমস্যা জানান')}</a><a class="btn alt" href="https://wa.me/8801616092707">${t('Write on WhatsApp', 'WhatsApp-এ লিখুন')}</a></div>
</section>
`;

const NAMES = { mac: (t) => t('on a Mac', 'Mac-এ'), windows: (t) => t('on Windows', 'Windows-এ'), linux: (t) => t('on Linux', 'Linux-এ'), chrome: (t) => t('in Chrome', 'Chrome-এ') };

export function help(lang) {
  const t = words(lang);
  return shell(lang, '/help', {
    title: t('Kotha help: solve a problem', 'Kotha কাজ না করলে: সমস্যার সমাধান'),
    description: t('Kotha does not hear you, type or open? Choose your computer and find the fix.', 'Kotha শুনছে না, লিখছে না বা খুলছে না? আপনার কম্পিউটার বেছে নিয়ে সমাধান দেখুন।'),
    main: `<h1>${t('Something not working?', 'কোনো সমস্যা হচ্ছে?')}</h1>
<p>${t('Choose where you use Kotha. Each page has the problems of that device and how to solve them.', 'Kotha কোথায় ব্যবহার করছেন বেছে নিন। প্রতিটা ডিভাইসের সমস্যা আর সমাধান আলাদা পাতায় আছে।')}</p>
${cards(t)}
<h2>${t('Try these first', 'আগে এই তিনটা দেখুন')}</h2>
<ol>
<li>${t('Open any website to check your internet. Kotha needs it to hear you.', 'যেকোনো ওয়েবসাইট খুলে দেখুন ইন্টারনেট আছে কি না। Kotha-র শুনতে ইন্টারনেট লাগে।')}</li>
<li>${t('Quit Kotha and open it again. In Chrome, refresh the page.', 'Kotha বন্ধ করে আবার খুলুন। Chrome-এ হলে পাতাটা রিফ্রেশ করুন।')}</li>
<li>${t('In the app, open <b>Settings…</b> and then <b>Permissions</b>. Everything there should have a green tick.', 'অ্যাপে <b>Settings…</b>, তারপর <b>Permissions</b> খুলুন। সবগুলোর পাশে সবুজ টিক থাকার কথা।')}</li>
</ol>
${stuck(t)}`,
  });
}

export const helpFor = (device) => (lang) => {
  const t = words(lang);
  const where = NAMES[device](t);
  return shell(lang, `/help/${device}`, {
    title: t(`Kotha not working ${where}? How to fix it`, `${where} Kotha কাজ না করলে যা করবেন`),
    description: t(`Problems with Kotha ${where} and how to solve them: installing, the microphone, typing, the shortcut and updates.`, `${where} Kotha-র সমস্যা ও সমাধান: ইনস্টল, মাইক্রোফোন, লেখা, শর্টকাট আর আপডেট।`),
    main: `<h1>${t(`Fix Kotha ${where}`, `${where} Kotha কাজ না করলে`)}</h1>
<p>${t('Choose what you see. Messages are written as Kotha shows them.', 'আপনার যে সমস্যা হচ্ছে সেটায় চাপুন। Kotha যে ইংরেজি বার্তা দেখায়, এখানে হুবহু সেটাই লেখা আছে।')}</p>
${cards(t, device)}
${PROBLEMS[device](t).map(([group, items]) => `<section class="ask"><h2>${group}</h2>
${items.map(([problem, fix]) => `<details><summary><span>${problem}</span></summary><p>${fix}</p></details>`).join('\n')}</section>`).join('\n')}
${stuck(t, device)}`,
  });
};

const choice = (t, name, label, options) => `<label>${label}<select name="${name}" required><option value="">${t('Choose', 'বেছে নিন')}</option>${options.map(([value, text]) => `<option value="${value}">${text}</option>`).join('')}</select></label>
  `;
export const places = (t) => choice(t, 'device', t('Where do you use Kotha?', 'Kotha কোথায় ব্যবহার করছেন?'), DEVICES.map(([id, name]) => [id, id === 'chrome' ? t('Chrome extension', 'Chrome এক্সটেনশন') : name]));
export const problems = (t) => choice(t, 'problem', t('What is the problem?', 'কী সমস্যা?'), [
  ['Installing or opening', t('It does not install or open', 'ইনস্টল হয় না বা খোলে না')],
  ['Listening', t('It does not hear me', 'আমার কথা শোনে না')],
  ['Stops', t('It stops by itself', 'নিজে থেকে থেমে যায়')],
  ['Typing', t('The words do not land in my program', 'কথা শোনে, কিন্তু অ্যাপে লেখা হয় না')],
  ['Wrong words', t('Words or marks are wrong', 'ভুল শব্দ বা ভুল চিহ্ন লেখে')],
  ['Shortcut', t('The shortcut does not work', 'শর্টকাট কাজ করে না')],
  ['Update', t('It does not update', 'আপডেট হয় না')],
  ['Something else', t('Something else', 'অন্য কিছু')],
]);
export const details = (t, hint) => `<label>${t('Kotha details (if you have them)', 'Kotha-র তথ্য (থাকলে)')}<textarea name="details" rows="3" maxlength="600" aria-describedby="details-help"></textarea></label>
    <p class="hint" id="details-help">${hint}</p>
    `;

export function report(lang) {
  const t = words(lang);
  return shell(lang, '/report', {
    title: t('Report a problem with Kotha', 'Kotha-র সমস্যা জানান'),
    description: t('Tell us what goes wrong in Kotha, so we can fix it. No account needed.', 'Kotha-তে কী সমস্যা হচ্ছে জানান, আমরা ঠিক করে দেব। কোনো অ্যাকাউন্ট লাগে না।'),
    main: `<h1>${t('Report a problem', 'সমস্যা জানান')}</h1>
<p>${t(`Many problems have a quick fix: <a class="link" href="/help">look for yours first</a>. If it is not there, tell us here. We answer by email, usually within one working day.`, `অনেক সমস্যার সমাধান সাথে সাথেই করা যায়, <a class="link" href="/bn/help">আগে এখানে খুঁজে দেখুন</a>। না পেলে নিচে লিখে পাঠান। উত্তর দিই ইমেইলে, সাধারণত এক কর্মদিবসের মধ্যে।`)}</p>
${form(t, places(t) + problems(t), t('What did you do, and what happened?', 'কী করছিলেন, আর কী হলো?'), details(t, t('In the app, open <b>Help</b> and press <b>Copy details</b>, then paste here. It has the version of Kotha and of your computer, and nothing you dictated.', 'অ্যাপে <b>Help</b> খুলে <b>Copy details</b> চাপুন, তারপর এখানে পেস্ট করুন। এতে Kotha আর কম্পিউটারের ভার্সন থাকে, আপনার বলা কোনো কথা থাকে না।')), t('Send report', 'রিপোর্ট পাঠান'))}
<p class="hint">${t(`Have a screenshot? Send it on <a class="link" href="https://wa.me/8801616092707">WhatsApp</a> or to <a class="link" href="mailto:${EMAIL}">${EMAIL}</a>.`, `স্ক্রিনশট থাকলে <a class="link" href="https://wa.me/8801616092707">WhatsApp</a>-এ বা <a class="link" href="mailto:${EMAIL}">${EMAIL}</a>-এ পাঠান।`)}</p>
`,
  });
}
