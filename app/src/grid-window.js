// Contas da grade de cartas (PagedGrid.jsx): quais fileiras precisam existir para a posição atual da rolagem.
export const COLUMNS = 3;
export const GAP = 8;
export const STRIDE = 200 + GAP; // altura da carta (fixa nas três telas) + espaço
const SPARE = 2; // fileiras de folga acima e abaixo da tela
export const FIRST = [0, 4]; // antes de medir: mais do que cabe na janela de troca

export const rowsOf = (n) => Math.ceil(n / COLUMNS);
// top = posição do começo da grade em relação ao topo da tela (negativa depois de rolar). Volta [primeira, última + 1].
export function windowRows(top, height, rows) {
  const start = Math.floor(-top / STRIDE) - SPARE;
  const end = Math.ceil((height - top) / STRIDE) + SPARE;
  const clamp = (n) => Math.max(0, Math.min(rows, n));
  return [clamp(start), clamp(end)];
}
