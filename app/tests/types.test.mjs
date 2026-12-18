// Testes da tabela de tipos e dos tipos de cada Pokémon, contra a referência da PokeAPI (geração 2).
// Rode com `npm test`. A referência fica em tests/fixtures/pokeapi-gen2.json (atualize com `npm run test:fetch`).
//
// Regras do jogo que os testes conferem:
// - tabela de tipos da 2ª geração, 17 tipos (sem Fada);
// - imunidade (×0 na tabela) não causa dano, também contra Pokémon de dois tipos;
// - defensor com 2 tipos: os multiplicadores se multiplicam;
// - atacante com 2 tipos: usa o tipo de maior multiplicador contra o defensor; empate fica com o 1º tipo;
// - impasse (nenhum dos dois causa dano no outro): sai quem tem menos % de HP, sem ninguém ficar preso.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DATA } from '../src/species-data.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const REF = JSON.parse(readFileSync(join(HERE, 'fixtures', 'pokeapi-gen2.json'), 'utf8'));
const TYPES = Object.keys(REF.chart);
const SCREENS = ['batalhar', 'time', 'conquistas'].map((n) => join(HERE, '..', 'src', 'screens', n + '.jsx'));
const BY_ID = {};
DATA.forEach((d) => { BY_ID[d[0]] = d; });

// Recorta um trecho de código de uma tela (a tabela e as funções ficam no próprio .jsx).
function slice(src, start, end) {
  const i = src.indexOf(start);
  assert.ok(i >= 0, 'não achei "' + start + '"');
  const j = src.indexOf(end, i);
  assert.ok(j >= 0, 'não achei o fim de "' + start + '"');
  return src.slice(i, j + end.length);
}
function loadScreen(file) {
  const src = readFileSync(file, 'utf8');
  const chartSrc = slice(src, 'const CHART = {', '\n};');
  const effSrc = slice(src, 'function eff(', '\n}');
  const code = chartSrc + '\n' + effSrc + '\nreturn { CHART, eff };';
  return Object.assign(new Function(code)(), { src });
}
const screens = SCREENS.map((f) => Object.assign(loadScreen(f), { file: f.split('/').pop() }));
const { CHART, eff } = screens[0];

// multiplicador esperado, pelas regras do jogo, a partir da referência
const refOne = (atk, def) => { const v = REF.chart[atk][def]; return v === undefined ? 1 : v; };
const refEff = (atk, defTypes) => defTypes.reduce((m, d) => m * refOne(atk, d), 1);
const fmt = (x) => String(x).replace('.', ',');

test('as telas usam a mesma tabela de tipos', () => {
  for (const s of screens.slice(1)) assert.deepEqual(s.CHART, CHART, s.file + ' tem uma tabela diferente da de batalhar.jsx');
});

test('a tabela tem exatamente os 17 tipos da geração 2', () => {
  assert.deepEqual(Object.keys(CHART).sort(), TYPES.slice().sort());
  for (const atk of TYPES) for (const def of Object.keys(CHART[atk])) assert.ok(TYPES.includes(def), atk + ' → tipo desconhecido ' + def);
});

test('cada par atacante × defensor (17 × 17) bate com a PokeAPI', () => {
  const wrong = [];
  for (const atk of TYPES) for (const def of TYPES) {
    const got = CHART[atk][def] === undefined ? 1 : CHART[atk][def];
    const want = REF.chart[atk][def] === undefined ? 1 : REF.chart[atk][def];
    if (got !== want) wrong.push(atk + ' → ' + def + ': jogo ×' + fmt(got) + ', PokeAPI ×' + fmt(want));
  }
  assert.deepEqual(wrong, []);
});

test('imunidade não causa dano', () => {
  assert.equal(eff('normal', ['ghost']), 0);
  assert.equal(eff('ground', ['flying']), 0);
  assert.equal(eff('electric', ['ground']), 0);
  assert.equal(eff('psychic', ['dark']), 0);
  assert.equal(eff('ghost', ['normal']), 0);
  assert.equal(eff('fighting', ['ghost']), 0);
  assert.equal(eff('poison', ['steel']), 0);
});

test('os 251 Pokémon têm os tipos da geração 2, na mesma ordem', () => {
  const wrong = [];
  for (let id = 1; id <= 251; id++) {
    const d = BY_ID[id];
    if (!d) { wrong.push('#' + id + ' falta no jogo'); continue; }
    const got = d[2].split('/');
    const [name, want] = REF.species[id];
    if (got.join('/') !== want.join('/')) wrong.push('#' + id + ' ' + d[1] + ' (' + name + '): jogo ' + got.join('/') + ', PokeAPI ' + want.join('/'));
  }
  assert.deepEqual(wrong, []);
});

test('dano de cada tipo em cada Pokémon (17 × 251), com dois tipos multiplicando', () => {
  const wrong = [];
  for (let id = 1; id <= 251; id++) {
    const defTypes = REF.species[id][1];
    for (const atk of TYPES) {
      const got = eff(atk, BY_ID[id][2].split('/'));
      const want = refEff(atk, defTypes);
      if (got !== want) wrong.push(atk + ' → #' + id + ' ' + BY_ID[id][1] + ': jogo ×' + fmt(got) + ', esperado ×' + fmt(want));
    }
  }
  assert.deepEqual(wrong, []);
});

test('exemplos conhecidos de tipo duplo', () => {
  assert.equal(eff('water', ['rock', 'ground']), 4); // Golem
  assert.equal(eff('ice', ['dragon', 'flying']), 4); // Dragonite
  assert.equal(eff('fire', ['bug', 'steel']), 4); // Scizor/Forretress
  assert.equal(eff('ground', ['electric', 'steel']), 4); // Magnemite
  assert.equal(eff('electric', ['water', 'ground']), 0); // Quagsire: a imunidade da Terra vence a fraqueza da Água
  assert.equal(eff('ground', ['electric', 'flying']), 0); // Zapdos: a imunidade do Voador vence a fraqueza do Elétrico
  assert.equal(eff('grass', ['water', 'ground']), 4); // Quagsire
  assert.equal(eff('fire', ['water', 'rock']), 0.25); // Omastar: ×0,5 × ×0,5 (a única forma de ×0,25)
});

function loadSimulate() {
  const src = screens[0].src;
  const code = slice(src, 'const CHART = {', '\n};') + '\n' + slice(src, 'function eff(', '\n}') + '\n' +
    slice(src, 'function fighter(k) {', '\n}') + '\n' + slice(src, 'function bestMult(', '}') + '\n' +
    slice(src, 'function simulate(mine, theirs, rand) {', '\n}') + '\nreturn simulate;';
  return new Function('BY_ID', code)(BY_ID);
}
// gerador aleatório com semente, para os testes serem repetíveis
function rng(seed) { let x = seed >>> 0 || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }

// Motor da batalha: o atacante escolhe o tipo de maior multiplicador (empate: o 1º tipo).
test('na batalha, o atacante usa o melhor dos seus tipos contra cada defensor (251 × 251)', () => {
  const src = screens[0].src;
  const code = slice(src, 'const CHART = {', '\n};') + '\n' + slice(src, 'function eff(', '\n}') + '\n' +
    slice(src, 'function fighter(k) {', '\n}') + '\n' + slice(src, 'function bestMult(', '}') + '\n' + slice(src, 'function simulate(mine, theirs, rand) {', '\n}') +
    '\nreturn simulate;';
  const simulate = new Function('BY_ID', code)(BY_ID);
  const rand = () => 0.5; // nunca erra (erro < 0,05) e o mais rápido ataca primeiro
  const expected = (atkTypes, defTypes) => {
    let type = atkTypes[0], mult = refEff(type, defTypes);
    for (const t of atkTypes) { const m = refEff(t, defTypes); if (m > mult) { mult = m; type = t; } }
    return { type, mult };
  };
  const wrong = [];
  let checked = 0;
  for (let a = 1; a <= 251; a++) {
    for (let b = 1; b <= 251; b++) {
      const out = simulate([{ id: a, rarity: 0 }], [{ id: b, rarity: 0 }], rand);
      // primeiro ataque de cada lado (se um nocauteia antes do outro atacar, confere só o que atacou)
      const evA = out.events.find((e) => e.side === 0), evB = out.events.find((e) => e.side === 1);
      for (const [ev, x, y] of [[evA, a, b], [evB, b, a]]) {
        if (!ev || ev.stalemate) continue;
        checked++;
        const want = expected(REF.species[x][1], REF.species[y][1]);
        if (ev.type !== want.type || ev.mult !== want.mult) wrong.push(BY_ID[x][1] + ' → ' + BY_ID[y][1] + ': usou ' + ev.type + ' ×' + fmt(ev.mult) + ', esperado ' + want.type + ' ×' + fmt(want.mult));
      }
      if (wrong.length > 20) break;
    }
  }
  assert.deepEqual(wrong, []);
  assert.ok(checked > 251 * 251, 'poucos ataques conferidos: ' + checked);
});

test('golpe em Pokémon imune não tira HP, nem com crítico', () => {
  const simulate = loadSimulate();
  let immune = 0;
  for (const [a, b] of [[25, 50], [25, 51], [19, 92], [50, 16], [56, 92], [74, 6]]) { // Pikachu→Diglett, Rattata→Gastly, Diglett→Pidgey, Mankey→Gastly…
    for (let seed = 1; seed <= 40; seed++) {
      const out = simulate([{ id: a, rarity: 0 }], [{ id: b, rarity: 0 }], rng(seed));
      for (const e of out.events) if (e.mult === 0) { immune++; assert.equal(e.dmg, 0, BY_ID[e.side === 0 ? a : b][1] + ' causou dano em imune'); assert.equal(e.hp, e.stalemate ? 0 : e.before); }
    }
  }
  assert.ok(immune > 0, 'nenhum golpe em imune foi simulado');
});

test('impasse: Normal puro contra Misdreavus acaba na hora, sem travar', () => {
  const simulate = loadSimulate();
  const misdreavus = 200, normals = [19, 20, 52, 53, 108, 113, 115, 128, 132, 133, 137, 143, 161, 162, 164, 174, 190, 203, 206, 216, 217, 233, 234, 235, 241, 242];
  const pureNormal = normals.filter((id) => REF.species[id][1].join('/') === 'normal');
  assert.ok(pureNormal.length > 5);
  for (const id of pureNormal) {
    for (let seed = 1; seed <= 10; seed++) {
      const out = simulate([{ id, rarity: 0 }, { id: 25, rarity: 0 }], [{ id: misdreavus, rarity: 0 }], rng(seed));
      assert.ok(out.turns < 300, 'travou: ' + BY_ID[id][1]);
      const st = out.events.filter((e) => e.stalemate);
      assert.equal(st.length, 1, BY_ID[id][1] + ': deveria haver 1 impasse');
      assert.equal(out.events.indexOf(st[0]), 0, 'o impasse vem antes de qualquer golpe');
      // os dois começam com 100% de HP: sai o mais lento
      const nSpe = BY_ID[id][4][0][3], mSpe = BY_ID[misdreavus][4][0][3];
      if (nSpe !== mSpe) assert.equal(st[0].side, nSpe > mSpe ? 0 : 1, BY_ID[id][1] + ': deveria sair o mais lento');
    }
  }
});
