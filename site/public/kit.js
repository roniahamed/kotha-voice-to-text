// The theme and the phone menu of the SoftNove look. Loaded in the head without defer, so a dark page never flashes white.
const root = document.documentElement;
let theme;
try { theme = localStorage.getItem('softnove_theme'); } catch {}
if (theme === 'dark' || (!theme && matchMedia('(prefers-color-scheme: dark)').matches)) root.dataset.theme = 'dark';

document.addEventListener('DOMContentLoaded', () => {
  const night = document.getElementById('theme-toggle'), menu = document.getElementById('menu');
  const mark = () => night.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  mark();
  night.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    mark();
    try { localStorage.setItem('softnove_theme', root.dataset.theme); } catch {}
  });
  if (!menu) return;
  const open = on => { menu.setAttribute('aria-expanded', String(on)); menu.closest('.bar').classList.toggle('open', on); };
  menu.addEventListener('click', () => open(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => { if (!menu.contains(event.target)) open(false); });
  document.addEventListener('focusin', event => { if (!event.target.closest('.top nav,#menu')) open(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { open(false); menu.focus(); }
  });
});
