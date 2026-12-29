// Pacotes: um por copa, preço de 10 vitórias (5 nas pontas), chances somando 100% e melhor classe = a da copa (da Esmeralda para cima).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PACKS, bestTier, packOfCup, swipeReveals } from '../src/packs.js';
import { CUPS } from '../src/league.js';

const sum = (l) => Math.round(l.reduce((n, x) => n + x, 0) * 1000) / 1000;
test('chances somam 100% e os ids não se repetem', () => {
  PACKS.forEach((p) => [Object.values(p.odds), p.rarity, p.choice].forEach((l) => assert.equal(sum(l), 100, p.name)));
  assert.deepEqual(PACKS.map((p) => p.id).sort(), [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.equal(PACKS.find((p) => p.id === 3).name, 'Mestre'); // conquista Cliente Mestre
});
test('um pacote por copa: 10 vitórias (Novato e Campeão, 5) e teto de classe', () => {
  PACKS.forEach((p, i) => {
    assert.equal(p.cup, CUPS[i].tier);
    assert.equal(p.price, CUPS[i].win * (i === 0 || i === 7 ? 5 : 10), p.name);
    const best = Math.max(...Object.keys(p.odds));
    if (p.cup >= 4) assert.equal(best, p.cup, p.name);
    else assert.ok(best < 4, p.name + ' não dá Esmeralda');
  });
});

test('deslizar revela as 3, menos as da melhor classe do pacote', () => {
  PACKS.forEach((p) => {
    const best = bestTier(p);
    assert.deepEqual(swipeReveals(p, [1, 1, best - 1], [false, false, false]), [0, 1, 2]);
    assert.deepEqual(swipeReveals(p, [1, 2, best], [true, false, false]), best > 2 ? [1] : []);
    assert.deepEqual(swipeReveals(p, [best, best, best], [false, false, false]), []);
  });
});

test('cada copa dá o pacote dela como prêmio', () => {
  assert.deepEqual(CUPS.map((c) => packOfCup(c.tier).name), ['Novato', 'Aspirante', 'Desafiante', 'Veterano', 'Líder', 'Elite', 'Mestre', 'Campeão']);
});
