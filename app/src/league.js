// Liga: copas (seção 9.3), fases da campanha e classes de treinador (seção 9).
// Compartilhado entre as telas: Batalhar monta os adversários; Conquistas e os toasts usam as copas
// e em quais copas cada Líder de Ginásio aparece.
import { DATA } from './species-data.js';
import { FOE_ONLY, REPLACES } from './foe-only.js';

const BY_ID = {};
DATA.concat(FOE_ONLY).forEach((d) => { BY_ID[d[0]] = d; });

// Seção 9.3: torneios. cap = nível máximo das cartas (99 = livre); target = OVR médio dos adversários.
export const CUPS = [
  // maxOvr = OVR do time (média das 6 cartas) permitido: 1 abaixo do topo da classe da copa. cap = nível máximo das cartas dos adversários.
  // entry = inscrição (paga ao entrar, a partir da Prata). Campanha perfeita: 8 vitórias + título = 18× a vitória, inscrição = 2×.
  // foeUp = pontos a mais no alvo só na montagem do time adversário (compensa não repetir Pokémon); não muda quem aparece na copa.
  // essence = essência por vitória (só nas duas copas do topo; o Campeão Mundial ganha mais na Diamante).
  // spotlight[fase] = chance de a vaga ir para um treinador com nome que não alcança as fases seguintes (spotlightFor).
  // namedOnly = só treinadores com nome próprio (GENERIC fica de fora).
  { name: 'Copa Bronze', tier: 1, maxOvr: 28, cap: 2, target: 25, entry: 0, win: 1, title: 10 },
  { name: 'Copa Prata', tier: 2, maxOvr: 38, cap: 3, target: 35, entry: 10, win: 5, title: 50 },
  { name: 'Copa Ouro', tier: 3, maxOvr: 48, cap: 4, target: 45, entry: 100, win: 50, title: 500 },
  { name: 'Copa Esmeralda', tier: 4, maxOvr: 58, cap: 5, target: 55, entry: 1000, win: 500, title: 5000 },
  { name: 'Copa Safira', tier: 5, maxOvr: 68, cap: 6, target: 63, entry: 10000, win: 5000, title: 50000 },
  { name: 'Copa Rubi', tier: 6, maxOvr: 78, cap: 7, target: 70, entry: 100000, win: 50000, title: 500000 },
  { name: 'Copa Ametista', tier: 7, maxOvr: 88, cap: 99, target: 83, foeUp: 1, entry: 1000000, win: 500000, title: 5000000, essence: 100 },
  { name: 'Copa Diamante', tier: 8, maxOvr: 99, cap: 99, target: 93, foeUp: 2, entry: 10000000, win: 5000000, title: 50000000, essence: 150, namedOnly: true, spotlight: [0.8, 0.5, 0.12] }
];

export const PHASES = ['Rodada 1', 'Rodada 2', 'Rodada 3', '16 avos', 'Oitavas', 'Quartas', 'Semifinal', 'Final'];
export const LAST = PHASES.length - 1;
// a força dos adversários sobe a cada etapa: os primeiros ficam bem abaixo do limite da copa, a final e o chefe perto dele
export const PHASE_OFFSET = [-10, -8, -6, -4, -2, 0, 2, 4];

// Classes de treinador: cada uma com a lista de Pokémon que pode usar (números da Pokédex).
// sprite: reservado para o sprite de treinador da 4ª geração (ainda sem imagem).
export const TRAINER_CLASSES = [
  { id: "bugsy", name: "Bugsy", title: "Líder", sprite: null, pokemon: [10, 11, 12, 13, 14, 15, 46, 47, 48, 49, 71, 123, 127, 165, 166, 167, 168, 169, 193, 204, 205, 212, 213, 214] },
  { id: "fisherman", name: "Pescador", sprite: null, pokemon: [72, 73, 90, 91, 98, 99, 116, 117, 118, 119, 120, 121, 129, 130, 170, 171, 211, 223, 224] },
  { id: "sailor", name: "Marinheiro", sprite: null, pokemon: [7, 8, 9, 16, 17, 18, 54, 55, 60, 61, 62, 66, 67, 68, 79, 80, 86, 87, 90, 91, 102, 103, 116, 117, 134, 170, 171, 194, 195, 199, 211, 222, 223, 224, 226, 230] },
  { id: "falkner", name: "Falkner", title: "Líder", sprite: null, pokemon: [16, 17, 18, 21, 22, 42, 83, 84, 85, 142, 163, 164, 169, 178, 225, 227] },
  { id: "hiker", name: "Montanhista", sprite: null, pokemon: [27, 28, 31, 34, 41, 42, 50, 51, 56, 57, 66, 67, 68, 74, 75, 76, 95, 104, 105, 111, 112, 138, 139, 140, 141, 142, 185, 208, 218, 219, 246, 247, 248] },
  { id: "ruin_maniac", name: "Maníaco por Ruínas", sprite: null, pokemon: [41, 42, 74, 75, 76, 95, 111, 112, 138, 139, 140, 141, 142, 169, 185, 201, 218, 219] },
  { id: "black_belt", name: "Faixa Preta", sprite: null, pokemon: [56, 57, 62, 66, 67, 68, 106, 107, 236, 237] },
  { id: "swimmer", name: "Nadador", sprite: null, pokemon: [7, 8, 9, 60, 61, 62, 72, 73, 79, 80, 86, 87, 90, 91, 98, 99, 116, 117, 118, 119, 120, 121, 129, 130, 131, 134, 158, 159, 160, 170, 171, 183, 184, 194, 195, 211, 213, 223, 224, 226, 230] },
  { id: "breeder", name: "Criadora", sprite: null, pokemon: [1, 2, 3, 10, 11, 12, 37, 38, 39, 40, 43, 44, 45, 69, 70, 71, 77, 78, 108, 128, 133, 134, 135, 136, 161, 162, 163, 164, 172, 173, 174, 175, 176, 179, 180, 181, 183, 184, 190, 198, 206, 207, 209, 210, 216, 217, 225, 234, 235, 236, 238, 239, 240, 241] },
  { id: "scientist", name: "Cientista", sprite: null, pokemon: [81, 82, 88, 89, 100, 101, 109, 110, 125, 132, 135, 137, 138, 139, 140, 141, 201, 233] },
  { id: "beauty", name: "Donzela", sprite: null, pokemon: [25, 26, 29, 30, 31, 35, 36, 37, 38, 39, 40, 43, 44, 45, 77, 78, 113, 124, 131, 133, 134, 135, 136, 172, 173, 174, 175, 176, 179, 180, 181, 182, 183, 184, 187, 188, 189, 191, 192, 196, 197, 216, 217, 236, 238, 239, 240, 242] },
  { id: "rocket", name: "Recruta Rocket", sprite: null, pokemon: [13, 14, 15, 19, 20, 21, 22, 23, 24, 32, 33, 34, 46, 47, 48, 49, 52, 53, 56, 57, 69, 70, 71, 72, 73, 84, 85, 88, 89, 90, 91, 92, 93, 94, 96, 97, 100, 101, 109, 110, 111, 112, 125, 127, 167, 168, 169, 198, 209, 210, 215, 227, 228, 229] },
  { id: "youngster", name: "Pivete", sprite: null, pokemon: [1, 2, 3, 10, 11, 12, 16, 17, 18, 19, 20, 25, 26, 27, 28, 32, 33, 34, 52, 53, 66, 67, 68, 83, 104, 105, 133, 134, 135, 136, 161, 162, 163, 164, 172, 173, 174, 175, 183, 184, 190, 196, 197, 198, 203, 207, 209, 210, 216, 217, 235, 236, 238, 239, 240] },
  { id: "guitarist", name: "Guitarrista", sprite: null, pokemon: [21, 22, 25, 26, 27, 28, 90, 91, 100, 101, 125, 135, 158, 159, 160, 179, 180, 181, 198, 207] },
  { id: "fire_breather", name: "Malabarista do Fogo", sprite: null, pokemon: [4, 5, 6, 37, 38, 58, 59, 77, 78, 126, 218, 219] },
  { id: "skier", name: "Esquiadora", sprite: null, pokemon: [86, 87, 90, 91, 124, 131, 215, 220, 221, 225, 238] },
  { id: "channeler", name: "Médium", sprite: null, pokemon: [63, 64, 65, 79, 80, 92, 93, 94, 96, 97, 102, 103, 104, 105, 121, 122, 124, 177, 178, 198, 199, 200, 201, 202, 203] },
  { id: "gardener", name: "Jardineira", sprite: null, pokemon: [1, 2, 3, 43, 44, 45, 46, 47, 69, 70, 71, 102, 103, 114, 152, 153, 154, 182, 187, 188, 189, 191, 192] },
  { id: "beast_tamer", name: "Domador", title: "", sprite: null, pokemon: [22, 78, 115, 127, 128, 203, 210, 216, 217, 232, 234] },
  { id: "farmer", name: "Fazendeiro", title: "", sprite: null, pokemon: [13, 14, 15, 43, 44, 45, 69, 70, 71, 77, 78, 83, 84, 85, 127, 128, 179, 180, 181, 182, 191, 192, 242] },
  { id: "brock", name: "Brock", title: "Líder", sprite: null, pokemon: [37, 38, 41, 42, 74, 75, 76, 95, 111, 112, 169, 185, 204, 205, 208, 248] },
  { id: "misty", name: "Misty", title: "Líder", sprite: null, pokemon: [54, 55, 60, 61, 62, 116, 117, 118, 119, 120, 121, 130, 131, 134, 175, 176, 183, 184, 186, 222, 230] },
  { id: "lt_surge", name: "Lt. Surge", title: "Líder", sprite: null, pokemon: [20, 21, 22, 26, 68, 81, 82, 100, 101, 125, 135, 171, 179, 180, 181] },
  { id: "erika", name: "Erika", title: "Líder", sprite: null, pokemon: [1, 2, 3, 35, 36, 43, 44, 45, 46, 47, 69, 70, 71, 102, 103, 114, 173, 182, 187, 188, 189, 191, 192] },
  { id: "koga", name: "Koga", title: "Líder", sprite: null, pokemon: [15, 24, 30, 31, 33, 34, 41, 42, 48, 49, 73, 88, 89, 100, 109, 110, 123, 168, 169, 205] },
  { id: "sabrina", name: "Sabrina", title: "Líder", sprite: null, pokemon: [49, 55, 63, 64, 65, 80, 93, 96, 97, 122, 124, 196, 199, 202] },
  { id: "blaine", name: "Blaine", title: "Líder", sprite: null, pokemon: [37, 38, 58, 59, 77, 78, 84, 85, 111, 112, 126, 136, 157, 218, 219] },
  { id: "giovanni", name: "Giovanni", title: "Líder", sprite: null, pokemon: [31, 33, 34, 51, 53, 67, 68, 76, 91, 99, 111, 112, 115, 128, 150] },
  { id: "whitney", name: "Whitney", title: "Líder", sprite: null, pokemon: [30, 31, 35, 36, 39, 40, 53, 108, 113, 115, 122, 161, 162, 173, 174, 175, 176, 183, 184, 203, 209, 210, 216, 217, 241, 242] },
  { id: "jasmine", name: "Jasmine", title: "Líder", sprite: null, pokemon: [81, 82, 181, 205, 208, 212, 227] },
  { id: "pryce", name: "Pryce", title: "Líder", sprite: null, pokemon: [86, 87, 91, 124, 131, 199, 215, 220, 221, 225] },
  { id: "clair", name: "Clair", title: "Líder", sprite: null, pokemon: [9, 117, 124, 130, 147, 148, 149, 226, 230] },
  { id: "chuck", name: "Chuck", title: "Líder", sprite: null, pokemon: [57, 62, 67, 68, 106, 107, 112, 128, 210, 232, 237] },
  { id: "morty", name: "Morty", title: "Líder", sprite: null, pokemon: [37, 38, 92, 93, 94, 96, 97, 104, 105, 163, 164, 198, 200] },
  { id: "lorelei", name: "Lorelei", title: "Elite 4", sprite: null, pokemon: [80, 87, 91, 121, 124, 131, 134, 199, 221] },
  { id: "bruno", name: "Bruno", title: "Elite 4", sprite: null, pokemon: [57, 67, 68, 76, 95, 106, 107, 112, 208, 237] },
  { id: "agatha", name: "Agatha", title: "Elite 4", sprite: null, pokemon: [24, 42, 45, 65, 93, 94, 105, 110, 200] },
  // 10130 = Gyarados Vermelho (foe-only.js), exclusivo do Lance
  { id: "lance", name: "Lance", title: "Elite 4", sprite: null, pokemon: [6, 117, 10130, 142, 148, 149, 230, 248] },
  { id: "will", name: "Will", title: "Elite 4", sprite: null, pokemon: [64, 65, 80, 103, 124, 178, 199] },
  { id: "karen", name: "Karen", title: "Elite 4", sprite: null, pokemon: [45, 78, 94, 197, 198, 215, 229, 248] },
  // 10025 = Pikachu do Ash (foe-only.js), exclusivo dele
  { id: "ash", name: "Ash Ketchum", title: "", sprite: null, pokemon: [1, 4, 5, 6, 7, 10, 11, 12, 17, 18, 25, 56, 57, 89, 99, 128, 131, 143, 152, 153, 155, 158, 164, 214, 231, 246, 10025] },
  { id: "gary", name: "Gary Carvalho", title: "", sprite: null, pokemon: [9, 22, 31, 34, 59, 65, 76, 85, 126, 197, 212, 227, 229] },
  { id: "oak", name: "Professor Carvalho", title: "", sprite: null, pokemon: [1, 4, 7, 16, 19, 25, 133, 152, 155, 158, 161, 163] },
  { id: "tracey", name: "Tracey", title: "", sprite: null, pokemon: [1, 48, 49, 85, 123, 161, 162, 179, 180, 181, 183, 213, 218, 219, 235] },
  { id: "jessie_james", name: "Jessie & James", title: "", sprite: null, pokemon: [23, 24, 52, 71, 108, 109, 110, 202] },
  { id: "raymond", name: "Raymond", title: "", sprite: null, pokemon: [49, 68, 76, 96, 127, 232] },
  { id: "corey", name: "Corey", title: "", sprite: null, pokemon: [3, 18, 28, 106, 111, 123] },
  { id: "neesha", name: "Neesha", title: "", sprite: null, pokemon: [9, 38, 40, 45, 78, 87] },
  { id: "fergus", name: "Fergus", title: "", sprite: null, pokemon: [31, 55, 73, 117, 130, 134] },
  { id: "jake", name: "Jake", title: "", sprite: null, pokemon: [65, 68, 94, 97, 103, 110] },
  { id: "drake", name: "Drake", title: "", sprite: null, pokemon: [3, 94, 95, 125, 132, 149] },
  { id: "rudy", name: "Rudy", title: "", sprite: null, pokemon: [18, 38, 49, 65, 76, 103, 107, 112, 121, 125] },
  { id: "richie", name: "Richie", title: "", sprite: null, pokemon: [5, 12, 21, 25, 72, 77, 133, 247] },
  { id: "vincent", name: "Vincent", title: "", sprite: null, pokemon: [55, 61, 82, 154, 184, 193, 195] },
  // 257 = Blaziken (foe-only.js), exclusivo do Harrison
  { id: "harrison", name: "Harrison", title: "", sprite: null, pokemon: [97, 208, 215, 229, 241, 257] },
  // Eevee e as cinco evoluções
  { id: "kimono_girl", name: "Kimono Girl", title: "", sprite: null, pokemon: [133, 134, 135, 136, 196, 197] },
  { id: "potro", name: "Potro", title: "", sprite: null, pokemon: [6, 9, 59, 62, 68, 76] },
  { id: "garra", name: "Garra", title: "", sprite: null, pokemon: [6, 55, 95, 123, 126, 135] },
  { id: "careca", name: "Careca", title: "", sprite: null, pokemon: [38, 59, 94, 106, 123, 125, 130, 141, 144, 197, 212, 215, 229, 230] },
  { id: "mureta", name: "Mureta", title: "", sprite: null, pokemon: [34, 59, 94, 130, 141, 144, 149] },
  { id: "borracha", name: "Borracha", title: "", sprite: null, pokemon: [18, 57, 65, 105, 115, 126, 212, 245] },
  { id: "luquinhas", name: "Luquinhas", title: "", sprite: null, pokemon: [65, 143, 131, 149, 248, 212, 250] },
  { id: "caioshow", name: "Caioshow", title: "", sprite: null, pokemon: [6, 149, 130, 18, 94, 65, 248, 150, 59, 131, 126, 123, 128] }
];

// Cartas que a classe pode usar dentro do nível máximo (cap) da copa.
export function classPool(cls, cap) {
  const pool = [];
  cls.pokemon.forEach((id) => { const d = BY_ID[id]; if (d) d[4].forEach((c, r) => { if (c[5] <= cap) pool.push({ id, rarity: r, ovr: c[4] }); }); });
  // forma especial disponível: a espécie normal sai (o Ash não leva dois Pikachu)
  const out = pool.map((k) => REPLACES[k.id]).filter(Boolean);
  return out.length ? pool.filter((k) => !out.includes(k.id)) : pool;
}
const avgOf = (list) => list.reduce((n, x) => n + x, 0) / list.length;

/**
 * Distância da classe até o OVR alvo numa copa: 0 = monta 6 espécies diferentes perto do alvo sem
 * repetir Pokémon (até 3 abaixo ou 1 acima); 999 = nem tem 6 espécies dentro do nível máximo.
 */
export function classGap(cls, cap, target) {
  const lo = {}, hi = {};
  classPool(cls, cap).forEach((k) => { lo[k.id] = Math.min(lo[k.id] ?? 999, k.ovr); hi[k.id] = Math.max(hi[k.id] ?? 0, k.ovr); });
  const top = Object.values(hi).sort((x, y) => y - x).slice(0, 6);
  const bottom = Object.values(lo).sort((x, y) => x - y).slice(0, 6);
  if (top.length < 6) return 999;
  return Math.max(0, target - 3 - avgOf(top), avgOf(bottom) - (target + 1));
}

// Treinadores sem nome próprio (Pescador, Nadador…).
export const GENERIC = ['fisherman', 'sailor', 'hiker', 'ruin_maniac', 'black_belt', 'swimmer', 'breeder', 'scientist', 'beauty', 'rocket',
  'youngster', 'guitarist', 'fire_breather', 'skier', 'channeler', 'gardener', 'beast_tamer', 'farmer'];
// Treinadores que podem entrar numa copa.
export const entrants = (cup) => (cup.namedOnly ? TRAINER_CLASSES.filter((c) => !GENERIC.includes(c.id)) : TRAINER_CLASSES);
const SPOTLIGHT = {};
/**
 * Treinadores com nome que têm nesta fase a última chance de aparecer na copa: o time deles não alcança o alvo das
 * fases seguintes. Sem a prioridade (cup.spotlight), Lt. Surge e outros viriam em só 2% das campanhas da Copa Diamante.
 */
export function spotlightFor(cup, phase) {
  const key = cup.tier + ':' + phase;
  const reaches = (c, p) => classGap(c, cup.cap, cup.target + PHASE_OFFSET[p]) === 0;
  return SPOTLIGHT[key] || (SPOTLIGHT[key] = TRAINER_CLASSES.filter((c) => !GENERIC.includes(c.id) && reaches(c, phase)
    && !PHASES.some((n, p) => p > phase && reaches(c, p))));
}

// Líderes de Ginásio e as "dificuldades" de cada um: as copas (índices em CUPS) em que ele pode
// aparecer, isto é, em que monta um time perto do alvo de pelo menos uma fase.
export function cupsOf(c) {
  return CUPS.map((cup, i) => i).filter((i) => entrants(CUPS[i]).includes(c) && PHASE_OFFSET.some((o) => classGap(c, CUPS[i].cap, CUPS[i].target + o) === 0));
}
export const LEADERS = TRAINER_CLASSES.filter((c) => c.title === 'Líder').map((c) => ({ id: c.id, name: c.name, cups: cupsOf(c) }));
// Maior dificuldade de cada treinador: a copa mais alta em que ele aparece (índice em CUPS).
export const TOP_CUP = {};
TRAINER_CLASSES.forEach((c) => { const cups = cupsOf(c); if (cups.length) TOP_CUP[c.id] = cups[cups.length - 1]; });

// Rival: o treinador que mais venceu o jogador. losses = stats.trainerLosses ({ id: derrotas }), com quem venceu
// por último no fim da lista; no empate, fica o mais recente.
export function rivalOf(losses) {
  let best = null;
  Object.entries(losses || {}).forEach(([id, n]) => {
    const c = TRAINER_CLASSES.find((x) => x.id === id);
    if (c && n > 0 && (!best || n >= best.losses)) best = { id, name: c.name, losses: n };
  });
  return best;
}
