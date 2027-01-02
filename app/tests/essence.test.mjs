// Essência por vitória: a escada Ametista < Diamante < Líder de Ginásio < Campeão Mundial.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CUPS } from '../src/league.js';
import { winEssence, GYM_ESSENCE, CHAMPION_ESSENCE } from '../src/rewards.js';

test('essência por vitória em cada copa, com e sem o título de Campeão Mundial', () => {
  assert.deepEqual(CUPS.map((c, i) => winEssence(i, false)), [0, 0, 0, 0, 0, 0, 100, 150]);
  assert.deepEqual(CUPS.map((c, i) => winEssence(i, true)), [0, 0, 0, 0, 0, 0, 100, 250]);
});

test('o Líder de Ginásio rende mais que a Copa Diamante e menos que o Campeão Mundial', () => {
  assert.ok(CUPS[7].essence < GYM_ESSENCE && GYM_ESSENCE < CHAMPION_ESSENCE);
});
