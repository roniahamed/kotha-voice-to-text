const said = document.getElementById('said'), typed = document.getElementById('typed');
document.querySelector('.pick')?.addEventListener('click', ({ target }) => {
  if (!target.dataset.said) return;
  for (const button of target.parentElement.children) button.setAttribute('aria-pressed', String(button === target));
  said.textContent = target.dataset.said;
  typed.textContent = target.dataset.typed;
});

// Browsers do not open chrome:// addresses from a link, so offer a copy.
document.getElementById('copy')?.addEventListener('click', async ({ currentTarget }) => {
  await navigator.clipboard.writeText('chrome://extensions');
  currentTarget.querySelector('span').textContent = currentTarget.dataset.done;
});

// The support inbox takes only a name, an email and a message, so the stars go at the top of the message.
if (document.querySelector('[name=stars]')) document.getElementById('contact-form').addEventListener('formdata', ({ formData }) => {
  formData.set('message', `Kotha review: ${formData.get('stars')} out of 5\nMay be shown on the site: ${formData.has('show') ? 'yes' : 'no'}\n\n${formData.get('message')}`);
});

// The same for a problem report. The app and the help pages name the device after the #, and the app adds its details.
const device = document.querySelector('[name=device]');
if (device) {
  device.form.addEventListener('formdata', ({ formData }) => {
    formData.set('message', `Kotha problem: ${formData.get('problem')}\nDevice: ${formData.get('device')}\n\n${formData.get('message')}\n\nDetails:\n${formData.get('details') || 'none'}`);
  });
  const [id, ...details] = decodeURIComponent(location.hash.slice(1)).split('\n');
  if ([...device.options].some(({ value }) => value === id)) device.value = id;
  device.form.elements.details.value = details.join('\n').slice(0, 600);
}

// Sumtiko's contact.js answers in English or Bangla only. The page carries its own language's words on <body>.
const answer = document.getElementById('contact-status'), says = document.body.dataset;
if (answer && says.sending) new MutationObserver(() => {
  const text = answer.textContent;
  if (!text || [says.sending, says.received, says.failed, says.unsure].includes(text)) return;
  answer.textContent = text === 'Sending…' ? says.sending : /^(Message received|Saved in)/.test(text) ? says.received : text.startsWith('Could not confirm') ? says.unsure : says.failed;
}).observe(answer, { childList: true });

// Opens the tab for this computer, or the one named in the address, such as #mac.
const where = document.querySelector('.where');
const { userAgent } = navigator;
const phone = /Android|iPhone|iPad/.test(userAgent) || (/Mac/.test(userAgent) && navigator.maxTouchPoints > 1);
const mine = phone ? null : /Windows/.test(userAgent) ? 'windows' : /Mac/.test(userAgent) ? 'mac' : /Linux/.test(userAgent) ? 'linux' : null;
if (where?.localName === 'nav') {
  if (mine) where.querySelector(`[data-device=${mine}]`).dataset.yours = where.dataset.yours;
} else if (where) {
  const choose = (id) => { const tab = where.querySelector(`[value="${id}"]`); if (tab) tab.checked = true; return tab; };
  document.getElementById('phone').hidden = !phone;
  if (mine) choose(mine).parentElement.dataset.yours = where.dataset.yours;
  const named = () => { if (location.hash && choose(location.hash.slice(1))) document.getElementById('install').scrollIntoView(); };
  addEventListener('hashchange', named);
  named();
}

// A press in the middle of a film starts or stops it.
for (const player of document.querySelectorAll('.player')) {
  const video = player.querySelector('video'), button = player.querySelector('button');
  button.addEventListener('click', () => { if (video.paused) video.play().catch(() => {}); else video.pause(); });
  for (const event of ['play', 'pause', 'ended']) video.addEventListener(event, () => button.classList.toggle('on', !video.paused && !video.ended));
}
