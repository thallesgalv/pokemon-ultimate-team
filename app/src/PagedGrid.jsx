// Grade de cartas dos seletores de troca e da Pokédex. Cada carta tem dezenas de elementos e efeitos animados: com a coleção inteira
// montada, cada quadro da rolagem ficava lento. Aqui só existem as fileiras na tela e umas poucas de folga (grid-window.js); a altura
// total fica reservada e o lugar das outras mostra a silhueta das cartas (.grid-skel, global.css). Os efeitos param durante a rolagem.
// Ao mudar o filtro, troque a `key` para recomeçar do topo.
import React, { memo, useLayoutEffect, useRef, useState } from 'react';
import { COLUMNS, STRIDE, GAP, FIRST, rowsOf, windowRows } from './grid-window.js';

const IDLE_MS = 160; // sem rolar por esse tempo: os efeitos voltam
const HEADER = 64; // título preso no topo da janela, quando ela rola inteira (tela baixa)

// Só desenha de novo quando a tela muda os itens: rolar monta e desmonta fileiras, sem mexer nas que ficam.
const Row = memo(function Row({ items, row, children }) {
  const from = row * COLUMNS;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: row * STRIDE, display: 'grid', gridTemplateColumns: 'repeat(' + COLUMNS + ', minmax(0, 1fr))', gap: GAP }}>
      {items.slice(from, from + COLUMNS).map((c, i) => children(c, from + i))}
    </div>
  );
});

function scrollerOf(el) {
  for (let p = el.parentElement; p; p = p.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  }
  return null;
}

export function PagedGrid({ items, children }) {
  const [win, setWin] = useState(FIRST);
  const [settled, setSettled] = useState(false); // a janela em volta (se houver) terminou de subir
  const grid = useRef(null);
  const rows = rowsOf(items.length);

  useLayoutEffect(() => {
    // lista nova (abriu ou mudou o filtro): volta para o começo dela
    const box = scrollerOf(grid.current);
    if (box) {
      const above = box.getBoundingClientRect().top - grid.current.getBoundingClientRect().top;
      if (above > 0) box.scrollTop -= above + (box.matches('section') ? HEADER : 0);
    }
    let live = true;
    const sheet = grid.current.closest('.sheet-bg:not(.sheet-swap)>section');
    if (!sheet) { setSettled(true); return undefined; } // nada sobe: os efeitos já entram no primeiro quadro
    const done = () => { if (live) setSettled(true); };
    Promise.all(sheet.getAnimations().map((a) => a.finished)).then(done, done);
    return () => { live = false; };
  }, []);

  useLayoutEffect(() => {
    if (!settled) return undefined; // subindo, a posição ainda não vale: ficam as primeiras fileiras
    const el = grid.current;
    let frame = 0, idle = 0;
    const measure = () => {
      frame = 0;
      const next = windowRows(el.getBoundingClientRect().top, window.innerHeight, rows);
      setWin((w) => (w[0] === next[0] && w[1] === next[1] ? w : next));
    };
    const later = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const onScroll = (e) => {
      if (!e.target.contains(el)) return; // outra rolagem (filtros, por exemplo)
      later();
      if (!idle) el.setAttribute('data-moving', '');
      clearTimeout(idle);
      idle = setTimeout(() => { idle = 0; el.removeAttribute('data-moving'); }, IDLE_MS);
    };
    measure();
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', later);
    return () => {
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', later);
      cancelAnimationFrame(frame); clearTimeout(idle);
      el.removeAttribute('data-moving');
    };
  }, [settled, rows]);

  const end = Math.min(win[1], rows), start = Math.min(win[0], end);
  const fullRows = Math.floor(items.length / COLUMNS); // a última fileira, se incompleta, fica sem silhueta
  const shown = [];
  for (let r = start; r < end; r++) shown.push(<Row key={r} items={items} row={r}>{children}</Row>);
  return (
    <div ref={grid} className={settled ? undefined : 'settling'} style={{ position: 'relative', height: Math.max(0, rows * STRIDE - GAP) }}>
      <span className="grid-skel" aria-hidden="true" style={{ top: 0, height: start * STRIDE }}></span>
      <span className="grid-skel" aria-hidden="true" style={{ top: end * STRIDE, height: Math.max(0, fullRows - end) * STRIDE }}></span>
      {shown}
    </div>
  );
}
