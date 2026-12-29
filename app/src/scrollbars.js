// Barra de rolagem das janelas: só aparece enquanto se rola e some logo depois (a aparência fica em global.css).
const HIDE_MS = 700;
const timers = new WeakMap();
document.addEventListener('scroll', (e) => {
  const el = e.target;
  if (!el.matches || !el.matches('.sheet-bg>section')) return;
  el.setAttribute('data-scrolling', '');
  clearTimeout(timers.get(el));
  timers.set(el, setTimeout(() => el.removeAttribute('data-scrolling'), HIDE_MS));
}, { capture: true, passive: true });
