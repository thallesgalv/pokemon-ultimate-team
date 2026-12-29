// Grade de cartas dos seletores de troca e da Pokédex. Montar a coleção inteira de uma vez (centenas de cartas, cada uma com os seus
// efeitos) travava a tela; aqui entram só as primeiras, e o resto conforme a rolagem se aproxima do fim.
// Ao mudar o filtro, troque a `key` para recomeçar do topo.
import React, { useEffect, useRef, useState } from 'react';
import { S } from './dc.js';

const STEP = 12; // 4 fileiras: mais do que cabe na janela
const SETTLE_MS = 350; // espera a janela terminar de subir (sheet-up, em global.css)
const AHEAD = 600; // px antes do fim em que as próximas cartas entram

export function PagedGrid({ items, settle = SETTLE_MS, children }) {
  const [n, setN] = useState(STEP);
  const end = useRef(null);
  const more = n < items.length;
  useEffect(() => {
    if (!more) return undefined;
    // observador novo a cada leva: se o fim ainda estiver perto, ele avisa de novo
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setN((x) => x + STEP); });
    const t = setTimeout(() => io.observe(end.current), n === STEP ? settle : 0);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [n, more, settle]);
  return (
    <div style={S('position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px')}>
      {items.slice(0, n).map(children)}
      {more ? <span ref={end} aria-hidden="true" style={S('position: absolute; bottom: 0; left: 0; width: 1px; height: ' + AHEAD + 'px; pointer-events: none')}></span> : null}
    </div>
  );
}
