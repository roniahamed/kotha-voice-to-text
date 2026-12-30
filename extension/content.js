(() => {
  if (globalThis.kothaToggle) return;

  const LANGUAGES = globalThis.kothaLanguages;
  const { compose, listenFor, preview } = globalThis.kothaWriting;
  const ERRORS = {
    'not-allowed': 'Kotha needs your microphone.',
    'service-not-allowed': 'This browser has speech recognition turned off.',
    'audio-capture': 'No microphone found. Connect one and try again.',
    network: 'Could not reach the speech service. Check your internet connection.',
    'language-not-supported': 'This browser cannot recognise that language. Start again and choose another.',
  };

  const CSS = `
    :host { all: initial; }
    .bar {
      position: fixed; top: 0; left: 50%; transform: translateX(-50%); z-index: 2147483647;
      box-sizing: border-box; width: min(600px, calc(100vw - 24px)); padding: 0 10px 0 18px;
      display: flex; align-items: center; gap: 14px; min-height: 60px;
      background: #092a24; color: #f4fff9; border-top: 4px solid #92efc6; border-radius: 0 0 18px 18px;
      box-shadow: 0 6px 22px rgb(3 28 23 / .4);
      font: 500 15px/1.4 Manrope, system-ui, "Kohinoor Bangla", "Nirmala UI", sans-serif;
      animation: drop .22s ease-out;
    }
    @keyframes drop { from { transform: translate(-50%, -100%); } }
    .voice { align-self: flex-start; display: flex; gap: 4px; height: 40px; flex: none; }
    .voice i {
      width: 5px; height: var(--h); background: #92efc6; border-radius: 0 0 3px 3px;
      transform: scaleY(.28); transform-origin: top; transition: transform .2s;
    }
    .speaking .voice i { animation: speak .5s ease-in-out var(--d) infinite alternate; }
    @keyframes speak { from { transform: scaleY(.35); } to { transform: scaleY(1); } }
    .text {
      flex: 1; min-width: 0; padding: 10px 0; max-height: 4.2em; overflow-y: auto;
      overflow-wrap: anywhere; user-select: text;
    }
    select, button {
      font: inherit; font-size: 14px; color: inherit; height: 36px; border-radius: 8px; cursor: pointer;
      background: #1c5043; border: 1px solid #ffffff24; box-sizing: border-box; flex: none;
    }
    select { width: 164px; padding: 0 6px; }
    option { background: #fff; color: #0c3029; }
    button { padding: 0 14px; }
    button.main { background: #9df6cc; border-color: #9df6cc; color: #073328; font-weight: 650; }
    :is(select, button):hover { filter: brightness(1.12); }
    :is(select, button):focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
    .mic {
      position: fixed; z-index: 2147483647; width: 36px; height: 26px; padding: 0;
      display: grid; place-items: center;
      background: #08674f; border: 0; border-top: 3px solid #92efc6; border-radius: 0 0 9px 9px;
      box-shadow: 0 2px 8px rgb(3 28 23 / .35); touch-action: none;
    }
    .mic i {
      width: 16px; height: 16px; background: #fff;
      clip-path: path("M8 0a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0V3a3 3 0 0 1 3-3zM2.8 7h1.6a3.6 3.6 0 0 0 7.2 0h1.6a5.2 5.2 0 0 1-4.4 5.1V14h2.4v1.6H4.8V14h2.4v-1.9A5.2 5.2 0 0 1 2.8 7z");
    }
    [hidden] { display: none; }
    @media (max-width: 480px) { .voice { display: none; } .bar { gap: 8px; padding-left: 12px; } select { width: 90px; } }
    @media (prefers-reduced-motion: reduce) {
      .bar, .speaking .voice i { animation: none; }
      .speaking .voice i { transform: scaleY(1); }
    }`;

  let ui = null;
  let port = null;
  let lang = null;
  let target = null;
  let mic = null;
  let focusedAt = 0;
  const SPOT = `mic ${location.host}`;
  let moved = [0, 0]; // How far the user has dragged the mic from its corner, on this site.
  chrome.storage.local.get(SPOT).then((saved) => { moved = saved[SPOT] ?? moved; placeMic(); });
  let added = ''; // The sentence mark Kotha typed last. It may be corrected if the user carries on.
  let pending = ''; // Speech that had no text box to go into; kept so the user can copy it.

  function activeElement() {
    let el = document.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
    return el;
  }

  // Password fields are left out on purpose.
  const isEditable = (el) =>
    !!el && !el.readOnly && !el.disabled &&
    (el.isContentEditable || el.localName === 'textarea' ||
      (el.localName === 'input' && ['text', 'search', 'url', 'email', 'tel'].includes(el.type)));

  function trackTarget() {
    const el = activeElement();
    if (isEditable(el)) {
      if (el !== target) added = '';
      target = el;
    }
    return el;
  }

  function characterBefore(el) {
    if (!el.isContentEditable) return el.value.slice(0, el.selectionStart ?? 0).slice(-1);
    const selection = el.ownerDocument.getSelection();
    if (!selection.rangeCount) return '';
    const { startContainer, startOffset } = selection.getRangeAt(0);
    if (startContainer.nodeType === Node.TEXT_NODE) return startContainer.data.slice(0, startOffset).slice(-1);
    const previous = startContainer.childNodes[startOffset - 1];
    return previous?.nodeType === Node.TEXT_NODE ? previous.data.slice(-1) : '';
  }

  // Messages and documents take sentence marks. Search boxes, names and addresses do not.
  const isProse = (el) =>
    (el.isContentEditable || el.localName === 'textarea') && !['combobox', 'searchbox'].includes(el.role);

  async function insert(text) {
    const active = trackTarget();
    if (!target?.isConnected) return false;
    if (active !== target) {
      // Never pull focus out of another field, such as a password.
      if (['input', 'textarea', 'select', 'iframe'].includes(active?.localName)) return false;
      target.focus();
    }
    const next = compose({ text, lang, before: characterBefore(target), added, prose: isProse(target) });
    if (next.replace) {
      edit('deleteContentBackward', 'delete');
      // Lexical applies the deletion a moment later and would overwrite text typed before that.
      await new Promise((resolve) => setTimeout(resolve));
    }
    if (!edit('insertText', 'insertText', next.text)) return false;
    added = next.mark;
    return true;
  }

  function edit(inputType, command, data = null) {
    // execCommand skips beforeinput, which editors such as Slate rely on, so send it as typing would.
    if (target.isContentEditable) {
      const typed = new InputEvent('beforeinput', { inputType, data, bubbles: true, cancelable: true, composed: true });
      if (!target.dispatchEvent(typed)) return true;
    }
    return target.ownerDocument.execCommand(command, false, data);
  }

  function copy(text) {
    const onCopy = (event) => {
      event.clipboardData.setData('text/plain', text);
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    window.addEventListener('copy', onCopy, { capture: true, once: true });
    const done = document.execCommand('copy');
    window.removeEventListener('copy', onCopy, { capture: true });
    return done;
  }

  function make(tag, props, ...children) {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...children);
    return el;
  }

  function mount(name, content) {
    const host = document.createElement(name);
    const root = host.attachShadow({ mode: 'closed' });
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(CSS);
    root.adoptedStyleSheets = [sheet];
    root.append(content);
    // Clicking a button must not take focus away from the text box.
    content.addEventListener('mousedown', (event) => { if (event.target.closest('button')) event.preventDefault(); });
    // Everything outside an open modal dialog is inert, so go inside it.
    (target?.closest(':modal') ?? document.documentElement).append(host);
    return host;
  }

  const clamp = (value, max) => Math.max(0, Math.min(value, max));

  // The small button on the corner of the text box in use, or where the user dragged it.
  function placeMic() {
    if (!mic) return;
    const box = mic.field.getBoundingClientRect();
    if (!box.width) return hideMic();
    // Sits on top of the box, so it never covers what is being typed.
    const top = (box.top >= 26 ? box.top - 26 : box.bottom) + moved[1];
    const inView = box.bottom > 0 && box.top < innerHeight; // Otherwise it scrolls away with the box.
    mic.button.style.left = `${clamp(Math.min(box.right, innerWidth) - 44 + moved[0], innerWidth - 36)}px`;
    mic.button.style.top = `${inView ? clamp(top, innerHeight - 26) : top}px`;
  }

  function hideMic() {
    mic?.host.remove();
    mic?.observer.disconnect();
    mic = null;
  }

  function showMic(field) {
    hideMic();
    if (ui || field.getBoundingClientRect().width < 120) return;
    const button = make('button', { type: 'button', className: 'mic', title: 'Dictate with Kotha (or press Ctrl twice). Drag to move.', ariaLabel: 'Dictate with Kotha' }, make('i'));
    let dragged = false;
    button.addEventListener('pointerdown', (down) => {
      if (down.button) return;
      dragged = false;
      const from = [down.clientX - moved[0], down.clientY - moved[1]];
      button.setPointerCapture(down.pointerId);
      button.onpointermove = ({ clientX, clientY }) => {
        dragged ||= Math.hypot(clientX - down.clientX, clientY - down.clientY) > 4;
        if (!dragged) return;
        moved = [clamp(clientX, innerWidth) - from[0], clamp(clientY, innerHeight) - from[1]];
        placeMic();
      };
    });
    button.addEventListener('lostpointercapture', () => {
      button.onpointermove = null;
      if (dragged) chrome.storage.local.set({ [SPOT]: moved });
    });
    // Letting go after a drag also counts as a click.
    button.addEventListener('click', () => { if (dragged) dragged = false; else start(); });
    const observer = new ResizeObserver(placeMic);
    mic = { field, button, observer, host: mount('kotha-mic', button) };
    observer.observe(field);
    placeMic();
  }

  function onFocus() {
    const el = trackTarget();
    if (el !== target) return hideMic();
    focusedAt = Date.now();
    showMic(el);
  }

  function buildUi() {
    const bars = [18, 30, 24, 38, 27, 34, 20].map((height, i) => {
      const bar = make('i');
      bar.style.setProperty('--h', `${height}px`);
      bar.style.setProperty('--d', `${-i * 0.13}s`);
      return bar;
    });
    const text = make('div', { className: 'text', role: 'status', dir: 'auto' });
    const select = make('select', { ariaLabel: 'Language you are speaking', title: 'Alt+Shift+L switches between your last two languages' },
      ...Object.entries(LANGUAGES).map(([value, name]) => make('option', { value, textContent: name })));
    const extra = make('button', { type: 'button', hidden: true });
    const main = make('button', { type: 'button', className: 'main' });
    const bar = make('div', { className: 'bar', role: 'region', ariaLabel: 'Kotha dictation' },
      make('div', { className: 'voice', ariaHidden: 'true' }, ...bars), text, select, extra, main);
    select.addEventListener('change', () => {
      chrome.storage.local.set({ lang: select.value, previous: lang });
      lang = select.value;
      port?.postMessage({ type: 'language', lang: listenFor(lang) });
      target?.focus();
    });
    return { host: mount('kotha-dictation', bar), bar, text, select, extra, main };
  }

  function setButton(button, label, onClick) {
    button.hidden = !label;
    button.textContent = label ?? '';
    button.onclick = onClick ?? null;
  }

  function say(text) {
    ui.text.textContent = text;
    ui.text.scrollTop = ui.text.scrollHeight;
  }

  function offerCopy() {
    setButton(ui.extra, 'Copy', () => {
      if (!copy(pending)) return;
      pending = '';
      if (port) { say('Copied'); setButton(ui.extra); } else close();
    });
  }

  function close() {
    window.removeEventListener('keydown', onKeydown, true);
    document.removeEventListener('visibilitychange', onHidden);
    ui?.host.remove();
    ui = port = target = null;
    pending = added = '';
    const el = trackTarget();
    if (el && el === target) showMic(el);
  }

  function stop() {
    if (!port) return close();
    say('Finishing…');
    port.postMessage({ type: 'stop' });
  }

  function onKeydown(event) {
    const swap = event.code === 'KeyL' && event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey;
    if (event.key !== 'Escape' && !swap) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (swap) swapLanguage(); else stop();
  }

  async function swapLanguage() {
    const { previous } = await chrome.storage.local.get('previous');
    if (!ui) return;
    ui.select.value = previous ?? (lang.startsWith('en') ? 'bn-BD' : 'en-US');
    ui.select.dispatchEvent(new Event('change'));
  }

  // Ctrl pressed twice on its own starts and stops. Ctrl+C and the like do not count,
  // and neither do key presses a page makes up: those must never open the microphone.
  let ctrlAlone = false;
  let ctrlAt = -Infinity;
  function onCtrl(event) {
    if (!event.isTrusted) return;
    if (event.type !== 'keyup') {
      ctrlAlone = event.key === 'Control' && !event.repeat && !event.altKey && !event.shiftKey && !event.metaKey;
      if (!ctrlAlone) ctrlAt = -Infinity;
    } else if (event.key === 'Control' && ctrlAlone) {
      const twice = event.timeStamp - ctrlAt < 400;
      ctrlAt = twice ? -Infinity : event.timeStamp;
      if (twice && (ui || isEditable(activeElement()))) globalThis.kothaToggle();
    }
  }

  function onHidden() {
    if (document.hidden && port) stop();
  }

  function finish(error) {
    port = null;
    ui.bar.classList.remove('speaking');
    if (error) {
      say(ERRORS[error] ?? 'Dictation stopped unexpectedly. Start it again.');
      if (error === 'not-allowed') {
        setButton(ui.extra, 'Allow microphone', () => {
          chrome.runtime.sendMessage({ type: 'open-welcome' });
          close();
        });
      }
    } else if (!pending) {
      return close();
    } else {
      say(pending);
    }
    if (pending) offerCopy();
    ui.select.hidden = true;
    setButton(ui.main, 'Close', close);
  }

  async function onMessage({ type, text, on, error, stuck }) {
    if (type === 'listening') {
      trackTarget();
      if (stuck) say('I hear you, but no words are coming back. Check your internet connection.');
      else if (!pending) say(target ? 'Listening…' : 'Listening… Click a text box, or speak and copy.');
    } else if (type === 'speech') {
      ui.bar.classList.toggle('speaking', on);
    } else if (type === 'interim') {
      trackTarget();
      if (text) say(preview(text, lang));
    } else if (type === 'final') {
      const words = text.trim();
      if (!words) return;
      if (await insert(words)) {
        say(preview(words, lang));
      } else {
        const next = compose({ text: words, lang, before: pending.slice(-1), added, prose: true });
        pending = (next.replace ? pending.slice(0, -1) : pending) + next.text;
        added = next.mark;
        say(pending);
        offerCopy();
      }
    } else if (type === 'ended') {
      finish(error);
    }
  }

  async function start() {
    trackTarget();
    hideMic();
    ui = buildUi();
    const opened = ui;
    setButton(ui.main, 'Stop', stop);
    say('Starting…');
    window.addEventListener('keydown', onKeydown, true);
    document.addEventListener('visibilitychange', onHidden);

    ({ lang } = await chrome.storage.local.get('lang'));
    // Versions before 1.3 could store languages this menu no longer has.
    if (!LANGUAGES[lang]) lang = lang === 'bn-Mix' ? 'bn-BD' : globalThis.kothaLocalLanguage(Object.keys(LANGUAGES));
    const ready = await chrome.runtime.sendMessage({ type: 'prepare' });
    if (ui !== opened) return; // Closed while starting.
    ui.select.value = lang;
    if (!ready) return finish('unknown');

    const session = chrome.runtime.connect({ name: 'dictation' });
    port = session;
    // One at a time and in order, because typing can take a moment.
    let queue = Promise.resolve();
    const inOrder = (handle) => (message) => {
      queue = queue.then(() => (port === session ? handle(message) : undefined)).catch(console.error);
    };
    session.onMessage.addListener(inOrder(onMessage));
    session.onDisconnect.addListener(inOrder(() => finish(pending ? null : 'unknown')));
    session.postMessage({ type: 'start', lang: listenFor(lang) });
  }

  document.addEventListener('focusin', onFocus);
  document.addEventListener('focusout', hideMic);
  document.addEventListener('input', placeMic);
  document.addEventListener('scroll', placeMic, { capture: true, passive: true });
  window.addEventListener('resize', placeMic);
  for (const type of ['keydown', 'keyup', 'pointerdown']) window.addEventListener(type, onCtrl, true);
  if (isEditable(activeElement())) onFocus();

  globalThis.kothaToggle = () => (ui ? stop() : start());
  // Every frame has this script. The icon acts on the one dictating, else the one typed in last.
  globalThis.kothaPriority = () => (ui ? Number.MAX_SAFE_INTEGER : focusedAt);
})();
