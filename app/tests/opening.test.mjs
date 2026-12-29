// Abertura de pacotes: repetidas entre os dois pacotes e opção já marcada quando só há repetidas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { markPacks, preselect, gotCards } from '../src/opening.js';

const c = (id, rarity = 0) => ({ id, rarity });
const pack = (drawn, options, extra) => Object.assign({ drawn, options, revealed: [false, false, false], picked: null }, extra);
const none = () => -1;
const ess = (x) => x.id;

test('a mesma carta em dois pacotes: a segunda é repetida, e nas opções também', () => {
  const [a, b] = markPacks([pack([c(1), c(2), c(3)], [c(9), c(4), c(5)]), pack([c(1), c(9), c(7, 1)], [c(3), c(7), c(7, 2)])], none);
  assert.deepEqual(a.drawn.map((x) => x.dup), [false, false, false]);
  assert.deepEqual(b.drawn.map((x) => x.dup), [true, false, false]);
  assert.deepEqual(a.options.map((x) => x.dup), [true, false, false]); // o 9 saiu no pacote 2
  assert.deepEqual(b.options.map((x) => [x.dup, x.from]), [[true, null], [true, null], [false, 1]]);
});
test('raridade acima da que você tem sobe a carta; igual ou abaixo é repetida', () => {
  const [a] = markPacks([pack([c(1, 0), c(1, 1), c(1, 2)], [c(1, 2), c(2), c(3)])], (id) => (id === 1 ? 1 : -1));
  assert.deepEqual(a.drawn.map((x) => [x.dup, x.from]), [[true, null], [true, null], [false, 1]]);
  assert.equal(a.options[0].dup, true);
});
test('a escolha de um pacote torna repetida a mesma opção no seguinte', () => {
  const packs = [pack([c(1), c(2), c(3)], [c(8), c(4), c(5)], { picked: 0 }), pack([c(1), c(2), c(3)], [c(8), c(1), c(2)])];
  const m = markPacks(packs, none);
  assert.deepEqual(m[1].options.map((x) => x.dup), [true, true, true]);
  assert.equal(gotCards(m).length, 7);
});
test('pacote duplo: só com repetidas, vem marcada a de maior essência; com opção nova ou num pacote só, nada', () => {
  const all = (id) => (id === 50 ? -1 : 2);
  const p = (o) => pack([c(1), c(2), c(3)], o);
  assert.deepEqual(preselect(markPacks([p([c(1), c(2), c(3)]), p([c(1), c(50), c(3)])], all), ess).map((x) => x.picked), [2, null]);
  assert.equal(preselect(markPacks([p([c(1), c(2), c(3)])], all), ess)[0].picked, null);
});
