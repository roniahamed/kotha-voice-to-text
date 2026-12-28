// The language to start with, before the user has chosen one: the main language where they are.
// The country comes from the computer's time zone, so it needs no location permission and no request.
(() => {
  /** Every language on offer. The desktop app uses this list too. */
  globalThis.kothaLanguages = {
    'bn-BD': 'বাংলা + English', 'bn-Latn': 'Banglish', 'bn-IN': 'বাংলা (ভারত)', 'bn-Only': 'শুধু বাংলা অক্ষর',
    'en-US': 'English (US)', 'en-GB': 'English (UK)', 'en-IN': 'English (India)',
    'hi-IN': 'हिन्दी', 'ur-PK': 'اردو', 'ar-SA': 'العربية', 'ta-IN': 'தமிழ்', 'te-IN': 'తెలుగు',
    'mr-IN': 'मराठी', 'gu-IN': 'ગુજરાતી', 'kn-IN': 'ಕನ್ನಡ', 'ml-IN': 'മലയാളം', 'ne-NP': 'नेपाली', 'si-LK': 'සිංහල',
    'fa-IR': 'فارسی', 'he-IL': 'עברית', 'tr-TR': 'Türkçe',
    'es-ES': 'Español', 'es-MX': 'Español (México)', 'fr-FR': 'Français', 'de-DE': 'Deutsch', 'pt-BR': 'Português (Brasil)', 'pt-PT': 'Português (Portugal)',
    'it-IT': 'Italiano', 'nl-NL': 'Nederlands', 'sv-SE': 'Svenska', 'pl-PL': 'Polski', 'cs-CZ': 'Čeština',
    'ro-RO': 'Română', 'hu-HU': 'Magyar', 'el-GR': 'Ελληνικά', 'ru-RU': 'Русский', 'uk-UA': 'Українська',
    'id-ID': 'Bahasa Indonesia', 'ms-MY': 'Bahasa Melayu', 'fil-PH': 'Filipino', 'vi-VN': 'Tiếng Việt',
    'th-TH': 'ไทย', 'ja-JP': '日本語', 'ko-KR': '한국어', 'zh-CN': '中文 (普通话)', 'zh-TW': '中文 (台灣)', 'sw-KE': 'Kiswahili',
  };

  const ZONES = {
    'bn-BD': 'Asia/Dhaka Asia/Dacca',
    'hi-IN': 'Asia/Kolkata Asia/Calcutta',
    'ur-PK': 'Asia/Karachi',
    'ne-NP': 'Asia/Kathmandu Asia/Katmandu',
    'si-LK': 'Asia/Colombo',
    'zh-CN': 'Asia/Shanghai Asia/Urumqi Asia/Chongqing Asia/Harbin',
    'zh-TW': 'Asia/Taipei',
    'ja-JP': 'Asia/Tokyo',
    'ko-KR': 'Asia/Seoul',
    'th-TH': 'Asia/Bangkok',
    'vi-VN': 'Asia/Ho_Chi_Minh Asia/Saigon',
    'id-ID': 'Asia/Jakarta Asia/Pontianak Asia/Makassar Asia/Jayapura',
    'ms-MY': 'Asia/Kuala_Lumpur Asia/Kuching',
    'fil-PH': 'Asia/Manila',
    'fa-IR': 'Asia/Tehran',
    'he-IL': 'Asia/Jerusalem Asia/Tel_Aviv',
    'tr-TR': 'Europe/Istanbul Asia/Istanbul',
    'ar-SA': 'Asia/Riyadh Asia/Dubai Asia/Qatar Asia/Kuwait Asia/Bahrain Asia/Muscat Asia/Aden Asia/Baghdad Asia/Amman Asia/Beirut Asia/Damascus Asia/Gaza Asia/Hebron ' +
      'Africa/Cairo Africa/Tripoli Africa/Tunis Africa/Algiers Africa/Casablanca Africa/Khartoum',
    'ru-RU': 'Europe/Moscow Europe/Kaliningrad Europe/Samara Europe/Volgograd Europe/Saratov Europe/Astrakhan Europe/Ulyanovsk Europe/Kirov Asia/Yekaterinburg Asia/Omsk ' +
      'Asia/Novosibirsk Asia/Barnaul Asia/Tomsk Asia/Novokuznetsk Asia/Krasnoyarsk Asia/Irkutsk Asia/Chita Asia/Yakutsk Asia/Vladivostok Asia/Magadan Asia/Sakhalin Asia/Kamchatka',
    'uk-UA': 'Europe/Kyiv Europe/Kiev',
    'es-ES': 'Europe/Madrid Atlantic/Canary',
    'es-MX': 'America/Mexico_City America/Tijuana America/Monterrey America/Merida America/Cancun America/Chihuahua America/Hermosillo America/Mazatlan America/Bogota ' +
      'America/Lima America/Santiago America/Caracas America/Guayaquil America/La_Paz America/Asuncion America/Montevideo America/Argentina/Buenos_Aires America/Buenos_Aires ' +
      'America/Argentina/Cordoba America/Guatemala America/El_Salvador America/Tegucigalpa America/Managua America/Costa_Rica America/Panama America/Santo_Domingo America/Havana',
    'pt-BR': 'America/Sao_Paulo America/Bahia America/Fortaleza America/Recife America/Belem America/Manaus America/Cuiaba America/Campo_Grande America/Porto_Velho America/Rio_Branco America/Maceio',
    'pt-PT': 'Europe/Lisbon Atlantic/Azores Atlantic/Madeira',
    'fr-FR': 'Europe/Paris',
    'de-DE': 'Europe/Berlin Europe/Vienna',
    'it-IT': 'Europe/Rome',
    'nl-NL': 'Europe/Amsterdam',
    'sv-SE': 'Europe/Stockholm',
    'pl-PL': 'Europe/Warsaw',
    'cs-CZ': 'Europe/Prague',
    'ro-RO': 'Europe/Bucharest',
    'hu-HU': 'Europe/Budapest',
    'el-GR': 'Europe/Athens',
    'sw-KE': 'Africa/Nairobi Africa/Dar_es_Salaam',
    'en-GB': 'Europe/London Europe/Dublin',
    'en-US': 'America/New_York America/Detroit America/Chicago America/Denver America/Boise America/Phoenix America/Los_Angeles America/Anchorage Pacific/Honolulu',
  };

  /** codes: the languages on offer. Countries not listed above get the browser's language, then English. */
  globalThis.kothaLocalLanguage = (codes, zone = Intl.DateTimeFormat().resolvedOptions().timeZone, wanted = navigator.languages) =>
    Object.keys(ZONES).find((code) => ZONES[code].split(' ').includes(zone)) ??
    wanted.map((want) => codes.find((code) => code === want) ?? codes.find((code) => code.split('-')[0] === want.split('-')[0])).find(Boolean) ??
    'en-US';
})();
