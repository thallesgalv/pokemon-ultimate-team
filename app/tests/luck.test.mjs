import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LUCK, achievementsFor, luckLevel, luckyOdds, trainerLevel } from '../src/luck.js';
import { PACKS } from '../src/packs.js';

test('escada: Diamante com 95% das conquistas, níveis em faixas iguais', () => {
  for (const total of [100, 138, 154]) {
    assert.equal(trainerLevel(0, total), 1);
    assert.equal(achievementsFor(8, total), Math.ceil(total * 0.95));
    for (let l = 2; l <= 8; l++) {
      const n = achievementsFor(l, total);
      assert.deepEqual([trainerLevel(n - 1, total), trainerLevel(n, total)], [l - 1, l]);
    }
  }
});
test('sorte: ×1 no Esmeralda, só cresce com o nível e não cai se o nível cair', () => {
  assert.equal(LUCK[4], 1);
  for (let l = 2; l <= 8; l++) assert.ok(LUCK[l] > LUCK[l - 1]);
  assert.deepEqual([luckLevel({ trainerBest: 6 }, 5), luckLevel({}, 3), luckLevel(null, 1)], [6, 3, 1]);
});
test('chances com sorte somam 100% em todo pacote e nível, sem classe nova', () => {
  PACKS.forEach((p) => {
    assert.deepEqual(luckyOdds(p.odds, 4), p.odds);
    for (let l = 1; l <= 8; l++) {
      const o = luckyOdds(p.odds, l);
      assert.ok(Math.abs(Object.values(o).reduce((a, b) => a + b, 0) - 100) < 1e-6, p.name + l);
      assert.deepEqual(Object.keys(o), Object.keys(p.odds));
      assert.ok(Object.values(o).every((v) => v > 0));
    }
  });
});
