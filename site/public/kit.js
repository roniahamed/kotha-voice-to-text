// The theme, the phone menu and the way things appear in the SoftNove look. Loaded in the head without defer, so a dark page never flashes white.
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
  appear();
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-lang]');
    if (!link) return;
    const code = link.dataset.lang;
    document.cookie = `lang=${code}; Path=/; Max-Age=31536000; Secure; SameSite=Lax`;
    if (code === 'en' && !/(?:^|; )lang=en(?:;|$)/.test(document.cookie)) {
      event.preventDefault();
      location.href = (link.getAttribute('href') || '/') + '?lang=en';
    }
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

/** Pictures, cards and headings rise into view the first time they are on screen. Without this script everything is simply there. */
function appear() {
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const all = [...document.querySelectorAll('main :is(.cards,.trio,.duo,.split,.benefit-grid,.step-cards,.does)>*,main :is(.photo,figure,.book),main section h2')];
  const waiting = new Map();
  const seen = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    waiting.get(target).play();
  }), { rootMargin: '0px 0px -8% 0px' });
  for (const el of all) {
    if (el.closest('.hero,.doc-hero') || all.some(other => other !== el && other.contains(el))) continue;
    const picture = el.matches('img,figure');
    const show = el.animate(
      [{ opacity: 0, transform: picture ? 'translateY(28px) scale(.95)' : 'translateY(28px)' }, { opacity: 1, transform: 'none' }],
      { duration: 700, delay: el.matches('h2') ? 0 : Math.min([...el.parentElement.children].indexOf(el), 4) * 90, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    show.pause();
    waiting.set(el, show);
    seen.observe(el);
  }
  addEventListener('beforeprint', () => waiting.forEach(show => show.finish()));
}
