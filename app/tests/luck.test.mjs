import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LEVEL_POINTS, LUCK, levelPct, luckyOdds, trainerLevel } from '../src/luck.js';
import { PACKS } from '../src/packs.js';

test('escada: o nível muda exatamente na meta de pontos, e cada degrau é maior que o anterior', () => {
  assert.equal(trainerLevel(0), 1);
  assert.equal(trainerLevel(9999), 8);
  for (let l = 2; l <= 8; l++) {
    assert.deepEqual([trainerLevel(LEVEL_POINTS[l] - 1), trainerLevel(LEVEL_POINTS[l])], [l - 1, l]);
    if (l > 2) assert.ok(LEVEL_POINTS[l] - LEVEL_POINTS[l - 1] > LEVEL_POINTS[l - 1] - LEVEL_POINTS[l - 2]);
  }
});
test('barra: só cresce, chega no símbolo do nível na meta e enche no Diamante', () => {
  for (let p = 1; p <= 450; p++) assert.ok(levelPct(p) > levelPct(p - 1));
  for (let l = 1; l <= 7; l++) assert.equal(levelPct(LEVEL_POINTS[l]), ((l - 0.5) / 8) * 100);
  assert.equal(levelPct(450), 100);
});
test('sorte: ×1 no Esmeralda, só cresce com o nível', () => {
  assert.equal(LUCK[4], 1);
  for (let l = 2; l <= 8; l++) assert.ok(LUCK[l] > LUCK[l - 1]);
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
