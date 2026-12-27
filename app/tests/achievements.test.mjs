// Conquistas: nomes únicos (o nome é a chave no save) e as defesas de título.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { achList, ACH_LEVELS } from '../src/achievements.js';
import { DATA } from '../src/species-data.js';

const TYPES = Object.fromEntries([...new Set(DATA.flatMap((d) => d[2].split('/')))].map((ty) => [ty, ty]));
const list = (st) => achList({ st: Object.assign({ packs: [0, 0, 0, 0], monoWins: {} }, st), own: () => 0, won: [], gold: 0, fmtGold: String, typeNames: TYPES });

test('nomes de conquista não se repetem', () => {
  const names = list({}).map((a) => a[1]);
  assert.equal(new Set(names).size, names.length);
});

test('defesa do título: 1, 3, 5 e 10 seguidas', () => {
  const names = ['O cinturão fica', 'Aqui não, desafiante', 'Dono do trono', 'Lenda invicta'];
  const done = (n) => list({ bestDefenseStreak: n }).filter((a) => names.includes(a[1]) && a[3] >= a[4]).length;
  assert.deepEqual([0, 1, 2, 3, 5, 9, 10].map(done), [0, 1, 1, 2, 3, 3, 4]);
});

test('total de conquistas e de essência igual ao do GAME_DESIGN.md', () => {
  const l = list({});
  assert.equal(l.length, 138);
  assert.equal(l.reduce((n, a) => n + ACH_LEVELS[a[6] || 0].essence, 0), 26800);
});
