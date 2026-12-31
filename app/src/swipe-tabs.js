// Deslizar para o lado troca de aba (Perfil) ou de pacote (Loja). O conteúdo acompanha o dedo; nas pontas ele resiste e volta.
const LOCK = 10; // px até decidir se o gesto é para o lado ou rolagem
const FAR = 60; // px que trocam de aba sozinhos
const FLICK = 25; // px que bastam num movimento rápido
const FAST = 0.4; // px/ms

// aba onde o gesto termina, saindo da aba i de n
export function swipeTarget(dx, ms, i, n) {
  const far = Math.abs(dx);
  if (far < FAR && !(far >= FLICK && far / Math.max(1, ms) >= FAST)) return i;
  return Math.max(0, Math.min(n - 1, dx < 0 ? i + 1 : i - 1));
}

// count: quantas abas; index(): a atual; go(i, done): troca e chama done depois de desenhar;
// el(): o que se move com o dedo; enabled(): se o gesto vale agora.
// Devolve os handlers da área, que precisa de touch-action: pan-y.
export function swipeTabs({ count, index, go, el, enabled = () => true }) {
  let s = null; // gesto em andamento
  let swiped = false; // o clique que o navegador solta no fim do gesto não vale como toque
  const slide = (from, fade) => {
    const node = el();
    if (node && node.animate) node.animate([{ translate: from + 'px', opacity: fade ? 0.3 : 1 }, { translate: '0px', opacity: 1 }], { duration: 180, easing: 'ease-out' });
  };
  const end = (e, cancelled) => {
    if (!s || e.pointerId !== s.id) return;
    const { axis, dx, t, area } = s;
    s = null;
    if (!axis) return;
    area.style.userSelect = '';
    const node = el();
    const at = node ? parseFloat(node.style.translate) || 0 : 0;
    if (node) { node.style.translate = ''; node.style.willChange = ''; }
    const i = index();
    const to = cancelled || !enabled() ? i : swipeTarget(dx, e.timeStamp - t, i, count);
    if (to === i) slide(at, false);
    else go(to, () => slide(to > i ? 70 : -70, true));
  };
  return {
    onPointerDown: (e) => {
      if (!e.isPrimary) return;
      swiped = false;
      s = enabled() && !e.button ? { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, axis: false, area: e.currentTarget } : null;
    },
    onPointerMove: (e) => {
      if (!s || e.pointerId !== s.id) return;
      if (e.pointerType === 'mouse' && !e.buttons) { end(e, true); s = null; return; }
      const dx = e.clientX - s.x, dy = e.clientY - s.y;
      if (!s.axis) {
        if (Math.abs(dx) < LOCK && Math.abs(dy) < LOCK) return;
        if (Math.abs(dx) < Math.abs(dy) * 1.5) { s = null; return; } // rolagem
        s.axis = true;
        swiped = true;
        s.area.setPointerCapture(e.pointerId);
        s.area.style.userSelect = 'none'; // com o mouse, arrastar não seleciona texto
        window.getSelection().removeAllRanges();
        const moving = el();
        if (moving) moving.style.willChange = 'translate'; // camada própria só durante o gesto: mover não repinta o conteúdo
      }
      s.dx = dx;
      const i = index(), edge = dx < 0 ? i === count - 1 : i === 0;
      const node = el();
      if (node) node.style.translate = Math.round(edge ? dx * 0.2 : dx) + 'px';
    },
    onPointerUp: (e) => end(e, false),
    onPointerCancel: (e) => end(e, true),
    onClickCapture: (e) => { if (swiped && e.detail) { swiped = false; e.stopPropagation(); e.preventDefault(); } }
  };
}
