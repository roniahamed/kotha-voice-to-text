const WELCOME = chrome.runtime.getURL('welcome.html');

chrome.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === 'install') chrome.tabs.create({ url: WELCOME });
});

chrome.action.onClicked.addListener(async (tab) => {
  // Extensions cannot be injected into their own pages, so the welcome page toggles itself.
  if (tab.url?.startsWith(WELCOME)) return chrome.tabs.sendMessage(tab.id, { type: 'toggle' });
  const target = { tabId: tab.id, allFrames: true };
  try {
    // Tabs opened before the extension was installed do not have the script yet.
    await chrome.scripting.executeScript({ target, files: ['english-words.js', 'writing.js', 'local-language.js', 'content.js'] });
    const frames = await chrome.scripting.executeScript({ target, func: () => globalThis.kothaPriority() });
    const { frameId } = frames.reduce((best, frame) => (frame.result > best.result ? frame : best));
    await chrome.scripting.executeScript({
      target: { tabId: tab.id, frameIds: [frameId] },
      func: () => globalThis.kothaToggle(),
    });
  } catch {
    // Browser pages, the Web Store and similar pages refuse scripts.
    chrome.tabs.create({ url: `${WELCOME}#blocked` });
  }
});

let creating;
async function ensureOffscreen() {
  if (await chrome.offscreen.hasDocument()) return;
  creating ??= chrome.offscreen
    .createDocument({
      url: 'offscreen.html',
      reasons: ['USER_MEDIA'],
      justification: 'Listen to the microphone while the user is dictating.',
    })
    .finally(() => { creating = null; });
  await creating;
}

chrome.runtime.onMessage.addListener((message, _sender, respond) => {
  if (message.type === 'open-welcome') chrome.tabs.create({ url: WELCOME });
  if (message.type !== 'prepare') return;
  ensureOffscreen().then(() => respond(true), () => respond(false));
  return true;
});
