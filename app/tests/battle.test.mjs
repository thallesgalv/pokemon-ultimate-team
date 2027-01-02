// Motor da batalha e vantagem de tipo (src/battle.js). O uso dos tipos em cada ataque está em types.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { simulate, seeded, matchupOf, BAD_MATCHUP } from '../src/battle.js';

const team = (...ids) => ids.map((id) => ({ id, rarity: 0 }));
const A = team(25, 6, 1, 94, 131, 143), B = team(9, 3, 65, 68, 76, 149);

test('a mesma semente dá a mesma batalha; sementes diferentes variam', () => {
  const run = (seed) => JSON.stringify(simulate(A, B, seeded(seed)));
  assert.equal(run(7), run(7));
  assert.ok(new Set([1, 2, 3, 4, 5].map(run)).size > 1);
});
test('quem vence derrubou os 6, e o perdedor fica sem ninguém', () => {
  for (let seed = 1; seed <= 50; seed++) {
    const out = simulate(A, B, seeded(seed));
    const kos = [0, 1].map((side) => out.events.filter((e) => e.ko && e.side === side).length);
    assert.equal(kos[out.won ? 0 : 1], 6);
    assert.equal(out.won ? out.foeLeft : out.left, 0);
    assert.equal(out.won ? out.left : out.foeLeft, 6 - kos[out.won ? 1 : 0]);
  }
});
test('vantagem de tipo: positiva, negativa, neutra e sem adversário', () => {
  assert.ok(matchupOf({ id: 9 }, { team: team(4) }) > 0); // Blastoise × Charmander
  assert.ok(matchupOf({ id: 4 }, { team: team(9) }) <= BAD_MATCHUP);
  assert.equal(matchupOf({ id: 25 }, { team: team(25) }), 0);
  assert.equal(matchupOf({ id: 25 }, { team: [] }), 0);
});
