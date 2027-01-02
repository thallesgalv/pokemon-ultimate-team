// Percentuais da Loja em números inteiros (pctLabels, src/packs.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { PACKS, pctLabels } from '../src/packs.js';
import { luckyOdds, LUCK } from '../src/luck.js';

test('inteiros; abaixo de 1, uma casa; quase certeza não vira 100%', () => {
  assert.deepEqual(pctLabels([88.6, 10, 1.4]), ['89%', '10%', '1%']);
  assert.deepEqual(pctLabels([87.5, 10, 2.5]), ['88%', '10%', '2%']);
  assert.deepEqual(pctLabels([99.5, 0.33, 0.17]), ['99%', '0,3%', '0,2%']);
  assert.deepEqual(pctLabels([99.93, 0.07]), ['99%', '0,1%']); // nunca 0%
  assert.deepEqual(pctLabels([100, 0, 0]), ['100%', '—', '—']);
});
test('em todo pacote e nível de sorte, as classes de 1% ou mais somam 100 e nenhuma foge 1 ponto do valor real', () => {
  PACKS.forEach((p) => LUCK.forEach((x, level) => {
    if (!level) return;
    const odds = Object.values(luckyOdds(p.odds, level)), labels = pctLabels(odds);
    const shown = labels.map((l) => (l.includes(',') ? 0 : parseInt(l, 10)));
    assert.equal(shown.reduce((a, b) => a + b, 0), 100, p.name + ' ' + labels);
    odds.forEach((o, i) => assert.ok(Math.abs(o - shown[i]) < 1 && (o < 1) === labels[i].includes(','), p.name + ': ' + o + ' → ' + labels[i]));
  }));
});
