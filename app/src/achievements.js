// Lista de conquistas: uma só fonte para a tela Conquistas e para os toasts de todas as telas.
// Cada conquista: [grupo, nome, descrição, valor atual, meta, tipo (ícone opcional), dificuldade (0–3)].
// A dificuldade define a essência que a conquista paga ao ser feita (ACH_LEVELS).
// O nome é a chave salva em save.achSeen: ao renomear uma conquista, troque o nome também em RENAMED (migrate.js).
import { DATA, KANTO } from './species-data.js';
import { CUPS, LEADERS, TOP_CUP } from './league.js';
import { shinyCount } from './shiny.js';

// Dificuldades: essência paga ao fazer e pontos de conquista, que definem o nível de treinador (LEVEL_POINTS, luck.js).
export const ACH_LEVELS = [
  { name: 'Fácil', essence: 50, points: 1 },
  { name: 'Médio', essence: 100, points: 2 },
  { name: 'Difícil', essence: 300, points: 3 },
  { name: 'Expert', essence: 400, points: 4 }
];
// soma dos pontos de uma lista de dificuldades (0–3)
export const pointsOf = (levels) => levels.reduce((n, l) => n + ACH_LEVELS[l || 0].points, 0);
const E = 0, M = 1, D = 2, X = 3;

// "À moda": vencer com estes 6 Pokémon (nº da Pokédex), a partir de uma copa (índice em CUPS: 2 = Ouro, 6 = Ametista).
// O 4º campo é a copa mínima; sem ele vale STYLE_MIN_CUP.
export const STYLE_MIN_CUP = 7;
export const STYLE_TEAMS = [
  ['careca', 'À moda Careca', [38, 59, 130, 144, 123, 141]],
  ['borracha', 'À moda Borracha', [65, 115, 105, 57, 212, 245]],
  ['potro', 'À cavalo', [6, 9, 59, 62, 68, 76]],
  ['garra', 'À moda Garra', [6, 55, 95, 123, 126, 135]],
  ['jake', 'À moda Porquinho', [65, 68, 94, 97, 103, 110]],
  ['caioshow', 'À moda Caioshow', [6, 149, 130, 18, 94, 65]],
  ['luquinhas', 'À moda Luquinhas', [65, 143, 131, 149, 248, 212]],
  ['mureta', 'À moda Mureta', [34, 59, 130, 141, 144, 149]],
  ['neesha', 'À moda Neesha', [9, 38, 40, 45, 78, 87]],
  ['fergus', 'À moda Fergus', [31, 55, 73, 117, 130, 134]],
  ['corey', 'À moda Corey', [3, 18, 28, 106, 111, 123]],
  ['lorelei', 'À moda Lorelei', [80, 87, 91, 124, 131, 134]],
  ['bruno', 'À moda Bruno', [68, 95, 106, 107, 208, 237]],
  ['agatha', 'À moda Agatha', [24, 42, 93, 94, 105, 110]],
  ['lance', 'À moda Lance', [6, 130, 142, 148, 149, 230]],
  ['ash_classic', 'Eu escolho você!', [25, 12, 17, 4, 1, 7], 2], // time clássico do Ash, da Copa Ouro para cima
  ['ash_johto', 'Ash em Johto', [25, 155, 158, 153, 164, 214], 2]
];
export const styleMinCup = (t) => (t[3] ?? STYLE_MIN_CUP);
// Especialista de tipo: só conta vitória a partir desta copa (6 = Ametista)
export const MONO_MIN_CUP = 6;

const TIER_NAMES = ['Bronze', 'Prata', 'Ouro', 'Esmeralda', 'Safira', 'Rubi', 'Ametista', 'Diamante'];
const JOHTO = DATA.length - KANTO;
const cupOrUp = (i) => CUPS[i].name + (i < CUPS.length - 1 ? ' ou acima' : '');
const shortCup = (c) => c.name.replace(/^Copa /, '');

// Insígnias: líder → nome (também é o nome da conquista). Sprites em app/public/assets/badges/<líder>.png.
export const BADGES = {
  brock: 'Insígnia da Rocha', misty: 'Insígnia da Cascata', lt_surge: 'Insígnia do Trovão', erika: 'Insígnia do Arco-Íris',
  koga: 'Insígnia da Alma', sabrina: 'Insígnia do Pântano', blaine: 'Insígnia do Vulcão', giovanni: 'Insígnia da Terra',
  falkner: 'Insígnia Zéfiro', bugsy: 'Insígnia da Colmeia', whitney: 'Insígnia Planície', morty: 'Insígnia da Névoa',
  chuck: 'Insígnia da Tempestade', jasmine: 'Insígnia Mineral', pryce: 'Insígnia Glacial', clair: 'Insígnia Ascendente'
};
// os 8 ginásios de cada região, na ordem dos jogos
export const GYMS = {
  Kanto: ['brock', 'misty', 'lt_surge', 'erika', 'koga', 'sabrina', 'blaine', 'giovanni'],
  Johto: ['falkner', 'bugsy', 'whitney', 'morty', 'chuck', 'jasmine', 'pryce', 'clair']
};
// treinador vencido na maior dificuldade dele (a copa mais alta em que aparece)
export const beatTop = (st, id) => [(st.trainerCups || {})[id], (st.leaderWins || {})[id]].some((l) => Array.isArray(l) && l.includes(TOP_CUP[id]));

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
    if (o[1] || o[2]) col.rare++; // rara ou épica (cada espécie tem uma carta só, na maior raridade)
    if (o[2]) col.legend++;
  });
  const total = DATA.length;
  const packsAll = st.packs.reduce((n, x) => n + x, 0);
  const peak = Math.max(st.peakGold || 0, gold);
  const L = [];
  // who (opcional): [[nome como está na descrição, id do treinador]]; a tela põe o ícone da copa mais alta de cada um ao lado do nome
  const add = (group, name, desc, cur, goal, icon, lvl, who) => L.push([group, name, desc, cur, goal, icon, lvl, (who || []).map(([n, id]) => [n, TOP_CUP[id]])]);
  const won1 = (id) => ((st.trainerWins || {})[id] || 0);

  add('Coleção', 'Mochila nas costas', 'Tenha 10 espécies na coleção', col.species, 10, null, E);
  add('Coleção', 'Primeiros passos', 'Tenha 25 espécies na coleção', col.species, 25, null, E);
  add('Coleção', 'Meio caminho', 'Tenha ' + Math.ceil(total / 2) + ' espécies na coleção', col.species, Math.ceil(total / 2), null, M);
  add('Coleção', 'Mestre Pokémon', 'Complete a Pokédex: ' + total + ' espécies', col.species, total, null, X);
  add('Coleção', 'Primeira raridade', 'Tenha uma carta rara ou épica', col.rare, 1, null, E);
  [[10, 'Achado raro', E], [50, 'Olho clínico', M], [100, 'Caçador de raras', D], [total, 'Pokédex rara completa', X]].forEach(([n, name, lvl]) =>
    add('Coleção', name, 'Tenha ' + n + ' cartas raras ou épicas', col.rare, n, null, lvl));
  [[1, 'Lenda viva', M], [10, 'Hall da fama', D], [50, 'Panteão', X], [100, 'Mito', X], [total, 'Pokédex épica completa', X]].forEach(([n, name, lvl]) =>
    add('Coleção', name, n === 1 ? 'Tenha uma carta épica' : 'Tenha ' + n + ' cartas épicas', col.legend, n, null, lvl));

  // aprimorar cartas com essência (cada subida de raridade conta 1)
  [[1, 'O quê? Está evoluindo!', E], [5, 'Lapidador', E], [10, 'Joalheiro', M], [50, 'Mestre da essência', D]].forEach(([n, name, lvl]) =>
    add('Coleção', name, n === 1 ? 'Aprimore uma carta com essência' : 'Aprimore ' + n + ' cartas com essência', st.upgrades || 0, n, null, lvl));

  // carta de nível alto (a cor da carta, que sai do OVR): só sobe, porque a carta só troca por uma raridade maior
  [[3, 'Brilho dourado', E], [4, 'Joia verde', E], [5, 'Azul é a cor mais quente', M], [6, 'Coração de rubi', M], [7, 'Cristal roxo', D], [8, 'Brilho de diamante', D]].forEach(([t, name, lvl]) =>
    add('Coleção', name, 'Tenha uma carta de nível ' + TIER_NAMES[t - 1] + (t < 8 ? ' ou acima' : ''), col.topTier >= t ? 1 : 0, 1, null, lvl));

  // grupos de Pokémon (iniciais, Eeveelutions…): ter todas as espécies do grupo, em qualquer raridade
  const hasId = (id) => DATA.some((d, i) => d[0] === id && d[4].some((c, r) => own(i, r)));
  [['Iniciais', 'Tenha os 18 iniciais de Kanto e Johto, com as evoluções', [1, 2, 3, 4, 5, 6, 7, 8, 9, 152, 153, 154, 155, 156, 157, 158, 159, 160], D],
    ['Eeveelutions', 'Tenha Eevee e todas as evoluções dele: Vaporeon, Jolteon, Flareon, Espeon e Umbreon', [133, 134, 135, 136, 196, 197], M],
    ['Mew e Mewtwo', 'Tenha Mew e Mewtwo', [150, 151], X],
    ['Colecionador', 'Tenha Articuno, Zapdos, Moltres e Lugia', [144, 145, 146, 249], X],
    ['Pseudolendários', 'Tenha Dragonite e Tyranitar', [149, 248], D],
    ['Torre Queimada', 'Tenha Raikou, Entei, Suicune e Ho-Oh', [243, 244, 245, 250], X],
    ['Rota 1', 'Tenha Pidgey, Rattata, Hoothoot e Sentret', [16, 19, 163, 161], E],
    ['Caçador de insetos', 'Tenha Caterpie, Metapod, Butterfree, Weedle, Kakuna e Beedrill', [10, 11, 12, 13, 14, 15], E],
    ['Choque do trovão', 'Tenha Pichu, Pikachu e Raichu', [172, 25, 26], M],
    ['A revolta do Magikarp', 'Tenha Magikarp e Gyarados', [129, 130], M],
    ['Verdadeiro Rocket', 'Tenha Ekans, Arbok, Koffing, Weezing e Meowth', [23, 24, 109, 110, 52], M],
    ['Pataquada', 'Tenha Farfetch’d, Psyduck e Golduck', [83, 54, 55], M],
    ['Jurassic Park', 'Tenha Omanyte, Omastar, Kabuto, Kabutops e Aerodactyl', [138, 139, 140, 141, 142], M],
    ['Faixa preta', 'Tenha Tyrogue, Hitmonlee, Hitmonchan e Hitmontop', [236, 106, 107, 237], M],
    ['Lendas de Kanto e Johto', 'Tenha os 11 lendários: Articuno, Zapdos, Moltres, Mewtwo, Mew, Raikou, Entei, Suicune, Lugia, Ho-Oh e Celebi', [144, 145, 146, 150, 151, 243, 244, 245, 249, 250, 251], X],
    ['Time clássico do Ash', 'Tenha Pikachu, Butterfree, Pidgeotto, Charmander, Bulbasaur e Squirtle', [25, 12, 17, 4, 1, 7], E],
    ['Família Nido', 'Tenha Nidoran♀, Nidorina, Nidoqueen, Nidoran♂, Nidorino e Nidoking', [29, 30, 31, 32, 33, 34], M],
    ['Berçário', 'Tenha os 8 bebês: Pichu, Cleffa, Igglybuff, Togepi, Tyrogue, Smoochum, Elekid e Magby', [172, 173, 174, 175, 236, 238, 239, 240], E]
  ].forEach(([name, desc, ids, lvl]) => add('Coleção', name, desc, ids.filter(hasId).length, ids.length, null, lvl));

  // todos os Pokémon de um nível (o da carta comum) ou de um tipo, em qualquer raridade: aprimorar uma carta não desfaz a conquista.
  // Diamante fica de fora: são os mesmos 11 de "Lendas de Kanto e Johto".
  const speciesGoal = (group, name, desc, match, icon, lvl, half) => {
    const all = DATA.map((d, i) => [d, i]).filter(([d]) => match(d));
    const have = all.filter(([d, i]) => d[4].some((c, r) => own(i, r))).length, ds = all.map(([d]) => d);
    // half (opcional) = [nome, descrição, dificuldade] da conquista de metade do grupo
    const mid = Math.ceil(all.length / 2);
    if (half) add(group, half[0], half[1](mid), have, mid, icon, half[2](ds));
    add(group, name, desc(all.length), have, all.length, icon, lvl(ds));
  };
  TIER_NAMES.slice(0, 7).forEach((name, i) => speciesGoal('Coleção por nível', 'Coleção ' + name,
    (n) => 'Tenha os ' + n + ' Pokémon que são ' + name + ' na carta comum, em qualquer raridade', (d) => d[4][0][5] === i + 1, null, () => [E, M, M, D, D, D, D][i]));
  // o tipo inteiro é Expert quando inclui um lendário (carta comum Diamante, a mais rara dos pacotes)
  const hasLegend = (ds) => ds.some((d) => d[4][0][5] === 8);
  Object.keys(typeNames).forEach((ty) => speciesGoal('Coleção por tipo', 'Mestre do tipo ' + typeNames[ty],
    (n) => 'Tenha os ' + n + ' Pokémon do tipo ' + typeNames[ty] + ', em qualquer raridade', (d) => d[2].split('/').includes(ty), ty,
    (ds) => (hasLegend(ds) ? X : D),
    ['Aprendiz do tipo ' + typeNames[ty], (n) => 'Tenha ' + n + ' Pokémon do tipo ' + typeNames[ty] + ' (metade), em qualquer raridade', (ds) => (ds.length >= 30 || hasLegend(ds) ? M : E)]));

  // Pokédex regional: Kanto (nº 1–151) e Johto (nº 152–251), com a metade de cada uma
  add('Pokédex regional', 'Meia Pokédex de Kanto', 'Tenha ' + Math.ceil(KANTO / 2) + ' espécies de Kanto (nº 1–' + KANTO + ')', col.kanto, Math.ceil(KANTO / 2), null, M);
  add('Pokédex regional', 'Pokédex de Kanto', 'Tenha as ' + KANTO + ' espécies de Kanto (nº 1–' + KANTO + ')', col.kanto, KANTO, null, X);
  add('Pokédex regional', 'Meia Pokédex de Johto', 'Tenha ' + Math.ceil(JOHTO / 2) + ' espécies de Johto (nº ' + (KANTO + 1) + '–' + total + ')', col.johto, Math.ceil(JOHTO / 2), null, M);
  add('Pokédex regional', 'Pokédex de Johto', 'Tenha as ' + JOHTO + ' espécies de Johto (nº ' + (KANTO + 1) + '–' + total + ')', col.johto, JOHTO, null, X);

  add('Batalha', 'Primeira vitória', 'Vença 1 batalha', st.wins || 0, 1, null, E);
  add('Batalha', 'Acontece nas melhores famílias', 'Perca 1 batalha', st.losses || 0, 1, null, E);
  [[10, 'Pegando o jeito', E], [50, 'Veterano', M], [100, 'Caçador de insígnias', M], [500, 'Estrada Vitória', D], [1000, 'Monte Prateado', D]].forEach(([n, name, lvl]) =>
    add('Batalha', name, 'Vença ' + fmtGold(n) + ' batalhas', st.wins, n, null, lvl));
  [[8, 'Imparável', E], [20, 'Em chamas', D], [50, 'Torre de Batalha', X]].forEach(([n, name, lvl]) =>
    add('Batalha', name, 'Vença ' + n + ' batalhas seguidas', st.bestStreak, n, null, lvl));
  add('Batalha', 'Sem um arranhão', 'Vença com os 6 Pokémon de pé', st.flawless, 1, null, E);
  add('Batalha', 'Por um fio', 'Vença com só 1 Pokémon de pé', st.closeWins || 0, 1, null, M);
  add('Batalha', 'Davi contra Golias', 'Vença um time com OVR 5 ou mais acima do seu', st.giantWins || 0, 1, null, D);
  add('Batalha', 'Ash Ketchum', 'Perca 10 finais de torneio', st.finalsLost || 0, 10, null, M);
  add('Batalha', 'Batalha do século', 'Derrube um Metapod adversário com um Metapod seu', st.metapodDuels || 0, 1, null, D);
  add('Batalha', 'Dá um tempo, viciado!', 'Zere a energia uma vez', Math.min(1, st.energyZeroed || 0), 1, null, M);
  add('Batalha', 'Carecofobia', 'Vença o Careca 10 vezes, em qualquer copa', won1('careca'), 10, null, D);
  add('Batalha', 'Verdadeiro protagonista', 'Vença Ash Ketchum 10 vezes, em qualquer copa', won1('ash'), 10, null, M);
  add('Batalha', 'Decolando de novo!', 'Vença Jessie & James 5 vezes, em qualquer copa', won1('jessie_james'), 5, null, M);
  add('Batalha', 'Rostos conhecidos', 'Vença 20 treinadores diferentes, em qualquer copa', Object.values(st.trainerWins || {}).filter((n) => n > 0).length, 20, null, M);
  // st.used = batalhas de cada Pokémon (vitória ou derrota)
  add('Batalha', 'Mas nada aconteceu…', 'Batalhe com um Magikarp no time', (st.used || {})[129] || 0, 1, null, E);
  add('Batalha', 'Melhor amigo', 'Faça 50 batalhas com o mesmo Pokémon', Math.max(0, ...Object.values(st.used || {})), 50, null, M);

  // só tipos com pelo menos 6 espécies (Fantasma e Dragão, com 4, não fecham um time)
  Object.keys(typeNames).filter((ty) => DATA.filter((d) => d[2].split('/').includes(ty)).length >= 6).forEach((ty) =>
    add('Um tipo só', 'Especialista ' + typeNames[ty], 'Vença com os 6 Pokémon do tipo ' + typeNames[ty] + ', na ' + cupOrUp(MONO_MIN_CUP), (st.monoTopWins || {})[ty] || 0, 1, ty, D));

  // vitória com as 6 cartas do mesmo nível (a cor da carta, que sai do OVR)
  TIER_NAMES.forEach((name, i) =>
    add('Um nível só', 'Time ' + name, 'Vença com as 6 cartas de nível ' + name, (st.tierWins || {})[i + 1] || 0, 1, null, [E, E, M, M, M, D, D, D][i]));

  // Líder de Ginásio vencido na maior dificuldade dele (a copa mais alta em que aparece): vale a insígnia
  LEADERS.forEach((ld) => add('Líderes de Ginásio', BADGES[ld.id] || 'Ginásio de ' + ld.name,
    'Vença ' + ld.name + ' na maior dificuldade: ' + CUPS[TOP_CUP[ld.id]].name, beatTop(st, ld.id) ? 1 : 0, 1, null, D));

  // LHPC, Ilha do Mewtwo, Ilhas Laranja, Ash e seus amigos, Equipe Rocket e CAP: a turma toda vencida, cada um na maior dificuldade dele
  // todos com a mesma copa mais alta: diz o nome dela
  const topWhere = (ids) => (ids.every((id) => TOP_CUP[id] === TOP_CUP[ids[0]]) ? 'na ' + CUPS[TOP_CUP[ids[0]]].name : 'na maior dificuldade de cada um');
  const LHPC = ['careca', 'borracha', 'mureta', 'potro', 'jake', 'garra'];
  add('Batalha', 'LHPC', 'Vença Careca, Borracha, Mureta, Potro, Jake e Garra ' + topWhere(LHPC), LHPC.filter((id) => beatTop(st, id)).length, LHPC.length, null, D);

  const MEWTWO = ['neesha', 'fergus', 'corey', 'raymond'];
  add('Batalha', 'Ilha do Mewtwo', 'Vença Neesha, Fergus, Corey e Raymond na maior dificuldade de cada um', MEWTWO.filter((id) => beatTop(st, id)).length, MEWTWO.length, null, D,
    [['Neesha', 'neesha'], ['Fergus', 'fergus'], ['Corey', 'corey'], ['Raymond', 'raymond']]);

  const ORANGE = ['tracey', 'drake', 'rudy'];
  add('Batalha', 'Ilhas Laranja', 'Vença Tracey, Drake e Rudy na maior dificuldade de cada um', ORANGE.filter((id) => beatTop(st, id)).length, ORANGE.length, null, D,
    [['Tracey', 'tracey'], ['Drake', 'drake'], ['Rudy', 'rudy']]);

  const ASH = ['ash', 'misty', 'brock', 'gary', 'tracey', 'oak'];
  add('Batalha', 'Ash e seus amigos', 'Vença Ash, Misty, Brock, Gary, Tracey e Professor Carvalho na maior dificuldade de cada um', ASH.filter((id) => beatTop(st, id)).length, ASH.length, null, D,
    [['Ash', 'ash'], ['Misty', 'misty'], ['Brock', 'brock'], ['Gary', 'gary'], ['Tracey', 'tracey'], ['Professor Carvalho', 'oak']]);

  const ROCKET = ['jessie_james', 'giovanni'];
  add('Batalha', 'Equipe Rocket', 'Vença Jessie & James e Giovanni na maior dificuldade de cada um', ROCKET.filter((id) => beatTop(st, id)).length, ROCKET.length, null, D,
    [['Jessie & James', 'jessie_james'], ['Giovanni', 'giovanni']]);

  const CAP = ['careca', 'caioshow', 'luquinhas'];
  add('Batalha', 'CAP', 'Vença Careca, Caioshow e Luquinhas ' + topWhere(CAP), CAP.filter((id) => beatTop(st, id)).length, CAP.length, null, D);

  // "à moda" de um treinador: vencer com 6 Pokémon que ele usa
  const nameOf = (n) => DATA.find((d) => d[0] === n)[1];
  STYLE_TEAMS.forEach((t) => { const [id, name, ids] = t; add('À moda', name,
    'Vença na ' + cupOrUp(styleMinCup(t)) + ' com ' + ids.slice(0, -1).map(nameOf).join(', ') + ' e ' + nameOf(ids[5]),
    (st.styleWins || {})[id] || 0, 1, null, styleMinCup(t) >= STYLE_MIN_CUP ? D : M); });

  const topGroup = (name, who, ids) => add('Líderes de Ginásio', name, 'Vença ' + who + ' ' + topWhere(ids), ids.filter((id) => beatTop(st, id)).length, ids.length, null, D);
  topGroup('Ginásios de Kanto', 'os 8 líderes de Kanto',
    GYMS.Kanto);
  topGroup('Ginásios de Johto', 'os 8 líderes de Johto',
    GYMS.Johto);
  topGroup('Elite 4: Kanto', 'Lorelei, Bruno, Agatha e Lance',
    ['lorelei', 'bruno', 'agatha', 'lance']);
  topGroup('Elite 4: Johto', 'Will, Koga, Bruno e Karen',
    ['will', 'koga', 'bruno', 'karen']);

  // modo Líder de Ginásio: o jogador defende o próprio ginásio (gymWins); o shiny é o prêmio de 100 vitórias com um tipo
  // nenhuma abaixo de Difícil: o modo só abre depois de vencer a Copa Diamante
  [[1, 'Líder estreante', D], [5, 'Ginásio respeitado', D], [50, 'Fortaleza', X], [100, 'Ginásio lendário', X], [300, 'Ginásio invencível', X]].forEach(([n, name, lvl]) =>
    add('Seu ginásio', name, 'Vença ' + n + (n === 1 ? ' desafio' : ' desafios') + ' como Líder de Ginásio', st.gymWins || 0, n, null, lvl));
  add('Seu ginásio', 'Que brilho é esse?', 'Obtenha 1 Pokémon shiny', shinyCount(), 1, null, X);

  CUPS.forEach((c, i) => add('Torneios', 'Campeão ' + shortCup(c), 'Vença a ' + c.name, won[i] ? 1 : 0, 1, null, [E, E, M, M, M, D, D, D][i]));
  // Defesa do título de Campeão Mundial: seguidas = sem perder o título (qualquer derrota zera, em qualquer copa)
  [[1, 'O cinturão fica', D], [3, 'Aqui não, desafiante', D], [5, 'Dono do trono', D], [10, 'Lenda invicta', X], [50, 'Dinastia', X]].forEach(([n, name, lvl]) =>
    add('Torneios', name, n === 1 ? 'Defenda o título de Campeão Mundial 1 vez' : 'Defenda o título de Campeão Mundial ' + n + ' vezes seguidas', st.bestDefenseStreak || 0, n, null, lvl));

  [[10, 'Abridor de pacotes', E], [50, 'Freguês', E], [100, 'Viciado em pacotes', M], [500, 'Cliente fiel', M], [1000, 'Mil pacotes', D], [5000, 'Fábrica de cartas', X], [10000, 'Magnata dos pacotes', X]].forEach(([n, name, lvl]) =>
    add('Loja', name, 'Abra ' + fmtGold(n) + ' pacotes', packsAll, n, null, lvl));
  add('Loja', 'Cliente Mestre', 'Abra um pacote Mestre', st.packs[3], 1, null, M);
  [[500, E], [1000, E], [50000, M], [100000, M], [500000, M], [1e6, M], [1e7, M], [1e8, D], [5e8, X]].forEach(([n, lvl]) =>
    add('Loja', 'Acumule ' + fmtGold(n), 'Tenha ' + fmtGold(n) + ' moedas ao mesmo tempo', peak, n, null, lvl));
  return L;
}
