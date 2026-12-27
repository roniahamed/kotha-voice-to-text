const said = document.getElementById('said'), typed = document.getElementById('typed');
document.querySelector('.pick').addEventListener('click', ({ target }) => {
  if (!target.dataset.said) return;
  for (const button of target.parentElement.children) button.setAttribute('aria-pressed', String(button === target));
  said.textContent = target.dataset.said;
  typed.textContent = target.dataset.typed;
});

// Browsers do not open chrome:// addresses from a link, so offer a copy.
document.getElementById('copy').addEventListener('click', async ({ currentTarget }) => {
  await navigator.clipboard.writeText('chrome://extensions');
  currentTarget.querySelector('span').textContent = currentTarget.dataset.done;
});
