// Grade de cartas dos seletores de troca e da Pokédex. Montar a coleção inteira de uma vez (centenas de cartas, cada uma com os seus
// efeitos) travava a tela; aqui entram só as primeiras, e o resto conforme a rolagem se aproxima do fim.
// Ao mudar o filtro, troque a `key` para recomeçar do topo.
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { S } from './dc.js';

const STEP = 12; // 4 fileiras: mais do que cabe na janela
const AHEAD = 600; // px antes do fim em que as próximas cartas entram

export function PagedGrid({ items, children }) {
  const [n, setN] = useState(STEP);
  const [settled, setSettled] = useState(false); // a janela em volta (se houver) terminou de subir
  const grid = useRef(null);
  const end = useRef(null);
  const more = n < items.length;
  useLayoutEffect(() => {
    let live = true;
    const sheet = grid.current.closest('.sheet-bg:not(.sheet-swap)>section');
    if (!sheet) { setSettled(true); return undefined; } // nada sobe: os efeitos já entram no primeiro quadro
    const done = () => { if (live) setSettled(true); };
    Promise.all(sheet.getAnimations().map((a) => a.finished)).then(done, done);
    return () => { live = false; };
  }, []);
  useEffect(() => {
    if (!more || !settled) return undefined;
    // observador novo a cada leva: se o fim ainda estiver perto, ele avisa de novo
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setN((x) => x + STEP); });
    io.observe(end.current);
    return () => io.disconnect();
  }, [n, more, settled]);
  return (
    <div ref={grid} className={settled ? undefined : 'settling'} style={S('position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px')}>
      {items.slice(0, n).map(children)}
      {more ? <span ref={end} aria-hidden="true" style={S('position: absolute; bottom: 0; left: 0; width: 1px; height: ' + AHEAD + 'px; pointer-events: none')}></span> : null}
    </div>
  );
}
