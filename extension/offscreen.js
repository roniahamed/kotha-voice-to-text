// Runs speech recognition here so one microphone permission covers every site.
// One port is one dictation session: closing the tab closes the port and the microphone.
let current;
let idle;
// These pass by themselves: a network drop, a microphone being switched, the browser cutting recognition off.
const PASSING = ['aborted', 'network', 'audio-capture'];
const TRIES = 3;

chrome.runtime.onConnect.addListener((port) => {
  if (port.name !== 'dictation') return;
  current?.replace();
  clearTimeout(idle); // After replace(), which starts it.

  const recognition = new webkitSpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  let stopping = false;
  let failure = null;
  let failed = 0; // Failures in a row without any words between them.
  let retry = null;
  let open = true;

  const session = {
    replace() {
      port.postMessage({ type: 'ended', error: null });
      session.end();
    },
    end() {
      if (!open) return;
      open = false;
      clearTimeout(retry);
      recognition.abort();
      port.disconnect();
      if (current === session) current = null;
      idle = setTimeout(() => window.close(), 30_000);
    },
  };
  current = session;

  recognition.onstart = () => port.postMessage({ type: 'listening' });
  recognition.onspeechstart = () => port.postMessage({ type: 'speech', on: true });
  recognition.onspeechend = () => port.postMessage({ type: 'speech', on: false });
  recognition.onresult = (event) => {
    failed = 0;
    let interim = '';
    for (const result of [...event.results].slice(event.resultIndex)) {
      if (result.isFinal) port.postMessage({ type: 'final', text: result[0].transcript });
      else interim += result[0].transcript;
    }
    port.postMessage({ type: 'interim', text: interim });
  };
  recognition.onerror = ({ error }) => {
    if (error !== 'no-speech') failure = error;
  };
  // The browser ends recognition after silence, and we end it to change language. Both resume here.
  recognition.onend = () => {
    if (!open) return;
    if (!stopping && !failure) return recognition.start();
    if (!stopping && PASSING.includes(failure) && failed < TRIES) {
      failed++;
      failure = null;
      retry = setTimeout(() => { retry = null; recognition.start(); }, 400 * failed);
      return;
    }
    finish();
  };
  const finish = () => {
    port.postMessage({ type: 'ended', error: stopping ? null : failure });
    session.end();
  };

  port.onDisconnect.addListener(session.end);
  port.onMessage.addListener(({ type, lang }) => {
    if (type === 'stop') {
      stopping = true;
      if (retry) finish(); else recognition.stop(); // Between tries nothing is running that could end.
    } else if (type === 'start') {
      recognition.lang = lang;
      recognition.start();
    } else if (type === 'language') {
      recognition.lang = lang;
      recognition.stop();
    }
  });
});
