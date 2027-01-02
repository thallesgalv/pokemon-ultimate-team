// Efeitos das cartas (layout em vidro). Usado pelo cardVals de todas as telas.
// CSS em global.css (seção "Cartas: vidro, contorno e efeitos da épica").
//
// - Todas: fundo na cor do nível + lâmina de vidro (reflexo no topo, sombra interna embaixo).
// - Rara: + contorno animado na paleta do nível (classe frame-tier no span de moldura).
// - Épica: + brilho passando, glow e foil no fundo e aura pulsando em volta.
import React, { useSyncExternalStore } from 'react';
import { effectsOff, onEffects } from './effects.js';

// Opacidade do fundo por raridade (comum, rara, épica).
const BASE_TINT = [0.2, 0.6, 1];
// Compensação de luminosidade por nível (1 = Bronze … 8 = Diamante): cores claras
// recebem menos opacidade para não gritarem mais que as escuras.
const TIER_K = [1, 0.98, 0.75, 0.66, 0.95, 0.99, 1, 1, 0.61];

export function tintFor(r, tier) {
  return Math.min(1, BASE_TINT[r] * (TIER_K[tier] || 1));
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
    </>
  );
}
