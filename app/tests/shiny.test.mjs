// Shiny: contador por tipo, resgate com 100 e toggle.
import { test } from 'node:test';
import assert from 'node:assert/strict';
const mem = { 'put-prototipo-v1': JSON.stringify({ gold: 7 }) };
globalThis.window = { localStorage: { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } } };
const s = await import('../src/shiny.js');
const { achList } = await import('../src/achievements.js');
const { DATA } = await import('../src/species-data.js');
const squirtle = DATA.find((d) => d[0] === 7);

test('contador sobe por vitória, para em 100, e o resgate zera só aquele tipo', () => {
  assert.equal(s.claimShiny('water', 7), false);
  for (let i = 0; i < 120; i++) s.addGymWin(['water', 'ice']);
  assert.equal(s.gymXp('water'), 100);
  assert.equal(s.claimShiny('water', 4), false); // Charmander não é de Água
  assert.equal(s.claimShiny('water', 7), true);
  assert.deepEqual([s.gymXp('water'), s.gymXp('ice'), s.gymXp('fire')], [0, 100, 0]);
  assert.equal(JSON.parse(mem['put-prototipo-v1']).gold, 7);
});
test('toggle muda nome e retrato, e quem já é shiny sai da lista', () => {
  assert.equal(s.shinyName(squirtle), 'Shiny Squirtle');
  s.setShiny(7, false);
  assert.equal(s.shinyName(squirtle), 'Squirtle');
  assert.equal(s.shinyCls(7), '');
  assert.ok(s.hasShiny(7));
  s.setShiny(4, true);
  assert.ok(!s.hasShiny(4)); // sem resgate não liga
  const ids = s.shinyChoices('water', () => true).map((d) => d[0]);
  assert.ok(!ids.includes(7) && ids.includes(8));
  assert.deepEqual(s.shinyChoices('water', () => false), []);
});

test('conquista do shiny conta os resgatados, mesmo desligados', () => {
  const a = achList({ st: { packs: [0] }, own: () => 0, won: [], gold: 0, fmtGold: String, typeNames: {} }).find((x) => x[1] === 'Que brilho é esse?');
  assert.deepEqual([a[3], a[4]], [1, 1]);
});
