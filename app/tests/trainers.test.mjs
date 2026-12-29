// Times dos adversários: sempre 6 espécies diferentes, dentro do nível máximo da copa.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DATA } from '../src/species-data.js';
import { FOE_ONLY } from '../src/foe-only.js';
import * as league from '../src/league.js';

const src = readFileSync(new URL('../src/screens/batalhar.jsx', import.meta.url), 'utf8');
const BY_ID = {};
DATA.concat(FOE_ONLY).forEach((d) => { BY_ID[d[0]] = d; });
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

test('Blaziken: só no time do Harrison, nível mínimo Ametista, e fora da coleção', () => {
  assert.deepEqual(league.TRAINER_CLASSES.filter((c) => c.pokemon.includes(257)).map((c) => c.id), ['harrison']);
  assert.ok(!DATA.some((d) => d[0] === 257));
  assert.equal(BY_ID[257][4][0][5], 7);
});

test('todo treinador tem só Pokémon que existem, sem repetir, e aparece em alguma copa', () => {
  league.TRAINER_CLASSES.forEach((c) => {
    c.pokemon.forEach((id) => assert.ok(BY_ID[id], c.name + ': ' + id));
    assert.equal(new Set(c.pokemon).size, c.pokemon.length, c.name);
    assert.ok(league.cupsOf(c).length, c.name + ' não aparece em copa nenhuma');
  });
});

test('Gyarados Vermelho: só no time do Lance e fora da coleção', () => {
  const users = league.TRAINER_CLASSES.filter((c) => c.pokemon.includes(10130)).map((c) => c.id);
  assert.deepEqual(users, ['lance']);
  assert.ok(!DATA.some((d) => d[0] === 10130)); // pacotes, Pokédex e conquistas só usam o DATA
});

test('Pikachu do Ash: só no time do Ash, nível mínimo Rubi, fora da coleção e nunca junto do Pikachu comum', () => {
  assert.deepEqual(league.TRAINER_CLASSES.filter((c) => c.pokemon.includes(10025)).map((c) => c.id), ['ash']);
  assert.ok(!DATA.some((d) => d[0] === 10025 || d[1] === 'Pikachu do Ash'));
  assert.equal(BY_ID[10025][4][0][5], 6);
  const ash = league.TRAINER_CLASSES.find((c) => c.id === 'ash');
  const has = (cap, id) => league.classPool(ash, cap).some((k) => k.id === id);
  assert.deepEqual([has(5, 25), has(5, 10025), has(6, 25), has(6, 10025)], [true, false, false, true]);
});

test('rival: quem mais venceu o jogador; no empate, o mais recente', () => {
  assert.equal(league.rivalOf(undefined), null);
  assert.equal(league.rivalOf({ nao_existe: 9 }), null);
  assert.deepEqual(league.rivalOf({ misty: 3, brock: 1 }), { id: 'misty', name: 'Misty', losses: 3 });
  assert.equal(league.rivalOf({ misty: 2, brock: 2 }).id, 'brock');
});
