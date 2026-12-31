// Efeitos das cartas (layout em vidro). Usado pelo cardVals de todas as telas.
// CSS em global.css (seção "Cartas: vidro, contorno e efeitos da lendária").
//
// - Todas: fundo na cor do nível + lâmina de vidro (reflexo no topo, sombra interna embaixo).
// - Rara: + contorno animado na paleta do nível (classe frame-tier no span de moldura).
// - Lendária: + brilho passando, glow e foil no fundo, aura pulsando e raios na borda.
import React, { useRef, useSyncExternalStore } from 'react';
import { effectsOff, onEffects } from './effects.js';

// Opacidade do fundo por raridade (comum, rara, lendária).
const BASE_TINT = [0.2, 0.6, 1];
// Compensação de luminosidade por nível (1 = Bronze … 8 = Diamante): cores claras
// recebem menos opacidade para não gritarem mais que as escuras.
const TIER_K = [1, 0.98, 0.75, 0.66, 0.95, 0.99, 1, 1, 0.61];

export function tintFor(r, tier) {
  return Math.min(1, BASE_TINT[r] * (TIER_K[tier] || 1));
}

// raio em zigue-zague saindo de um ponto da borda (caixa 150×232, carta em 16..134 × 16..216)
const rnd = (a, b) => a + Math.random() * (b - a);
const f = (n) => n.toFixed(1);
function bolt() {
  const e = Math.floor(Math.random() * 4), t = rnd(0.08, 0.92);
  let x, y, nx, ny;
  if (e === 0) { x = 16 + t * 118; y = 16; nx = 0; ny = -1; }
  else if (e === 1) { x = 134; y = 16 + t * 200; nx = 1; ny = 0; }
  else if (e === 2) { x = 16 + t * 118; y = 216; nx = 0; ny = 1; }
  else { x = 16; y = 16 + t * 200; nx = -1; ny = 0; }
  const tx = -ny, ty = nx, dir = Math.random() < 0.5 ? -1 : 1;
  const pts = [[x, y]];
  let out = 0, along = 0;
  for (let k = 0; k < 5; k++) {
    out += rnd(1.5, 3.2); along += dir * rnd(2, 6);
    const j = (k % 2 ? 1 : -1) * rnd(1.5, 4);
    pts.push([x + nx * out + tx * (along + j), y + ny * out + ty * (along + j)]);
  }
  const b = pts[2], bd = -dir; // galho
  return 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join(' L') +
    ' M' + f(b[0]) + ' ' + f(b[1]) +
    ' L' + f(b[0] + nx * 4 + tx * bd * 4) + ' ' + f(b[1] + ny * 4 + ty * bd * 4) +
    ' L' + f(b[0] + nx * 7 + tx * bd * 5) + ' ' + f(b[1] + ny * 7 + ty * bd * 5);
}

// Cada raio muda de lugar e formato a cada piscada.
const reBolt = (e) => { if (e.target.tagName === 'path') e.target.setAttribute('d', bolt()); };

function Zap({ tier }) {
  const bolts = useRef(null);
  if (!bolts.current) {
    bolts.current = [0, 1, 2, 3, 4].map((i) => ({
      d: bolt(),
      style: { animationDelay: (i * 0.52 + rnd(0, 0.4)).toFixed(2) + 's', animationDuration: rnd(2.2, 3).toFixed(2) + 's' }
    }));
  }
  return (
    <svg className={'cardfx-zap ft' + tier} viewBox="0 0 150 232" preserveAspectRatio="none" aria-hidden="true" onAnimationIteration={reBolt}>
      {bolts.current.map((b, i) => <path key={i} d={b.d} style={b.style} />)}
    </svg>
  );
}

// Camadas entre o fundo da carta e o conteúdo. r = raridade (0–2), tier = nível (1–8).
export function CardFx({ r, tier, owned }) {
  const off = useSyncExternalStore(onEffects, effectsOff, effectsOff);
  if (r == null) return null;
  const leg = (id) => r === 2 && owned !== false && !off.includes(id); // desligado em Configurações: nem monta
  return (
    <>
      {leg('aura') ? <span className={'cardfx-aura ft' + tier} aria-hidden="true"></span> : null}
      {leg('glow') ? <span className={'cardfx-glow ft' + tier} aria-hidden="true"></span> : null}
      {leg('foil') ? <span className={'cardfx-foil ft' + tier} aria-hidden="true"></span> : null}
      <span className="cardfx-glass" aria-hidden="true"></span>
      {leg('zap') ? <Zap tier={tier} /> : null}
    </>
  );
}
