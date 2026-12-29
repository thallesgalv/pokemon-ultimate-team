// Testes da tabela de tipos e dos tipos de cada Pokémon, contra a referência da PokeAPI (geração 2).
// Rode com `npm test`. A referência fica em tests/fixtures/pokeapi-gen2.json (atualize com `npm run test:fetch`).
//
// Regras do jogo que os testes conferem:
// - tabela de tipos da 2ª geração, 17 tipos (sem Fada);
// - imunidade (×0 na tabela) vale ×0,15 no dano, e multiplica com o outro tipo do defensor;
// - defensor com 2 tipos: os multiplicadores se multiplicam;
// - atacante com 2 tipos: usa o tipo de maior multiplicador contra o defensor; empate fica com o 1º tipo;
// - Normal contra Fantasma (imunes um ao outro): a batalha termina normalmente, sem ficar presa.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DATA } from '../src/species-data.js';
import { CHART, eff } from '../src/types.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const REF = JSON.parse(readFileSync(join(HERE, 'fixtures', 'pokeapi-gen2.json'), 'utf8'));
const TYPES = Object.keys(REF.chart);
const SCREENS_DIR = join(HERE, '..', 'src', 'screens');
const BY_ID = {};
DATA.forEach((d) => { BY_ID[d[0]] = d; });

// Recorta um trecho de código de uma tela (o motor da batalha fica no próprio .jsx).
function slice(src, start, end) {
  const i = src.indexOf(start);
  assert.ok(i >= 0, 'não achei "' + start + '"');
  const j = src.indexOf(end, i);
  assert.ok(j >= 0, 'não achei o fim de "' + start + '"');
  return src.slice(i, j + end.length);
}

// multiplicador esperado, pelas regras do jogo, a partir da referência
const refOne = (atk, def) => { const v = REF.chart[atk][def]; return v === undefined ? 1 : v; };
const IMMUNE = 0.15;
const refEff = (atk, defTypes) => defTypes.reduce((m, d) => m * (refOne(atk, d) || IMMUNE), 1);
const fmt = (x) => String(x).replace('.', ',');

test('nenhuma tela tem cópia própria da tabela de tipos', () => {
  for (const f of readdirSync(SCREENS_DIR)) assert.doesNotMatch(readFileSync(join(SCREENS_DIR, f), 'utf8'), /const CHART\b|function eff\(/, f + ': use src/types.js');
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

test('imunidade vale ×0,15', () => {
  assert.equal(eff('normal', ['ghost']), IMMUNE);
  assert.equal(eff('ground', ['flying']), IMMUNE);
  assert.equal(eff('electric', ['ground']), IMMUNE);
  assert.equal(eff('psychic', ['dark']), IMMUNE);
  assert.equal(eff('ghost', ['normal']), IMMUNE);
  assert.equal(eff('fighting', ['ghost']), IMMUNE);
  assert.equal(eff('poison', ['steel']), IMMUNE);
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
  assert.equal(eff('electric', ['water', 'ground']), 2 * IMMUNE); // Quagsire: fraqueza da Água × imunidade da Terra
  assert.equal(eff('ground', ['electric', 'flying']), 2 * IMMUNE); // Zapdos: fraqueza do Elétrico × imunidade do Voador
  assert.equal(eff('grass', ['water', 'ground']), 4); // Quagsire
  assert.equal(eff('fire', ['water', 'rock']), 0.25); // Omastar: ×0,5 × ×0,5 (a única forma de ×0,25)
});

function loadSimulate() {
  const src = readFileSync(join(SCREENS_DIR, 'batalhar.jsx'), 'utf8');
  const code = slice(src, 'function fighter(k) {', '\n}') + '\n' +
    slice(src, 'function simulate(mine, theirs, rand) {', '\n}') + '\nreturn simulate;';
  return new Function('BY_ID', 'eff', code)(BY_ID, eff);
}
// gerador aleatório com semente, para os testes serem repetíveis
function rng(seed) { let x = seed >>> 0 || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }

// Motor da batalha: o atacante escolhe o tipo de maior multiplicador (empate: o 1º tipo).
test('na batalha, o atacante usa o melhor dos seus tipos contra cada defensor (251 × 251)', () => {
  const simulate = loadSimulate();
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
        if (!ev) continue;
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

test('golpe em Pokémon imune tira pouco HP (×0,15), mas pelo menos 1', () => {
  const simulate = loadSimulate();
  let immune = 0;
  for (const [a, b] of [[25, 50], [25, 51], [19, 92], [56, 92]]) { // Pikachu→Diglett, Pikachu→Dugtrio, Rattata→Gastly, Mankey→Gastly
    const atk = BY_ID[a][4][0][1], def = BY_ID[b][4][0][2];
    const mult = refEff(REF.species[a][1][0], REF.species[b][1]); // Gastly também é Venenoso: Mankey causa ×0,075
    const max = Math.max(1, Math.round(atk * 50 / (50 + def) * mult * 1.5)); // teto: crítico com o maior sorteio
    for (let seed = 1; seed <= 40; seed++) {
      const out = simulate([{ id: a, rarity: 0 }], [{ id: b, rarity: 0 }], rng(seed));
      for (const e of out.events) if (e.side === 0 && !e.miss) {
        immune++;
        assert.equal(e.mult, mult);
        assert.ok(e.dmg >= 1 && e.dmg <= max, BY_ID[a][1] + ' → ' + BY_ID[b][1] + ': dano ' + e.dmg + ', máximo ' + max);
      }
    }
  }
  assert.ok(immune > 0, 'nenhum golpe em imune foi simulado');
});

test('Normal puro contra Misdreavus (imunes um ao outro) termina em nocaute, sem travar', () => {
  const simulate = loadSimulate();
  const normals = DATA.filter((d) => d[2] === 'normal').map((d) => d[0]);
  assert.ok(normals.length > 5);
  for (const id of normals) for (let seed = 1; seed <= 10; seed++) {
    const out = simulate([{ id, rarity: 0 }], [{ id: 200, rarity: 0 }], rng(seed));
    assert.ok(out.turns < 300, 'travou: ' + BY_ID[id][1]);
    assert.ok(out.events[out.events.length - 1].ko, BY_ID[id][1] + ': deveria acabar em nocaute');
  }
});
