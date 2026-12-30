// Runs speech recognition here so one microphone permission covers every site.
// One port is one dictation session: closing the tab closes the port and the microphone.
let current;
let idle;
// These pass by themselves: a network drop, a microphone being switched, the browser cutting recognition off.
const PASSING = ['aborted', 'network', 'audio-capture'];
const TRIES = 3;
const ANSWER = 8000; // The browser can hear speech and then send nothing, not even an error.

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
  let words = ''; // Heard, but not finished yet.
  let unanswered = false; // Speech was heard, and no words have come.
  let silent = 0; // Sessions in a row that ended that way.
  let restarting = false;
  let watch = null;
  let lastFinal = '';
  let lastFinalAt = 0;

  const emitFinal = (raw) => {
    let clean = (raw || '').trim().replace(/\s+/g, ' ');
    if (!clean) return;
    const now = Date.now();
    if (lastFinal && now - lastFinalAt < 3500) {
      if (clean === lastFinal || lastFinal.startsWith(clean)) return;
      if (clean.startsWith(`${lastFinal} `)) {
        const full = clean;
        clean = clean.slice(lastFinal.length).trim();
        lastFinal = full;
        lastFinalAt = now;
        if (clean) port.postMessage({ type: 'final', text: clean });
        return;
      }
    }
    lastFinal = clean;
    lastFinalAt = now;
    port.postMessage({ type: 'final', text: clean });
  };

  // Starts recognition again if nothing comes in time. Aborting ends it even when the browser no longer answers.
  const expectAnswer = (time = ANSWER) => {
    clearTimeout(watch);
    watch = setTimeout(() => { restarting = true; recognition.abort(); }, time);
  };

  const session = {
    replace() {
      port.postMessage({ type: 'ended', error: null });
      session.end();
    },
    end() {
      if (!open) return;
      open = false;
      clearTimeout(retry);
      clearTimeout(watch);
      recognition.abort();
      port.disconnect();
      if (current === session) current = null;
      idle = setTimeout(() => window.close(), 30_000);
    },
  };
  current = session;

  recognition.onstart = () => port.postMessage({ type: 'listening', stuck: silent > 1 });
  recognition.onspeechstart = () => {
    unanswered = true;
    if (!stopping) expectAnswer();
    port.postMessage({ type: 'speech', on: true });
  };
  recognition.onspeechend = () => port.postMessage({ type: 'speech', on: false });
  recognition.onresult = (event) => {
    failed = 0;
    silent = 0;
    unanswered = false;
    if (!stopping) expectAnswer();
    let interim = '';
    for (const result of [...event.results].slice(event.resultIndex)) {
      if (result.isFinal) emitFinal(result[0].transcript);
      else interim += result[0].transcript;
    }
    words = interim;
    port.postMessage({ type: 'interim', text: interim });
  };
  recognition.onerror = ({ error }) => {
    if (error !== 'no-speech' && !restarting) failure = error;
  };
  // The browser ends recognition after silence, and we end it to change language. Both resume here.
  recognition.onend = () => {
    clearTimeout(watch);
    if (!open) return;
    if (words) emitFinal(words);
    if (unanswered) silent++;
    words = '';
    unanswered = false;
    restarting = false;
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
      if (retry) return finish(); // Between tries nothing is running that could end.
      recognition.stop();
      expectAnswer(3000);
    } else if (type === 'start') {
      recognition.lang = lang;
      recognition.start();
    } else if (type === 'language') {
      recognition.lang = lang;
      recognition.stop();
      expectAnswer(3000);
    }
  });
});
