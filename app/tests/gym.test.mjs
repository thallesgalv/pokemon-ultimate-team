// Líder de Ginásio: OVR sorteado sempre possível e desafiante com 2 Pokémon de vantagem.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DATA } from '../src/species-data.js';
import { sharedTypes, gymRange, drawGymCap, buildChallenger, foeOvrFor, isCounter, GYM_MIN_OVR, GYM_MAX_OVR } from '../src/gym.js';

const src = readFileSync(new URL('../src/screens/batalhar.jsx', import.meta.url), 'utf8');
const a = src.indexOf('const CHART = {'), b = src.indexOf('const COLS', a);
const eff = new Function(src.slice(a, b) + '\nreturn eff;')();
const typesOf = (id) => DATA.find((d) => d[0] === id)[2].split('/');

test('tipos em comum', () => {
  assert.deepEqual(sharedTypes([{ id: 1 }, { id: 2 }, { id: 43 }]), ['grass', 'poison']);
  assert.deepEqual(sharedTypes([{ id: 1 }, { id: 114 }]), ['grass']);
  assert.deepEqual(sharedTypes([{ id: 1 }, { id: 4 }]), []);
  assert.deepEqual(sharedTypes([]), []);
});

test('desafiante: 6 espécies diferentes, 2+ com vantagem, OVR perto do sorteado', () => {
  const combos = [...new Set(DATA.map((d) => d[2]))].concat([...new Set(DATA.flatMap((d) => d[2].split('/')))]);
  for (const combo of combos) {
    const types = combo.split('/');
    if (DATA.filter((d) => types.every((t) => d[2].split('/').includes(t))).length < 6) continue;
    for (let cap = GYM_MIN_OVR; cap <= GYM_MAX_OVR; cap += 5) for (let n = 0; n < 5; n++) {
      const f = buildChallenger(cap, types, eff);
      assert.equal(new Set(f.team.map((k) => k.id)).size, 6);
      assert.ok(f.team.filter((k) => isCounter(k.id, types, eff)).length >= 2, combo);
      // perto do topo faltam cartas de vantagem tão fortes (ex.: Lutador contra Normal): pode ficar um pouco abaixo
      assert.ok(f.ovr <= cap + 2 && f.ovr >= cap - (cap >= 90 ? 5 : 2), combo + ': alvo ' + cap + ', saiu ' + f.ovr);
    }
  }
});

test('OVR sorteado cabe na coleção do jogador', () => {
  const water = DATA.filter((d) => typesOf(d[0]).includes('water')).map((d) => ({ id: d[0], ovr: d[4][2][4] }));
  const r = gymRange(water);
  const low = water.map((k) => k.ovr).sort((x, y) => x - y).slice(0, 6).reduce((n, x) => n + x, 0) / 6;
  assert.ok(r.any && r.lo >= Math.round(low) && r.hi <= GYM_MAX_OVR);
  assert.equal(drawGymCap(r, () => 0), r.lo);
  assert.equal(drawGymCap(r, () => 0.9999), r.hi);
  assert.equal(gymRange(water.slice(0, 5)).any, false);
});

test('OVR do desafiante: escada abaixo do limite', () => {
  assert.deepEqual([40, 69, 70, 79, 80, 82, 83, 95].map((c) => c - foeOvrFor(c)), [3, 3, 5, 5, 7, 7, 9, 9]);
});
