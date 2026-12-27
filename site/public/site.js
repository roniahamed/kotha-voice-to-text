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
