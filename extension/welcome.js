const $ = (id) => document.getElementById(id);

const strip = document.querySelector('.voice');
for (let i = 0; i < 160; i++) {
  const bar = document.createElement('i');
  // Two overlapping waves read as speech: words, then pauses.
  bar.style.height = `${12 + 126 * Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.17))}px`;
  strip.append(bar);
}

$('blocked').hidden = location.hash !== '#blocked';

function showMic(state) {
  $('allow').hidden = state === 'granted';
  $('mic').textContent = {
    granted: 'Microphone allowed.',
    denied: 'Microphone is blocked. Click the icon at the left of the address bar, allow the microphone, then reload this page.',
  }[state] ?? '';
}

navigator.permissions.query({ name: 'microphone' }).then((permission) => {
  showMic(permission.state);
  permission.onchange = () => showMic(permission.state);
});

$('allow').addEventListener('click', async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((track) => track.stop());
  } catch (error) {
    if (error.name === 'NotFoundError') $('mic').textContent = 'No microphone found. Connect one and try again.';
  }
});

chrome.commands.getAll().then((commands) => {
  const shortcut = commands.find((command) => command.name === '_execute_action')?.shortcut;
  if (!shortcut) return;
  const key = document.createElement('kbd');
  key.textContent = shortcut;
  $('shortcut').replaceChildren(' Or press ', key, '.');
});

function toggle() {
  $('pad').focus();
  kothaToggle();
}
$('try').addEventListener('click', toggle);
chrome.runtime.onMessage.addListener((message) => { if (message.type === 'toggle') toggle(); });
