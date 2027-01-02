// Conquistas: nomes únicos (o nome é a chave no save) e as defesas de título.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { achList, ACH_LEVELS, pointsOf, BADGES, GYMS } from '../src/achievements.js';
import { LEADERS, TOP_CUP } from '../src/league.js';
import { trainerLevel } from '../src/luck.js';
import { migrateSave } from '../src/migrate.js';
import { DATA } from '../src/species-data.js';

const TYPES = Object.fromEntries([...new Set(DATA.flatMap((d) => d[2].split('/')))].map((ty) => [ty, ty]));
const list = (st) => achList({ st: Object.assign({ packs: [0, 0, 0, 0], monoWins: {} }, st), own: () => 0, won: [], gold: 0, fmtGold: String, typeNames: TYPES });

test('nomes de conquista não se repetem', () => {
  const names = list({}).map((a) => a[1]);
  assert.equal(new Set(names).size, names.length);
});

test('defesa do título: 1, 3, 5, 10 e 50 seguidas', () => {
  const names = ['O cinturão fica', 'Aqui não, desafiante', 'Dono do trono', 'Lenda invicta', 'Dinastia'];
  const done = (n) => list({ bestDefenseStreak: n }).filter((a) => names.includes(a[1]) && a[3] >= a[4]).length;
  assert.deepEqual([0, 1, 2, 3, 5, 9, 10, 49, 50].map(done), [0, 1, 1, 2, 3, 3, 4, 4, 5]);
});

test('total de conquistas e de essência igual ao do GAME_DESIGN.md', () => {
  const l = list({});
  assert.equal(l.length, 211);
  assert.equal(l.reduce((n, a) => n + ACH_LEVELS[a[6] || 0].essence, 0), 46950);
});

test('ginásios, Elite 4, LHPC e CAP: a descrição diz a Copa Diamante', () => {
  const desc = (n) => list({}).find((x) => x[1] === n)[2];
  assert.equal(desc('Ginásios de Kanto'), 'Vença os 8 líderes de Kanto na Copa Diamante');
  assert.equal(desc('Ginásios de Johto'), 'Vença os 8 líderes de Johto na Copa Diamante');
  assert.equal(desc('Elite 4: Kanto'), 'Vença Lorelei, Bruno, Agatha e Lance na Copa Diamante');
  assert.equal(desc('LHPC'), 'Vença Careca, Borracha, Mureta, Potro, Jake e Garra na Copa Diamante');
  assert.equal(desc('CAP'), 'Vença Careca, Caioshow e Luquinhas na Copa Diamante');
  assert.equal(desc('Elite 4: Johto'), 'Vença Will, Koga, Bruno e Karen na Copa Diamante');
});

test('Ilha do Mewtwo, Ilhas Laranja, Ash e seus amigos e Equipe Rocket: a copa mais alta de cada treinador', () => {
  ['Ilha do Mewtwo', 'Ilhas Laranja', 'Ash e seus amigos', 'Equipe Rocket'].forEach((n) => {
    const a = list({}).find((x) => x[1] === n);
    assert.equal(a[7].length, a[4], n);
    a[7].forEach(([label, cup]) => { assert.ok(a[2].includes(label), label); assert.ok(cup >= 0 && cup <= 7, label); });
  });
});

test('Ash em Johto: a partir da Copa Ouro, feita com uma vitória', () => {
  const a = (st) => list(st).find((x) => x[1] === 'Ash em Johto');
  assert.equal(a({})[2], 'Vença na Copa Ouro ou acima com Pikachu, Cyndaquil, Totodile, Bayleef, Noctowl e Heracross');
  assert.ok(a({})[3] < a({})[4]);
  assert.ok(a({ styleWins: { ash_johto: 1 } })[3] >= 1);
});

test('insígnia: basta vencer o líder na maior dificuldade dele, e cada uma tem sprite', () => {
  const done = (st, id) => { const a = list(st).find((x) => x[1] === BADGES[id]); return a[3] >= a[4]; };
  LEADERS.forEach(({ id, cups }) => {
    assert.ok(done({ leaderWins: { [id]: [TOP_CUP[id]] } }, id), id);
    assert.ok(!done({ leaderWins: { [id]: cups.filter((c) => c !== TOP_CUP[id]) } }, id), id);
  });
  const ids = Object.values(GYMS).flat().sort();
  assert.deepEqual(LEADERS.map((l) => l.id).sort(), ids);
  assert.deepEqual(readdirSync(new URL('../public/assets/badges/', import.meta.url)).sort(), ids.map((id) => id + '.png').sort());
});

test('turmas de treinadores (LHPC, CAP, ilhas e amigos do Ash): só contam vitórias na maior dificuldade de cada treinador', () => {
  const teams = { LHPC: ['careca', 'borracha', 'mureta', 'potro', 'jake', 'garra'], CAP: ['careca', 'caioshow', 'luquinhas'], 'Ilha do Mewtwo': ['neesha', 'fergus', 'corey', 'raymond'],
    'Ilhas Laranja': ['tracey', 'drake', 'rudy'], 'Ash e seus amigos': ['ash', 'misty', 'brock', 'gary', 'tracey', 'oak'],
    'Equipe Rocket': ['jessie_james', 'giovanni'], 'Elite 4: Kanto': ['lorelei', 'bruno', 'agatha', 'lance'], 'Elite 4: Johto': ['will', 'koga', 'bruno', 'karen'] };
  for (const [name, ids] of Object.entries(teams)) {
    const got = (cup) => list({ trainerWins: Object.fromEntries(ids.map((id) => [id, 9])), trainerCups: Object.fromEntries(ids.map((id) => [id, [cup(id)]])) }).find((a) => a[1] === name);
    assert.deepEqual(got((id) => TOP_CUP[id]).slice(3, 5), [ids.length, ids.length]);
    assert.equal(got((id) => TOP_CUP[id] - 1)[3], 0);
  }
});

test('conquista renomeada continua feita no save antigo', () => {
  const s = migrateSave({ worldChampion: false, achSeen: ['Veterano', 'Planalto Indigo'] });
  assert.deepEqual(s.achSeen, ['Veterano', 'Elite 4: Kanto']);
  assert.equal(migrateSave(s), s);
  assert.deepEqual(migrateSave({ worldChampion: false, achSeen: ['Pokédex lendária completa'] }).achSeen, ['Pokédex épica completa']);
});

test('Seu ginásio: 1, 5, 50, 100 e 300 vitórias como Líder de Ginásio', () => {
  const done = (gymWins) => list({ gymWins }).filter((a) => a[0] === 'Seu ginásio' && a[3] >= a[4]).length;
  assert.deepEqual([0, 1, 5, 49, 50, 100, 299, 300].map(done), [0, 1, 2, 2, 3, 4, 4, 5]);
});

test('Dá um tempo, viciado!: fecha ao zerar a energia uma vez e não passa de 1/1', () => {
  const at = (n) => list({ energyZeroed: n }).find((a) => a[1] === 'Dá um tempo, viciado!').slice(3, 5);
  assert.deepEqual([at(undefined), at(1), at(7)], [[0, 1], [1, 1], [1, 1]]);
});

test('Verdadeiro protagonista: 10 vitórias sobre o Ash', () => {
  const at = (n) => list({ trainerWins: { ash: n } }).find((a) => a[1] === 'Verdadeiro protagonista').slice(3, 5);
  assert.deepEqual([at(0), at(10)], [[0, 10], [10, 10]]);
});

test('coleção por nível e por tipo: todas as espécies, em qualquer raridade', () => {
  const at = (own) => achList({ st: { packs: [0, 0, 0, 0] }, own, won: [], gold: 0, fmtGold: String, typeNames: TYPES })
    .filter((a) => /^Coleção por/.test(a[0]));
  assert.equal(at(() => 0).length, 7 + 17 * 2);
  [0, 1, 2].forEach((r) => assert.ok(at((i, x) => x === r).every((a) => a[3] >= a[4] && a[4] > 0)));
  // sem o Caterpie (Bronze, Inseto), só essas duas ficam abertas
  assert.deepEqual(at((i, r) => r === 0 && DATA[i][0] !== 10).filter((a) => a[3] < a[4]).map((a) => a[1]), ['Coleção Bronze', 'Mestre do tipo bug']);
});

test('metade de um tipo: arredonda para cima e fecha antes da conquista do tipo inteiro', () => {
  const bugs = DATA.map((d, i) => i).filter((i) => DATA[i][2].split('/').includes('bug'));
  const done = (n) => achList({ st: { packs: [0, 0, 0, 0] }, own: (i, r) => r === 0 && bugs.slice(0, n).includes(i), won: [], gold: 0, fmtGold: String, typeNames: TYPES })
    .filter((a) => a[1].endsWith('do tipo bug') && a[3] >= a[4]).map((a) => a[1]);
  assert.equal(bugs.length, 22);
  assert.deepEqual([done(10), done(11), done(22)], [[], ['Aprendiz do tipo bug'], ['Aprendiz do tipo bug', 'Mestre do tipo bug']]);
});

test('conquistas de início de jogo e de uso: fecham com os contadores certos', () => {
  const done = (st) => list(st).filter((a) => a[3] >= a[4]).map((a) => a[1]);
  assert.deepEqual(done({}), []);
  assert.deepEqual(done({ wins: 1 }), ['Primeira vitória']);
  assert.deepEqual(done({ losses: 1 }), ['Acontece nas melhores famílias']);
  assert.deepEqual(done({ used: { 129: 1, 25: 49 } }), ['Mas nada aconteceu…']);
  assert.deepEqual(done({ used: { 25: 50 } }), ['Melhor amigo']);
  assert.deepEqual(done({ trainerWins: { jessie_james: 5 } }), ['Decolando de novo!']);
  assert.deepEqual(done({ trainerWins: Object.fromEntries(Array.from({ length: 20 }, (x, i) => ['t' + i, 1])) }), ['Rostos conhecidos']);
});

test('pontos: Fácil 1 … Expert 4; Diamante é alcançável, mas não sem nenhuma Expert', () => {
  assert.deepEqual(ACH_LEVELS.map((l) => l.points), [1, 2, 3, 4]);
  const levels = list({}).map((a) => a[6] || 0);
  assert.equal(pointsOf(levels), 539);
  assert.equal(trainerLevel(pointsOf(levels)), 8);
  assert.equal(trainerLevel(pointsOf(levels.filter((l) => l < 3))), 7);
});
