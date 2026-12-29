// Essência por vitória: a escada Ametista < Diamante < Líder de Ginásio < Campeão Mundial.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CUPS } from '../src/league.js';

const src = readFileSync(new URL('../src/screens/batalhar.jsx', import.meta.url), 'utf8');
const num = (name) => Number(src.match(new RegExp('const ' + name + ' = (\\d+)'))[1]);
const load = (champion) => new Function('CUPS', 'isWorldChampion', 'CHAMPION_MIN_CUP', 'CHAMPION_ESSENCE',
  src.match(/function winEssence\(.*\}/)[0] + '\nreturn winEssence;')(CUPS, () => champion, num('CHAMPION_MIN_CUP'), num('CHAMPION_ESSENCE'));

test('essência por vitória em cada copa, com e sem o título de Campeão Mundial', () => {
  assert.deepEqual(CUPS.map((c, i) => load(false)(i)), [0, 0, 0, 0, 0, 0, 100, 150]);
  assert.deepEqual(CUPS.map((c, i) => load(true)(i)), [0, 0, 0, 0, 0, 0, 100, 250]);
});

test('o Líder de Ginásio rende mais que a Copa Diamante e menos que o Campeão Mundial', () => {
  assert.ok(CUPS[7].essence < num('GYM_ESSENCE') && num('GYM_ESSENCE') < num('CHAMPION_ESSENCE'));
});
