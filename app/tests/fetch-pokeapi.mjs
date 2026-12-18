// Baixa da PokeAPI os dados de referência dos testes de tipo e grava em tests/fixtures/pokeapi-gen2.json.
// Rode só quando quiser atualizar a referência: `npm run test:fetch`. Os testes leem o arquivo salvo (offline).
//
// O jogo usa a tabela de tipos da 2ª geração (17 tipos, sem Fada). A PokeAPI devolve os dados atuais e,
// em past_damage_relations / past_types, como eram até uma geração passada ("generation-v" = valia até a V).
// Para a geração 2 vale a entrada passada de menor geração que ainda seja >= 2; sem ela, vale o dado atual.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const API = 'https://pokeapi.co/api/v2';
const GEN = 2;
const TYPES = ['normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel'];
const ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9 };
const genOf = (name) => ROMAN[name.replace('generation-', '')];

async function get(url) {
  for (let tries = 0; ; tries++) {
    const res = await fetch(url, { headers: { 'user-agent': 'pokemon-type-tests/1.0' } });
    if (res.ok) return res.json();
    if (tries >= 3) throw new Error(url + ' → ' + res.status);
    await new Promise((r) => setTimeout(r, 1000 * (tries + 1)));
  }
}

// a entrada que valia na geração 2: a passada de menor geração >= 2, ou a atual
function forGen(current, past, key) {
  const ok = (past || []).filter((p) => genOf(p.generation.name) >= GEN).sort((a, b) => genOf(a.generation.name) - genOf(b.generation.name));
  return ok.length ? ok[0][key] : current;
}

async function main() {
  const chart = {};
  for (const t of TYPES) {
    const data = await get(API + '/type/' + t);
    const rel = forGen(data.damage_relations, data.past_damage_relations, 'damage_relations');
    const row = {};
    for (const [key, mult] of [['double_damage_to', 2], ['half_damage_to', 0.5], ['no_damage_to', 0]]) {
      for (const d of rel[key]) if (TYPES.includes(d.name)) row[d.name] = mult;
    }
    chart[t] = row;
  }

  const ids = Array.from({ length: 251 }, (_, i) => i + 1);
  const species = {};
  const queue = ids.slice();
  await Promise.all(Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const id = queue.shift();
      const p = await get(API + '/pokemon/' + id);
      const types = forGen(p.types, p.past_types, 'types').slice().sort((a, b) => a.slot - b.slot).map((t) => t.type.name);
      species[id] = [p.name, types];
    }
  }));

  const out = { source: 'https://pokeapi.co (dados da geração 2)', fetchedAt: new Date().toISOString().slice(0, 10), generation: GEN, chart, species };
  const file = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'pokeapi-gen2.json');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(out, null, 1) + '\n');
  console.log('gravado', file, '·', Object.keys(species).length, 'espécies,', TYPES.length, 'tipos');
}

main().catch((e) => { console.error(e); process.exit(1); });
