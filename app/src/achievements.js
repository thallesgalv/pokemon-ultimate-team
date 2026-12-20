// Lista de conquistas: uma só fonte para a tela Conquistas e para os toasts de todas as telas.
// Cada conquista: [grupo, nome, descrição, valor atual, meta, tipo (ícone opcional)].
// O nome é a chave salva em save.achSeen: renomear uma conquista faz o toast dela aparecer de novo.
import { DATA, KANTO } from './species-data.js';
import { CUPS, LEADERS, TOP_CUP } from './league.js';

const TIER_NAMES = ['Bronze', 'Prata', 'Ouro', 'Esmeralda', 'Safira', 'Rubi', 'Ametista', 'Diamante'];
const JOHTO = DATA.length - KANTO;
const shortCup = (c) => c.name.replace(/^(Copa|Liga) /, '');

/**
 * ctx = { st: estatísticas salvas, own(i, r): tem a carta DATA[i] na raridade r (0/1),
 *         won: copas vencidas (array de bool), gold: moedas agora, fmtGold, typeNames }
 */
export function achList(ctx) {
  const { st, own, won, gold, fmtGold, typeNames } = ctx;
  const col = { species: 0, rare: 0, legend: 0, kanto: 0, johto: 0, topTier: 0 };
  DATA.forEach((d, i) => {
    const o = d[4].map((c, r) => own(i, r));
    if (o.some(Boolean)) {
      col.species++;
      if (d[0] <= KANTO) col.kanto++; else col.johto++;
    }
    o.forEach((x, r) => { if (x) col.topTier = Math.max(col.topTier, d[4][r][5]); }); // nível (1 bronze … 8 diamante) da sua carta
    if (o[1] || o[2]) col.rare++; // rara ou lendária (cada espécie tem uma carta só, na maior raridade)
    if (o[2]) col.legend++;
  });
  const total = DATA.length;
  const packsAll = st.packs.reduce((n, x) => n + x, 0);
  const peak = Math.max(st.peakGold || 0, gold);
  const L = [];
  const add = (group, name, desc, cur, goal, icon) => L.push([group, name, desc, cur, goal, icon]);

  add('Coleção', 'Primeiros passos', 'Tenha 25 espécies na coleção', col.species, 25);
  add('Coleção', 'Meio caminho', 'Tenha ' + Math.ceil(total / 2) + ' espécies na coleção', col.species, Math.ceil(total / 2));
  add('Coleção', 'Mestre Pokémon', 'Complete a Pokédex: ' + total + ' espécies', col.species, total);
  [[10, 'Achado raro'], [50, 'Olho clínico'], [100, 'Caçador de raras'], [total, 'Pokédex rara completa']].forEach(([n, name]) =>
    add('Coleção', name, 'Tenha ' + n + ' cartas raras ou lendárias', col.rare, n));
  [[1, 'Lenda viva'], [10, 'Hall da fama'], [50, 'Panteão'], [100, 'Mito'], [total, 'Pokédex lendária completa']].forEach(([n, name]) =>
    add('Coleção', name, n === 1 ? 'Tenha uma carta lendária' : 'Tenha ' + n + ' cartas lendárias', col.legend, n));

  // carta de nível alto (a cor da carta, que sai do OVR): só sobe, porque a carta só troca por uma raridade maior
  [[3, 'Brilho dourado'], [4, 'Joia verde'], [5, 'Mar profundo'], [6, 'Coração de rubi'], [7, 'Cristal roxo'], [8, 'Brilho de diamante']].forEach(([t, name]) =>
    add('Coleção', name, 'Tenha uma carta de nível ' + TIER_NAMES[t - 1] + (t < 8 ? ' ou acima' : ''), col.topTier >= t ? 1 : 0, 1));

  // grupos de Pokémon (iniciais, Eeveelutions…): ter todas as espécies do grupo, em qualquer raridade
  const hasId = (id) => DATA.some((d, i) => d[0] === id && d[4].some((c, r) => own(i, r)));
  [['Iniciais', 'Tenha os 18 iniciais de Kanto e Johto, com as evoluções', [1, 2, 3, 4, 5, 6, 7, 8, 9, 152, 153, 154, 155, 156, 157, 158, 159, 160]],
    ['Eeveelutions', 'Tenha Eevee e todas as evoluções dele: Vaporeon, Jolteon, Flareon, Espeon e Umbreon', [133, 134, 135, 136, 196, 197]],
    ['Mew e Mewtwo', 'Tenha Mew e Mewtwo', [150, 151]],
    ['Colecionador', 'Tenha Articuno, Zapdos, Moltres e Lugia', [144, 145, 146, 249]],
    ['Torre Queimada', 'Tenha Raikou, Entei, Suicune e Ho-Oh', [243, 244, 245, 250]],
    ['Verdadeiro Rocket', 'Tenha Ekans, Arbok, Koffing, Weezing e Meowth', [23, 24, 109, 110, 52]]
  ].forEach(([name, desc, ids]) => add('Coleção', name, desc, ids.filter(hasId).length, ids.length));

  // Pokédex regional: Kanto (nº 1–151) e Johto (nº 152–251), com a metade de cada uma
  add('Pokédex regional', 'Meia Pokédex de Kanto', 'Tenha ' + Math.ceil(KANTO / 2) + ' espécies de Kanto (nº 1–' + KANTO + ')', col.kanto, Math.ceil(KANTO / 2));
  add('Pokédex regional', 'Pokédex de Kanto', 'Tenha as ' + KANTO + ' espécies de Kanto (nº 1–' + KANTO + ')', col.kanto, KANTO);
  add('Pokédex regional', 'Meia Pokédex de Johto', 'Tenha ' + Math.ceil(JOHTO / 2) + ' espécies de Johto (nº ' + (KANTO + 1) + '–' + total + ')', col.johto, Math.ceil(JOHTO / 2));
  add('Pokédex regional', 'Pokédex de Johto', 'Tenha as ' + JOHTO + ' espécies de Johto (nº ' + (KANTO + 1) + '–' + total + ')', col.johto, JOHTO);

  add('Batalha', 'Primeira vitória', 'Vença uma batalha de torneio', st.wins, 1);
  add('Batalha', 'Veterano', 'Vença 50 batalhas', st.wins, 50);
  [[8, 'Imparável'], [20, 'Em chamas'], [50, 'Invicto']].forEach(([n, name]) =>
    add('Batalha', name, 'Vença ' + n + ' batalhas seguidas', st.bestStreak, n));
  add('Batalha', 'Sem um arranhão', 'Vença com os 6 Pokémon de pé', st.flawless, 1);

  // só tipos com pelo menos 6 espécies (Fantasma e Dragão, com 4, não fecham um time)
  Object.keys(typeNames).filter((ty) => DATA.filter((d) => d[2].split('/').includes(ty)).length >= 6).forEach((ty) =>
    add('Um tipo só', 'Especialista ' + typeNames[ty], 'Vença com os 6 Pokémon do tipo ' + typeNames[ty], (st.monoWins || {})[ty] || 0, 1, ty));

  // vitória com as 6 cartas do mesmo nível (a cor da carta, que sai do OVR)
  TIER_NAMES.forEach((name, i) =>
    add('Um nível só', 'Time ' + name, 'Vença com as 6 cartas de nível ' + name, (st.tierWins || {})[i + 1] || 0, 1));

  // Líder de Ginásio vencido em todas as copas em que ele pode aparecer
  LEADERS.forEach((ld) => {
    const beaten = ((st.leaderWins || {})[ld.id] || []).filter((ci) => ld.cups.includes(ci)).length;
    add('Líderes de Ginásio', 'Ginásio de ' + ld.name, 'Vença ' + ld.name + ' em todas as copas onde aparece: ' + ld.cups.map((ci) => shortCup(CUPS[ci])).join(', '), beaten, ld.cups.length);
  });

  // LHPC: a turma toda vencida, em qualquer copa
  const LHPC = ['careca', 'borracha', 'mureta', 'potro', 'jake', 'garra'];
  add('Batalha', 'LHPC', 'Vença Careca, Borracha, Mureta, Potro, Jake e Garra, em qualquer copa', LHPC.filter((id) => (st.trainerWins || {})[id]).length, LHPC.length);

  // Ilha do Mewtwo: Neesha, Fergus e Corey, em qualquer copa
  const MEWTWO = ['neesha', 'fergus', 'corey'];
  add('Batalha', 'Ilha do Mewtwo', 'Vença Neesha, Fergus e Corey, em qualquer copa', MEWTWO.filter((id) => (st.trainerWins || {})[id]).length, MEWTWO.length);

  // CAP: Careca, Caioshow e Luquinhas, em qualquer copa
  const CAP = ['careca', 'caioshow', 'luquinhas'];
  add('Batalha', 'CAP', 'Vença Careca, Caioshow e Luquinhas, em qualquer copa', CAP.filter((id) => (st.trainerWins || {})[id]).length, CAP.length);

  // vencido na maior dificuldade dele (a copa mais alta em que aparece)
  const beatTop = (id) => [(st.trainerCups || {})[id], (st.leaderWins || {})[id]].some((l) => Array.isArray(l) && l.includes(TOP_CUP[id]));
  const topGroup = (name, desc, ids) => add('Líderes de Ginásio', name, desc, ids.filter(beatTop).length, ids.length);
  topGroup('Ginásios de Kanto', 'Vença os 8 líderes de Kanto na maior dificuldade de cada um',
    ['brock', 'misty', 'lt_surge', 'erika', 'koga', 'sabrina', 'blaine', 'giovanni']);
  topGroup('Ginásios de Johto', 'Vença os 8 líderes de Johto na maior dificuldade de cada um',
    ['falkner', 'bugsy', 'whitney', 'morty', 'chuck', 'jasmine', 'pryce', 'clair']);
  topGroup('Planalto Indigo', 'Vença Lorelei, Bruno, Agatha e Lance na maior dificuldade de cada um',
    ['lorelei', 'bruno', 'agatha', 'lance']);

  CUPS.forEach((c, i) => add('Torneios', 'Campeão ' + shortCup(c), 'Vença a ' + c.name, won[i] ? 1 : 0, 1));

  [[10, 'Abridor de pacotes'], [50, 'Freguês'], [100, 'Viciado em pacotes'], [500, 'Cliente fiel'], [1000, 'Mil pacotes'], [5000, 'Fábrica de cartas']].forEach(([n, name]) =>
    add('Loja', name, 'Abra ' + fmtGold(n) + ' pacotes', packsAll, n));
  add('Loja', 'Cliente Mestre', 'Abra um pacote Mestre', st.packs[3], 1);
  [500, 1000, 50000, 100000, 500000, 1e6, 1e7, 1e8, 5e8].forEach((n) =>
    add('Loja', 'Acumule ' + fmtGold(n), 'Tenha ' + fmtGold(n) + ' moedas ao mesmo tempo', peak, n));
  return L;
}
