import { DATA } from './species-data.js';

// Progresso salvo neste navegador (localStorage), o mesmo para todas as telas:
// gold, time, cartas tiradas dos pacotes e torneios. Uma tela avisa as outras pelo evento 'storage'.
const SAVE_KEY = 'put-prototipo-v1';
const START_GOLD = 20;
export function loadSave() {
  try { return JSON.parse(window.localStorage.getItem(SAVE_KEY) || '{}') || {}; } catch (e) { return {}; }
}
export function writeSave(patch) {
  const cur = loadSave();
  const next = Object.assign({}, cur, patch);
  // maior saldo de gold já alcançado (conquistas "acumule X moedas")
  if (typeof next.gold === 'number') next.stats = Object.assign({}, next.stats, { peakGold: Math.max((next.stats || {}).peakGold || 0, next.gold) });
  try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(next)); } catch (e) { /* sem localStorage: segue só na memória */ }
}
export function clearSave() {
  try { window.localStorage.removeItem(SAVE_KEY); } catch (e) { /* idem */ }
}
export function savedGold() {
  const g = loadSave().gold;
  return typeof g === 'number' ? g : START_GOLD;
}
// Cartas tiradas dos pacotes entram na coleção (posição 6 de cada raridade = tem a carta).
// Jogador novo começa sem nenhuma carta: a coleção é só o que sai dos pacotes.
const BASE_OWNED = DATA.map((d) => d[4].map(() => 0));
export function ownedNow(s, i, r) {
  const d = DATA[i];
  const k = d[0] + ':' + r;
  const own = s.own || {};
  if (k in own) return own[k] ? 1 : 0;
  const cards = s.cards || {};
  const scrapped = s.scrapped || {};
  return (BASE_OWNED[i][r] ? 1 : 0) + (cards[k] || 0) - (scrapped[k] || 0) > 0 ? 1 : 0;
}
// Só existe 1 carta por espécie, na maior raridade que você já tirou: c[6] = 1 só nessa raridade.
// (saves antigos com a mesma espécie em várias raridades ficam só com a mais alta)
function applySavedCards() {
  const s = loadSave();
  DATA.forEach((d, i) => {
    const top = [2, 1, 0].find((r) => ownedNow(s, i, r));
    d[4].forEach((c, r) => { c[6] = r === top ? 1 : 0; });
  });
}
// Raridade da sua carta dessa espécie (0 comum, 1 rara, 2 lendária), ou −1 se você não tem.
export function rarityOf(d) { return d ? [2, 1, 0].find((r) => d[4][r][6]) ?? -1 : -1; }
function setOwned(changes) { // changes: [[id, r, 1|0], ...]
  const own = Object.assign({}, loadSave().own);
  changes.forEach(([id, r, v]) => { own[id + ':' + r] = v; });
  writeSave({ own });
  applySavedCards();
}
applySavedCards();
// Carta tirada no pacote: entra na coleção se você não tem a espécie, ou substitui a sua se for de raridade maior.
// Na mesma raridade ou abaixo da sua, é repetida (vira essência).
export function addCards(list) {
  const best = {};
  list.forEach((c) => { if (!(c.id in best) || c.rarity > best[c.id]) best[c.id] = c.rarity; });
  const changes = [];
  Object.keys(best).forEach((k) => {
    const id = Number(k), d = DATA.find((x) => x[0] === id), old = rarityOf(d);
    if (best[k] <= old) return;
    if (old >= 0) changes.push([id, old, 0]);
    changes.push([id, best[k], 1]);
  });
  setOwned(changes);
}
// Estatísticas para a aba Conquistas: cada tela soma o que acontece nela.
export function savedStats() {
  const s = loadSave();
  // energyZeroed: quem já recebeu o prêmio de consolação zerou a energia antes de este contador existir
  return Object.assign({ energyZeroed: s.consolation ? 1 : 0, packs: [0, 0, 0, 0], goldSpent: 0, goldWon: 0, pulled: [0, 0, 0], battles: 0, wins: 0, losses: 0,
    titles: 0, streak: 0, bestStreak: 0, kos: 0, fainted: 0, crits: 0, supers: 0, flawless: 0, bestHit: 0, peakGold: 0, monoWins: {}, tierWins: {}, leaderWins: {}, trainerWins: {}, trainerCups: {}, styleWins: {}, monoTopWins: {}, finalsLost: 0, metapodDuels: 0, closeWins: 0, giantWins: 0 }, s.stats);
}
export function bumpStats(fn) {
  const s = savedStats();
  s.packs = s.packs.slice(); s.pulled = s.pulled.slice(); s.monoWins = Object.assign({}, s.monoWins);
  s.tierWins = Object.assign({}, s.tierWins); s.leaderWins = Object.assign({}, s.leaderWins); s.trainerWins = Object.assign({}, s.trainerWins); s.trainerCups = Object.assign({}, s.trainerCups);
  s.styleWins = Object.assign({}, s.styleWins); s.monoTopWins = Object.assign({}, s.monoTopWins);
  s.used = Object.assign({}, s.used);
  fn(s);
  writeSave({ stats: s });
}
// Essência (4.6): desfazer uma carta rende base da raridade × nº do nível que vem do OVR (bronze 1 … diamante 8).
const ESSENCE_BASE = [5, 25, 120];
export function essenceFor(d, r) { return ESSENCE_BASE[r] * d[4][r][5]; }
export function savedEssence() { return loadSave().essence || 0; }
// Aprimorar (4.3, só a parte de essência por enquanto): a carta sobe uma raridade (a anterior sai da coleção).
// Custo por nível da carta comum (bronze 1 … diamante 8): [comum → rara, rara → lendária].
// Bronze e prata baratos; do ouro para cima sobe rápido (o passo para lendária custa 6× o primeiro).
const UPGRADE_COST = [null, [150, 900], [300, 1800], [800, 4800], [1500, 9000], [3000, 18000], [5000, 30000], [8000, 48000], [12000, 72000]];
export function upgradeCost(d, r) { return r >= 2 ? 0 : UPGRADE_COST[d[4][0][5]][r]; }
export function upgradeCard(d, r) {
  const cost = upgradeCost(d, r);
  if (r >= 2 || !d[4][r][6] || d[4][r + 1][6] || savedEssence() < cost) return false;
  const s = loadSave();
  // se a carta estava no time, a posição passa a usar a versão aprimorada
  const team = Array.isArray(s.team) ? s.team.map((k) => (k && k.id === d[0] && k.rarity === r ? { id: k.id, rarity: r + 1 } : k)) : s.team;
  writeSave({ essence: savedEssence() - cost, team });
  setOwned([[d[0], r, 0], [d[0], r + 1, 1]]);
  bumpStats((st) => { st.upgrades = (st.upgrades || 0) + 1; }); // conquistas de aprimorar
  return true;
}
// Energia: cada batalha gasta 1; volta 1 a cada 10 min de tempo real, até 250 (0 a 250 em ~41h40).
export const ENERGY_MAX = 250;
export const ENERGY_MS = 10 * 60 * 1000; // 0 ao máximo em ~41h40
export function energyNow() {
  const e = loadSave().energy;
  const now = Date.now();
  if (!e || e.v >= ENERGY_MAX) return { v: e ? e.v : ENERGY_MAX, t: now, next: 0 }; // acima do máximo só pelo botão de debug
  const gained = Math.floor((now - e.t) / ENERGY_MS);
  const v = Math.min(ENERGY_MAX, e.v + gained);
  const t = e.t + gained * ENERGY_MS;
  return { v, t, next: v >= ENERGY_MAX ? 0 : ENERGY_MS - (now - t) };
}
export function spendEnergy() {
  const e = energyNow();
  if (e.v < 1) return false;
  writeSave({ energy: { v: e.v - 1, t: e.v >= ENERGY_MAX ? Date.now() : e.t } });
  return true;
}
export function onSaveChange(fn) {
  const handler = (e) => { if (e.key === SAVE_KEY || e.key === null) { applySavedCards(); fn(); } };
  window.addEventListener('storage', handler);
  // O evento 'storage' só chega de OUTRAS abas. Dentro do app as telas trocam sem
  // recarregar, e este módulo guarda a coleção lida quando carregou: ao abrir a tela,
  // relê o save para pegar o que outra tela gravou (ex.: cartas tiradas na Loja).
  applySavedCards(); fn();
  return () => window.removeEventListener('storage', handler);
}
const START_CUPS = { won: [false, false, false, false, false, false, false, false], active: [] }; // jogador novo: nenhuma copa
export function savedCups() {
  const c = loadSave().cups;
  const ok = c && Array.isArray(c.won) && Array.isArray(c.active) ? c : START_CUPS;
  return { won: ok.won, active: ok.active, next: Array.isArray(ok.next) ? ok.next : [] };
}
// Filtro do seletor de troca (classe e tipo): fica salvo neste navegador e vale em Meu Time e na antessala
const PICK_FILTER_KEY = 'put-filtro-troca';
export function loadPickFilter() {
  try { const f = JSON.parse(window.localStorage.getItem(PICK_FILTER_KEY) || '{}') || {}; return { tier: Number(f.tier) || 0, type: typeof f.type === 'string' ? f.type : '' }; } catch (e) { return { tier: 0, type: '' }; }
}
export function savePickFilter(patch) {
  const f = Object.assign(loadPickFilter(), patch);
  try { window.localStorage.setItem(PICK_FILTER_KEY, JSON.stringify(f)); } catch (e) { /* sem localStorage: vale só nesta visita */ }
}
