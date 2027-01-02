// Linha da carta com a raridade e o nível, a mesma em todas as telas. O espaço é justo: se não couber, corta o fim do nível.
import React from 'react';
import { S } from './dc.js';

export const CardTier = ({ c }) => (
  <span className="card-tier">
    <img decoding="sync" src={c.ball} width="10" height="10" alt="" />
    {c.rarityName}
    <span aria-hidden="true" style={S('width: 8px; height: 8px; flex-shrink: 0; margin-left: 1px; background: ' + c.tierColor + '; clip-path: ' + c.clip)}></span>
    <span className="card-tier-name">{c.tierName}</span>
  </span>
);
