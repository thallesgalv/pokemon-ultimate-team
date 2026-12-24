// Times dos adversários: sempre 6 espécies diferentes, dentro do nível máximo da copa.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DATA } from '../src/species-data.js';
import * as league from '../src/league.js';

const src = readFileSync(new URL('../src/screens/batalhar.jsx', import.meta.url), 'utf8');
const BY_ID = {};
DATA.forEach((d) => { BY_ID[d[0]] = d; });
function cut(start, end) {
  const i = src.indexOf(start);
  assert.ok(i >= 0, 'não achei "' + start + '"');
  return src.slice(i, src.indexOf(end, i) + end.length);
}
const code = [cut('const NAMES = [', '];'), cut('const avgOvr = ', ';\n'), cut('function makeTrainer(', '\n}'),
  cut('function buildCupTrainers(', '\n}'), cut('function seeded(', '\n}'), 'return buildCupTrainers;'].join('\n');
const deps = Object.assign({ BY_ID }, league);
const buildCupTrainers = new Function(...Object.keys(deps), code)(...Object.values(deps));

league.CUPS.forEach((cup, ci) => {
  test(cup.name + ': adversários com 6 Pokémon diferentes', () => {
    for (let seed = 0; seed < 25; seed++) for (const t of buildCupTrainers(cup, ci, seed)) {
      assert.equal(t.team.length, 6, t.name);
      assert.equal(new Set(t.team.map((k) => k.id)).size, 6, t.name + ' repetiu Pokémon (campanha ' + seed + ')');
      for (const k of t.team) assert.ok(BY_ID[k.id][4][k.rarity][5] <= cup.cap, t.name + ' passou do nível da copa');
    }
  });
});
