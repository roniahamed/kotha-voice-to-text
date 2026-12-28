// Every version, newest first: for kotha.softnove.com/releases and for the notes on GitHub (store/notes.mjs).
// Each text is [English, Bangla].
export const RELEASES = [
  {
    version: '1.5.0', date: '2026-12-28', title: ['It keeps itself up to date', 'এখন নিজে থেকেই আপডেট হয়'],
    items: [
      [['The desktop app updates itself', 'ডেস্কটপ অ্যাপ নিজে আপডেট হয়'], ['On Windows and Mac a new version installs by itself when you are not dictating. Linux asks for your password first.', 'Windows ও Mac-এ নতুন ভার্সন নিজে থেকেই বসে যায়, আপনি কথা বলার মাঝখানে নয়। Linux আগে আপনার পাসওয়ার্ড চায়।']],
      [['Linux types by itself too', 'Linux-এও সরাসরি লেখা হয়'], ['On newer Linux systems (Wayland) you no longer paste. The desktop asks once whether Kotha may type.', 'নতুন Linux-এও (Wayland) আর পেস্ট করতে হয় না। Kotha লিখতে পারবে কি না, ডেস্কটপ একবার জিজ্ঞেস করে।']],
      [['A clearer start on a Mac', 'Mac-এ শুরু করা সহজ হলো'], ['Kotha opens the page for the permission it needs to type, and tells you when it is ready.', 'লেখার জন্য যে অনুমতি লাগে, Kotha সেই পাতাটা খুলে দেয়। অনুমতি পেলে জানিয়ে দেয়।']],
      [['Open source', 'ওপেন সোর্স'], ['Kotha is now under the MIT licence. Anyone may use the code, change it and send improvements.', 'Kotha এখন MIT লাইসেন্সে। যে কেউ কোড ব্যবহার করতে, বদলাতে আর উন্নতি পাঠাতে পারেন।']],
    ],
  },
  {
    version: '1.4.0', date: '2026-12-28', title: ['Type in every program', 'যেকোনো অ্যাপে মুখে বলে লিখুন'], picture: 'desktop.webp',
    items: [
      [['A desktop app', 'ডেস্কটপ অ্যাপ'], ['For Mac, Windows and Linux. A small mic stays on your screen and types in Word, Telegram, Notes and every other program.', 'Mac, Windows ও Linux-এর জন্য। স্ক্রিনে একটা ছোট মাইক থাকে, Word, Telegram, Notes বা অন্য যেকোনো অ্যাপে লিখে দেয়।']],
      [['Move the mic', 'মাইক সরানো যায়'], ['Drag the mic wherever you like. The extension remembers the place on each site.', 'মাইকটা টেনে যেখানে খুশি রাখুন। কোন সাইটে কোথায় রেখেছেন, এক্সটেনশন মনে রাখে।']],
    ],
  },
  {
    version: '1.3.0', date: '2026-12-27', title: ['English words in English', 'ইংরেজি শব্দ ইংরেজিতে'], picture: 'demo-still.webp',
    items: [
      [['No setting needed', 'আলাদা কিছু বাছতে হয় না'], ['English words inside a Bangla sentence are typed in English. Kotha knows about 1,600 of them, up from about 500.', 'বাংলার মধ্যে ইংরেজি শব্দ বললে ইংরেজিতেই লেখা হয়। আগে চিনত প্রায় ৫০০ শব্দ, এখন প্রায় ১,৬০০।']],
      [['Natural Banglish', 'স্বাভাবিক বাংলিশ'], ['Spelled the way people write in chats: Ajker kaj ta shesh kore phone dibo.', 'চ্যাটে মানুষ যেভাবে লেখে, সেভাবে: Ajker kaj ta shesh kore phone dibo.']],
      [['Only Bangla letters', 'শুধু বাংলা অক্ষর'], ['A choice in the language menu for those who want no English letters.', 'ইংরেজি অক্ষর না চাইলে ভাষার মেনু থেকে এটা বেছে নিন।']],
    ],
  },
  {
    version: '1.2.0', date: '2026-12-27', title: ['More languages, no mouse', 'আরও ভাষা, মাউস ছাড়াই'],
    items: [
      [['Marks for every language', 'সব ভাষার বিরাম চিহ্ন'], ['Each language gets its own marks, and you can say quotes, brackets and dashes.', 'প্রতিটা ভাষায় সেই ভাষার চিহ্ন বসে। উদ্ধৃতি, বন্ধনী আর ড্যাশ মুখেও বলা যায়।']],
      [['Starts in your language', 'আপনার ভাষায় শুরু'], ['The first language is the main language of your country.', 'প্রথমেই থাকে আপনার দেশের প্রধান ভাষা।']],
      [['Shortcuts', 'শর্টকাট'], ['Press Ctrl twice to start or stop. Alt+Shift+L switches between your last two languages.', 'Ctrl দুবার চাপলে চালু বা বন্ধ। Alt+Shift+L চাপলে শেষ দুই ভাষার মধ্যে বদলায়।']],
    ],
  },
  {
    version: '1.0.0', date: '2026-12-27', title: ['The first version', 'প্রথম ভার্সন'],
    items: [[['A mic in every text box', 'প্রতিটা টেক্সট বক্সে মাইক'], ['The Chrome extension: click the mic, speak, and your words are typed.', 'Chrome এক্সটেনশন: মাইকে ক্লিক করে কথা বলুন, লেখা হয়ে যাবে।']]],
  },
];
