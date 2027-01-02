// Pacotes da Loja (seção 6 do GAME_DESIGN.md), na ordem da vitrine: um por copa. Cada um custa 10 vitórias da copa dele
// (as pontas, Novato e Campeão, 5) e usa a cor dela. Da Copa Esmeralda para cima, a melhor classe do pacote é a da copa.
// id = posição em stats.packs no save; não mude os ids (a ordem da lista pode mudar).
// odds = chance de cada classe por carta (1 bronze … 8 diamante), em %. Sem garantia de classe mínima.
// rarity = cartas 1–3, choice = opções da carta de escolha: [comum, rara, épica], em % por carta.
// Por pacote (pelo menos 1 em 3) = 1 − (1 − p)³. As raras começam no Aspirante e as épicas no Líder.
// Raridade em pares: Desafiante = Veterano, Líder = Elite, Mestre = Campeão.
export const PACKS = [
  { id: 0, name: 'Novato', cup: 1, price: 5, odds: { 1: 88, 2: 10, 3: 2 }, rarity: [100, 0, 0], choice: [100, 0, 0] },
  { id: 4, name: 'Aspirante', cup: 2, price: 50, odds: { 1: 84, 2: 13.5, 3: 2.5 }, rarity: [100, 0, 0], choice: [99.2, 0.8, 0] },
  { id: 1, name: 'Desafiante', cup: 3, price: 500, odds: { 1: 80, 2: 16, 3: 4 }, rarity: [100, 0, 0], choice: [98.3, 1.7, 0] },
  { id: 5, name: 'Veterano', cup: 4, price: 5000, odds: { 1: 60, 2: 26, 3: 12, 4: 2 }, rarity: [100, 0, 0], choice: [98.3, 1.7, 0] },
  { id: 2, name: 'Líder', cup: 5, price: 50000, odds: { 1: 40, 2: 35, 3: 16.5, 4: 7.5, 5: 1 }, rarity: [99.5, 0.5, 0], choice: [98.9, 1, 0.1] },
  { id: 6, name: 'Elite', cup: 6, price: 500000, odds: { 1: 33, 2: 33, 3: 19.5, 4: 9, 5: 5, 6: 0.5 }, rarity: [99.5, 0.5, 0], choice: [98.9, 1, 0.1] },
  { id: 3, name: 'Mestre', cup: 7, price: 5000000, odds: { 1: 26, 2: 31, 3: 25, 4: 10.5, 5: 6.5, 6: 0.75, 7: 0.25 }, rarity: [99, 1, 0], choice: [99.5, 0.33, 0.17] },
  { id: 7, name: 'Campeão', cup: 8, price: 25000000, odds: { 1: 15.6, 2: 28.3, 3: 30, 4: 12, 5: 8, 6: 3.5, 7: 2.5, 8: 0.1 }, rarity: [99, 1, 0], choice: [99.5, 0.33, 0.17] }
];

// pacote da copa (nível 1 a 8): vencer o torneio dá um de graça. Os que esperam ser abertos ficam em save.gifts (ids).
export const packOfCup = (tier) => PACKS.find((p) => p.cup === tier);
// melhor classe que o pacote pode dar
export const bestTier = (pack) => Math.max(...Object.keys(pack.odds).map(Number));
// Deslizar revela de uma vez as cartas ainda viradas, menos as da melhor classe do pacote: essas só com toque.
export const swipeReveals = (pack, tiers, revealed) => tiers.map((t, k) => k).filter((k) => !revealed[k] && tiers[k] < bestTier(pack));

// Percentuais para mostrar na Loja: inteiros que somam 100 (as maiores sobras arredondam para cima). O sorteio usa o valor exato.
// Chance abaixo de 1 aparece com uma casa (0,1%), para não parecer impossível; quase certeza fica em 99%; zero, um traço.
export function pctLabels(values) {
  const shown = values.map(Math.floor);
  let rest = 100 - shown.reduce((a, b) => a + b, 0);
  values.map((v, i) => [v - shown[i], i]).filter(([, i]) => values[i] >= 1).sort((a, b) => b[0] - a[0])
    .forEach(([, i]) => { if (rest > 0) { shown[i]++; rest--; } });
  return values.map((v, i) => (v === 0 ? '—' : v < 1 ? String(Math.max(0.1, Math.round(v * 10) / 10)).replace('.', ',') + '%' : (v < 100 ? Math.min(99, shown[i]) : 100) + '%'));
}
