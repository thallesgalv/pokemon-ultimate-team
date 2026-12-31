// Nível de treinador e sorte nos pacotes (seção 9.4 do GAME_DESIGN.md).
// Nível (1 bronze … 8 diamante) pelos pontos de conquista (Fácil 1 … Expert 4, ACH_LEVELS). As metas são fixas, e não uma
// porcentagem do total: conquista nova no jogo só ajuda a subir, nunca derruba o nível de quem já joga.
export const LEVEL_POINTS = [null, 0, 15, 45, 90, 150, 230, 330, 450];
// sorte por nível: multiplica a chance da melhor classe do pacote. Esmeralda (×1) = as chances de packs.js
export const LUCK = [null, 0.7, 0.8, 0.9, 1, 1.25, 1.5, 2, 3];

export function trainerLevel(points) {
  let level = 1;
  while (level < 8 && points >= LEVEL_POINTS[level + 1]) level++;
  return level;
}
// Quanto da barra dos 8 níveis está cheio (0–100): ela chega no símbolo de um nível quando ele é alcançado.
export function levelPct(points) {
  const level = trainerLevel(points);
  if (level === 8) return 100;
  const from = LEVEL_POINTS[level];
  return ((level - 0.5 + (points - from) / (LEVEL_POINTS[level + 1] - from)) / 8) * 100;
}
export const luckLabel = (level) => '×' + String(LUCK[level]).replace('.', ',');

// Chances de classe com a sorte aplicada: a melhor classe multiplica e a diferença sai do Bronze (ou volta para ele).
export function luckyOdds(odds, level) {
  const best = Math.max(...Object.keys(odds));
  const top = odds[best] * LUCK[level];
  const round = (n) => Math.round(n * 10000) / 10000;
  return Object.assign({}, odds, { 1: round(odds[1] + odds[best] - top), [best]: round(top) });
}

// Texto na cor do nível com um brilho passando: o nome do nível em Conquistas e a sorte na Loja (classe tier-text).
export const TIER_TEXT_CSS = '\n.tier-text{background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:tier-text 2.2s linear infinite}@keyframes tier-text{from{background-position:120% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion: reduce){.tier-text{animation:none;background-position:50% 0}}';
export const tierGrad = (color) => 'linear-gradient(100deg, ' + color + ' 0%, ' + color + ' 35%, #FFFFFF 50%, ' + color + ' 65%, ' + color + ' 100%)';
export const tierGlow = (color) => color + '66';
