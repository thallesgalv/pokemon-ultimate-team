// Modo Líder de Ginásio (tela Batalhar): o jogador defende o ginásio com 6 Pokémon que compartilham um tipo.
// Cada desafio sorteia um OVR máximo; o desafiante tem time aleatório perto desse OVR, com pelo menos
// GYM_COUNTERS Pokémon com vantagem contra o tipo do ginásio.
import { DATA } from './species-data.js';

export const GYM_MIN_OVR = 40;
export const GYM_MAX_OVR = 95;
export const GYM_COUNTERS = 2;
const SPREAD = 8; // distância de cada Pokémon do desafiante até o OVR sorteado

const BY_ID = {};
DATA.forEach((d) => { BY_ID[d[0]] = d; });
const typesOf = (id) => BY_ID[id][2].split('/');

// Tipos que todas as cartas da lista têm em comum (vazio = nenhum).
export function sharedTypes(cards) {
  if (!cards.length) return [];
  return typesOf(cards[0].id).filter((t) => cards.every((k) => typesOf(k.id).includes(t)));
}

/**
 * Faixa de OVR sorteável para uma coleção [{ id, ovr }]: do time de um tipo só mais fraco ao mais forte
 * que dá para montar, dentro de GYM_MIN_OVR–GYM_MAX_OVR. Assim o desafio sorteado é sempre possível.
 * any = false quando nenhum tipo tem 6 cartas.
 */
export function gymRange(collection) {
  const byType = {};
  collection.forEach((k) => typesOf(k.id).forEach((t) => { (byType[t] = byType[t] || []).push(k.ovr); }));
  const full = Object.values(byType).filter((l) => l.length >= 6).map((l) => l.sort((a, b) => a - b));
  if (!full.length) return { lo: GYM_MIN_OVR, hi: GYM_MAX_OVR, any: false };
  const avg = (l) => Math.round(l.reduce((n, x) => n + x, 0) / 6);
  const lo = Math.max(GYM_MIN_OVR, Math.min(...full.map((l) => avg(l.slice(0, 6)))));
  const hi = Math.max(lo, Math.min(GYM_MAX_OVR, Math.max(...full.map((l) => avg(l.slice(-6))))));
  return { lo, hi, any: true };
}
export function drawGymCap({ lo, hi }, rnd = Math.random) { return lo + Math.floor(rnd() * (hi - lo + 1)); }

// OVR do desafiante: um pouco abaixo do limite do jogador, que já joga preso a um tipo só. A folga cresce com o
// limite: perto do topo sobram os lendários do lado dele. Calibrado para o jogador vencer 42% ou mais em cada limite.
const HANDICAP = [[83, 9], [80, 7], [70, 5], [0, 3]]; // [a partir deste limite, pontos a menos]
export const foeOvrFor = (cap) => cap - HANDICAP.find(([from]) => cap >= from)[1];

// Tem um golpe super efetivo contra o tipo do ginásio (types = tipos em comum do time do jogador).
export const isCounter = (id, types, eff) => typesOf(id).some((t) => eff(t, types) >= 2);

function sample(list, n, rnd) {
  const pool = list.slice(), out = [];
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  return out;
}

// eff(tipo do golpe, tipos do defensor) = multiplicador, o mesmo da batalha
export function buildChallenger(target, types, eff, rnd = Math.random) {
  // cada espécie na raridade mais perto do alvo; o sorteio usa só as próximas dele (no mínimo 6 opções)
  const all = DATA.map((d) => d[4].map((c, rarity) => ({ id: d[0], rarity, ovr: c[4] }))
    .reduce((a, b) => (Math.abs(b.ovr - target) < Math.abs(a.ovr - target) ? b : a)));
  const near = (list, goal) => list.slice().sort((a, b) => Math.abs(a.ovr - goal) - Math.abs(b.ovr - goal))
    .filter((k, i) => i < 6 || Math.abs(k.ovr - goal) <= SPREAD);
  const counters = near(all.filter((k) => isCounter(k.id, types, eff)), target);
  let best = null;
  for (let i = 0; i < 300; i++) {
    const a = sample(counters, GYM_COUNTERS, rnd);
    // os outros compensam o que os de vantagem ficaram acima ou abaixo do alvo
    const goal = (6 * target - a.reduce((n, k) => n + k.ovr, 0)) / (6 - a.length);
    const team = a.concat(sample(near(all.filter((k) => !a.includes(k)), goal), 6 - a.length, rnd));
    const avg = team.reduce((n, k) => n + k.ovr, 0) / 6;
    const gap = Math.abs(avg - target);
    if (!best || gap < best.gap) best = { team, avg, gap };
    if (gap < 0.5) break;
  }
  return {
    team: best.team.sort((a, b) => a.ovr - b.ovr).map(({ id, rarity }) => ({ id, rarity })), // o mais forte entra por último
    ovr: Math.round(best.avg)
  };
}
