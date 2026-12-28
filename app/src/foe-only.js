// Cartas só de adversário: não estão no DATA, então não saem em pacotes, não aparecem na Pokédex
// e não contam em conquistas. Cada uma copia tipos e stats de uma espécie do DATA (base) ou traz a linha própria (row).
// O retrato fica nas células livres do sprites.png, depois das 251 espécies (ver FORMS em packages/data/scripts/build-sprites.mjs).
import { DATA } from './species-data.js';

const FORMS = [
  { id: 10130, base: 130, name: 'Gyarados Vermelho', cell: 251 }, // só no time do Lance
  // 3ª geração, só no time do Harrison. Stats pela mesma conta das outras cartas (card-math.mjs), nível mínimo Ametista.
  { id: 257, name: 'Blaziken', cell: 252, row: ['fire/fighting', 7, [[81, 94, 66, 76, 80, 7, 0], [91, 99, 76, 86, 88, 7, 0], [99, 99, 86, 96, 95, 8, 0]]] },
  // só no time do Ash, no lugar do Pikachu comum quando a copa permite. Pikachu ajustado para nível mínimo Rubi (card-math.mjs).
  { id: 10025, replaces: 25, name: 'Pikachu do Ash', cell: 253, row: ['electric', 6, [[57, 64, 59, 99, 70, 6, 0], [67, 74, 69, 99, 78, 6, 0], [77, 84, 79, 99, 85, 7, 0]]] }
];
// { id da forma: id da espécie que ela substitui no time }
export const REPLACES = Object.fromEntries(FORMS.filter((f) => f.replaces).map((f) => [f.id, f.replaces]));

// mesma linha do DATA: [id, nome, tipos, classe, cartas, evolvesFrom]
export const FOE_ONLY = FORMS.map((f) => {
  if (f.row) return [f.id, f.name, ...f.row, 0];
  const d = DATA.find((x) => x[0] === f.base);
  return [f.id, f.name, d[2], d[3], d[4].map((c) => c.slice(0, 6).concat(0)), 0];
});
const CELLS = {};
FORMS.forEach((f) => { CELLS[f.id] = f.cell; });
// Posição do retrato na folha de sprites (as espécies normais seguem o nº da Pokédex).
export const spriteCell = (id) => CELLS[id] ?? id - 1;
