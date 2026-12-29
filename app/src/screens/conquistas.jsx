// Gerado a partir de Conquistas.dc.html (protótipo). Lógica original preservada.
/* eslint-disable */
import React from 'react';
import { DCLogic, S } from '../dc.js';
import { DATA } from '../species-data.js';
import { CardFx, tintFor } from '../cardfx.jsx';
import { CUPS, rivalOf } from '../league.js';
import { mugshotOf } from '../mugshots.js';
import { trainerSpriteOf } from '../trainer-sprites.js';
import { AVATARS, avatarOf, avatarSrc } from '../avatars.js';
import { achievementsFor, luckLabel, tierGlow, tierGrad, TIER_TEXT_CSS, trainerLevel } from '../luck.js';
import { isLite, setLite } from '../lite.js';
import { SHINY_CSS, shinyCls, shinyCount, shinyName } from '../shiny.js';
import { achList, ACH_LEVELS, BADGES, GYMS, beatTop } from '../achievements.js';

const CSS = "\n.card-shine{position:absolute;inset:0;border-radius:4px;pointer-events:none;z-index:5;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 47%,rgba(255,229,138,.25) 52%,transparent 64%);background-size:250% 100%;background-repeat:no-repeat;mix-blend-mode:screen;animation:card-shine 2.8s ease-in-out infinite}@keyframes card-shine{from{background-position:130% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion: reduce){.card-shine{animation:none;background-position:50% 0;opacity:.5}}\nbody{margin:0;background:#0B0D12}\na{color:#A4A9B6}a:hover{color:#F2F3F5}\nbutton{font-family:inherit}\n.spr{background-image:url(assets/sprites.png?v=254);background-size:1040px 8000px;background-repeat:no-repeat;image-rendering:pixelated}\n.scroll::-webkit-scrollbar{display:none}\n.bar-fill{animation:barfill 1s cubic-bezier(.2,.8,.2,1) both}\n@keyframes barfill{from{width:0}}\n.frame-rare,.frame-leg{position:absolute;box-sizing:border-box;border-radius:7px;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.frame-rare::before,.frame-leg::before{content:'';position:absolute;left:50%;top:50%;width:440px;height:440px;margin:-220px 0 0 -220px;animation:frame-spin linear infinite}\n/* rara: contorno prateado com dois feixes brancos largos dando a volta */\n.frame-rare{inset:-3px;padding:4px}\n.frame-rare::before{background:conic-gradient(#8C96AA 0deg,#8C96AA 95deg,#fff 150deg,#DDE6FF 175deg,#8C96AA 215deg,#8C96AA 275deg,#fff 330deg,#DDE6FF 355deg,#8C96AA 360deg);animation-duration:1.4s}\n/* lendária: arco-íris dourado girando + glow pulsando por fora */\n.frame-leg{inset:-4px;padding:4px}\n.frame-leg::before{background:conic-gradient(#FFD45C,#FF8A3D,#FFF3B0,#B57EDC,#7EE2FF,#FFF3B0,#FFD45C);animation-duration:1.8s}\n.glow-leg{position:absolute;inset:-4px;border-radius:8px;pointer-events:none;animation:leg-glow 1.2s ease-in-out infinite alternate}\n@keyframes frame-spin{to{transform:rotate(360deg)}}\n@keyframes leg-glow{from{box-shadow:0 0 8px 2px rgba(255,212,92,.45)}to{box-shadow:0 0 26px 8px rgba(255,212,92,.9)}}\n.ach-toast{animation:ach-in .55s cubic-bezier(.2,1.35,.4,1) both}@keyframes ach-in{from{transform:translateY(-140%) scale(.92);opacity:0}to{transform:none;opacity:1}}.ach-toast>svg{animation:ach-cup .6s .3s cubic-bezier(.2,1.4,.4,1) both}@keyframes ach-cup{0%{transform:scale(0) rotate(-35deg)}70%{transform:scale(1.25) rotate(10deg)}100%{transform:none}}.ach-toast.ach-out{animation:ach-out .35s ease-in both}@keyframes ach-out{from{transform:none;opacity:1}to{transform:translateY(-140%) scale(.95);opacity:0}}@media (prefers-reduced-motion: reduce){.ach-toast,.ach-toast>svg,.ach-toast.ach-out{animation:none}}\n";


// Progresso salvo neste navegador (localStorage), o mesmo para todas as telas:
// gold, time, cartas tiradas dos pacotes e torneios. Uma tela avisa as outras pelo evento 'storage'.
const SAVE_KEY = 'put-prototipo-v1';
const START_GOLD = 20;
function loadSave() {
  try { return JSON.parse(window.localStorage.getItem(SAVE_KEY) || '{}') || {}; } catch (e) { return {}; }
}
function writeSave(patch) {
  const cur = loadSave();
  const next = Object.assign({}, cur, patch);
  // maior saldo de gold já alcançado (conquistas "acumule X moedas")
  if (typeof next.gold === 'number') next.stats = Object.assign({}, next.stats, { peakGold: Math.max((next.stats || {}).peakGold || 0, next.gold) });
  try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(next)); } catch (e) { /* sem localStorage: segue só na memória */ }
}
function clearSave() {
  try { window.localStorage.removeItem(SAVE_KEY); } catch (e) { /* idem */ }
}
function savedGold() {
  const g = loadSave().gold;
  return typeof g === 'number' ? g : START_GOLD;
}
// Cartas tiradas dos pacotes entram na coleção (posição 6 de cada raridade = tem a carta).
// Jogador novo começa sem nenhuma carta: a coleção é só o que sai dos pacotes.
const BASE_OWNED = DATA.map((d) => d[4].map(() => 0));
function ownedNow(s, i, r) {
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
function rarityOf(d) { return d ? [2, 1, 0].find((r) => d[4][r][6]) ?? -1 : -1; }
function setOwned(changes) { // changes: [[id, r, 1|0], ...]
  const own = Object.assign({}, loadSave().own);
  changes.forEach(([id, r, v]) => { own[id + ':' + r] = v; });
  writeSave({ own });
  applySavedCards();
}
applySavedCards();
// Carta tirada no pacote: entra na coleção se você não tem a espécie, ou substitui a sua se for de raridade maior.
// Na mesma raridade ou abaixo da sua, é repetida (vira essência).
function hasCard(id, r) { return rarityOf(DATA.find((x) => x[0] === id)) >= r; }
function addCards(list) {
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
function savedStats() {
  return Object.assign({ packs: [0, 0, 0, 0], goldSpent: 0, goldWon: 0, pulled: [0, 0, 0], battles: 0, wins: 0, losses: 0,
    titles: 0, streak: 0, bestStreak: 0, kos: 0, fainted: 0, crits: 0, supers: 0, flawless: 0, bestHit: 0, peakGold: 0, monoWins: {} }, loadSave().stats);
}
function bumpStats(fn) {
  const s = savedStats();
  s.packs = s.packs.slice(); s.pulled = s.pulled.slice(); s.monoWins = Object.assign({}, s.monoWins);
  fn(s);
  writeSave({ stats: s });
}
// Essência (4.6): desfazer uma carta rende base da raridade × nº do nível que vem do OVR (bronze 1 … diamante 8).
const ESSENCE_BASE = [5, 25, 120];
function essenceFor(d, r) { return ESSENCE_BASE[r] * d[4][r][5]; }
function savedEssence() { return loadSave().essence || 0; }
function scrapCard(d, r) {
  const gain = essenceFor(d, r);
  writeSave({ essence: savedEssence() + gain });
  setOwned([[d[0], r, 0]]);
  return gain;
}
// Aprimorar (4.3, só a parte de essência por enquanto): a carta sobe uma raridade (a anterior sai da coleção).
// Custo por nível da carta comum (bronze 1 … diamante 8): [comum → rara, rara → lendária].
// Bronze e prata baratos; do ouro para cima sobe rápido (o passo para lendária custa 6× o primeiro).
const UPGRADE_COST = [null, [150, 900], [300, 1800], [800, 4800], [1500, 9000], [3000, 18000], [5000, 30000], [8000, 48000], [12000, 72000]];
function upgradeCost(d, r) { return r >= 2 ? 0 : UPGRADE_COST[d[4][0][5]][r]; }
function upgradeCard(d, r) {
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
const ENERGY_MAX = 250;
const ENERGY_MS = 10 * 60 * 1000; // 0 ao máximo em ~41h40
function energyNow() {
  const e = loadSave().energy;
  const now = Date.now();
  if (!e || e.v >= ENERGY_MAX) return { v: e ? Math.min(e.v, ENERGY_MAX) : ENERGY_MAX, t: now, next: 0 };
  const gained = Math.floor((now - e.t) / ENERGY_MS);
  const v = Math.min(ENERGY_MAX, e.v + gained);
  const t = e.t + gained * ENERGY_MS;
  return { v, t, next: v >= ENERGY_MAX ? 0 : ENERGY_MS - (now - t) };
}
function spendEnergy() {
  const e = energyNow();
  if (e.v < 1) return false;
  writeSave({ energy: { v: e.v - 1, t: e.v >= ENERGY_MAX ? Date.now() : e.t } });
  return true;
}
function onSaveChange(fn) {
  const handler = (e) => { if (e.key === SAVE_KEY || e.key === null) { applySavedCards(); fn(); } };
  window.addEventListener('storage', handler);
  // O evento 'storage' só chega de OUTRAS abas. Dentro do app as telas trocam sem
  // recarregar, e este módulo guarda a coleção lida quando carregou: ao abrir a tela,
  // relê o save para pegar o que outra tela gravou (ex.: cartas tiradas na Loja).
  applySavedCards(); fn();
  return () => window.removeEventListener('storage', handler);
}
const RARITIES = [{ name: 'Comum' }, { name: 'Rara' }, { name: 'Lendária' }];
const TIERS = [null,
  { name: 'Bronze', color: '#C98A4B' }, { name: 'Prata', color: '#C0C0C0' }, { name: 'Ouro', color: '#FFD700' },
  { name: 'Esmeralda', color: '#2ECC71' }, { name: 'Safira', color: '#2E6DEB' }, { name: 'Rubi', color: '#E8283E' },
  { name: 'Ametista', color: '#F72BB0' }, { name: 'Diamante', color: '#B9F2FF' }];
// Forma do selo de OVR por nível: o nº de lados sobe com o nível (bronze = círculo, prata = 3 … diamante = 9).
const SHAPES = [null, {"clip": "circle(45.4% at 50% 50%)", "pad": 0, "name": "Círculo"}, {"clip": "polygon(50.0% 0.0%, 100.0% 100.0%, 0.0% 100.0%)", "pad": 9, "name": "Triângulo"}, {"clip": "polygon(90.3% 9.7%, 90.3% 90.3%, 9.7% 90.3%, 9.7% 9.7%)", "pad": 0, "name": "Quadrado"}, {"clip": "polygon(50.0% 1.5%, 98.5% 38.6%, 80.0% 98.5%, 20.0% 98.5%, 1.5% 38.6%)", "pad": 2, "name": "Pentágono"}, {"clip": "polygon(73.3% 3.4%, 96.6% 50.0%, 73.3% 96.6%, 26.7% 96.6%, 3.4% 50.0%, 26.7% 3.4%)", "pad": 0, "name": "Hexágono"}, {"clip": "polygon(50.0% 3.1%, 87.6% 21.7%, 96.8% 63.4%, 70.9% 96.8%, 29.1% 96.8%, 3.1% 63.4%, 12.4% 21.7%)", "pad": 0, "name": "Heptágono"}, {"clip": "polygon(68.3% 5.8%, 94.2% 31.7%, 94.2% 68.3%, 68.3% 94.2%, 31.7% 94.2%, 5.8% 68.3%, 5.8% 31.7%, 31.7% 5.8%)", "pad": 0, "name": "Octógono"}, {"clip": "polygon(50.0% 3.8%, 80.2% 14.9%, 96.2% 43.2%, 90.7% 75.3%, 66.1% 96.2%, 33.9% 96.2%, 9.3% 75.3%, 3.8% 43.2%, 19.8% 14.9%)", "pad": 0, "name": "Eneágono"}]; // formas encolhidas para ter o mesmo peso visual (o triângulo usa a caixa inteira)
// Descrição de conquista em pedaços: { text } ou { label, tail, color, clip, cup }, com o ícone da copa mais alta do treinador depois do nome.
function descParts(desc, who) {
  const out = [];
  let rest = desc;
  (who || []).forEach(([label, cup]) => {
    const i = rest.indexOf(label);
    if (i < 0) return;
    if (i) out.push({ text: rest.slice(0, i) });
    rest = rest.slice(i + label.length);
    const tail = rest[0] === ',' ? ',' : '';
    rest = rest.slice(tail.length);
    out.push({ label, tail, color: TIERS[cup + 1].color, clip: SHAPES[cup + 1].clip, cup: 'Copa ' + TIERS[cup + 1].name });
  });
  if (rest) out.push({ text: rest });
  return out;
}
// Ícone de cada raridade: Poké Ball, Ultra Ball, Master Ball.
function ballSvg(top, extra) {
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'>" +
    "<circle cx='10' cy='10' r='9' fill='#fff'/><path d='M1 10a9 9 0 0 1 18 0z' fill='" + top + "'/>" + extra +
    "<circle cx='10' cy='10' r='9' fill='none' stroke='#111' stroke-width='1.4'/>" +
    "<path d='M1 10h6M13 10h6' stroke='#111' stroke-width='1.6'/>" +
    "<circle cx='10' cy='10' r='2.6' fill='#fff' stroke='#111' stroke-width='1.4'/></svg>";
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
const BALLS = [
  ballSvg('#E3350D', ''),
  ballSvg('#26272B', "<path d='M5.6 3.6v4.6M14.4 3.6v4.6' stroke='#F5C518' stroke-width='2.4' stroke-linecap='round'/>"),
  ballSvg('#7B3FA0', "<circle cx='5.4' cy='6.4' r='1.6' fill='#E86AA6'/><circle cx='14.6' cy='6.4' r='1.6' fill='#E86AA6'/><path d='M7.6 7.8V4.6l2.4 2 2.4-2v3.2' stroke='#fff' stroke-width='1.1' fill='none' stroke-linejoin='round'/>")
];
// Seção 8.6: tabela de tipos corrigida (Gen 2+), com os 17 tipos da Gen 2. Imunidade (×0) não causa dano (8.4).
const TYPE_KEYS = ['normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel'];
const TYPE_INFO = {
  normal: ['Normal', '#A8A77A'], fire: ['Fogo', '#EE8130'], water: ['Água', '#6390F0'], grass: ['Grama', '#7AC74C'],
  electric: ['Elétrico', '#F7D02C'], ice: ['Gelo', '#96D9D6'], fighting: ['Lutador', '#C22E28'], poison: ['Venenoso', '#A33EA1'],
  ground: ['Terra', '#E2BF65'], flying: ['Voador', '#A98FF3'], psychic: ['Psíquico', '#F95587'], bug: ['Inseto', '#A6B91A'],
  rock: ['Pedra', '#B6A136'], ghost: ['Fantasma', '#735797'], dragon: ['Dragão', '#6F35FC'],
  dark: ['Sombrio', '#705746'], steel: ['Aço', '#B7B7CE']
};
const CHART = {
  normal: { rock: 0.5, ghost: 0, steel: 0.5 },
  fire: { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  grass: { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  electric: { water: 2, grass: 0.5, electric: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  ice: { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2 },
  poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0 },
  ground: { fire: 2, grass: 0.5, electric: 2, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying: { grass: 2, electric: 0.5, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug: { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5 },
  rock: { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost: { normal: 0, psychic: 2, ghost: 2, dark: 0.5, steel: 0.5 },
  dragon: { dragon: 2, steel: 0.5 },
  dark: { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, steel: 0.5 },
  steel: { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5 }
};
// imunidade (×0) zera o dano, também contra um Pokémon de dois tipos
function eff(atk, defTypes) {
  return defTypes.reduce((m, d) => { const v = CHART[atk][d]; return m * (v === undefined ? 1 : v); }, 1);
}
const COLS = 13;
const BY_ID = {};
DATA.forEach((d) => { BY_ID[d[0]] = d; });
// Coleção simulada: as cartas que o jogador tem (uma por espécie e raridade obtida).
const ovrOf = (k) => BY_ID[k.id][4][k.rarity][4];
let COLLECTION = buildCollection();
function buildCollection() {
  const list = [];
  DATA.forEach((d) => d[4].forEach((c, r) => { if (c[6]) list.push({ id: d[0], rarity: r }); }));
  return list.sort((a, b) => ovrOf(b) - ovrOf(a) || a.id - b.id);
}
// Time inicial: vazio. Só o jogador monta e muda o time (nada entra sozinho).
function defaultTeam() {
  return [null, null, null, null, null, null];
}
// Time salvo (só cartas que ainda estão na coleção); sem save, o time inicial.
function savedTeam() {
  const t = loadSave().team;
  if (!Array.isArray(t) || t.length !== 6) return defaultTeam();
  // a posição segue a espécie: se a carta subiu de raridade, o time já usa a nova
  return t.map((k) => (k && rarityOf(BY_ID[k.id]) >= 0 ? { id: k.id, rarity: rarityOf(BY_ID[k.id]) } : null));
}
// Gold em notação curta: k = mil, kk = milhão, b = bilhão (6.2)
function fmtGold(n) {
  const short = (v, suf) => (Math.round(v * 10) / 10).toString().replace('.', ',') + suf;
  if (n >= 1e9) return short(n / 1e9, 'b');
  if (n >= 1e6) return short(n / 1e6, 'kk');
  if (n >= 1e3) return short(n / 1e3, 'k');
  return String(n);
}
// Ícones de tipo (desenho próprio) e dados comuns da carta, gerados por build.py.
const TYPE_DEFS = {"normal": ["Normal", "#A8A77A", "<circle cx='12' cy='12' r='4.5' fill='none' stroke='#fff' stroke-width='2.4'/>"], "fire": ["Fogo", "#EE8130", "<path d='M12 4.5c.8 2.6 4.3 4.1 4.3 7.9a4.3 4.3 0 0 1-8.6 0c0-1.9 1-3.1 2-4 .1 1.6.9 2.6 2 2.9-.7-2.2-.4-4.6.3-6.8z' fill='#fff'/>"], "water": ["Água", "#6390F0", "<path d='M12 4.5c2.9 3.6 4.9 6.3 4.9 8.6a4.9 4.9 0 0 1-9.8 0c0-2.3 2-5 4.9-8.6z' fill='#fff'/>"], "grass": ["Grama", "#7AC74C", "<path d='M6 18C6 10.5 10.5 6 18 6c0 7.5-4.5 12-12 12z' fill='#fff'/><path d='M7.5 16.5L15 9' stroke='#7AC74C' stroke-width='1.4' stroke-linecap='round'/>"], "electric": ["Elétrico", "#F7D02C", "<path d='M13.2 3.8L6.8 13h4.6l-1 7.2 6.8-9.6h-4.7z' fill='#fff' stroke='#C9A400' stroke-width='0.6' stroke-linejoin='round'/>"], "ice": ["Gelo", "#96D9D6", "<path d='M12 5v14M6 8.5l12 7M6 15.5l12-7' stroke='#fff' stroke-width='2.2' stroke-linecap='round'/>"], "fighting": ["Lutador", "#C22E28", "<rect x='7' y='8' width='10' height='10' rx='3' fill='#fff'/><path d='M9.5 8v4M12 8v4M14.5 8v4' stroke='#C22E28' stroke-width='1.2'/>"], "poison": ["Venenoso", "#A33EA1", "<circle cx='10' cy='13.5' r='3.6' fill='#fff'/><circle cx='15.3' cy='8.6' r='2.3' fill='#fff'/><circle cx='15.6' cy='15.4' r='1.5' fill='#fff'/>"], "ground": ["Terra", "#E2BF65", "<path d='M5 17.5h14M7 13.5h10M9.5 9.5h5' stroke='#fff' stroke-width='2.4' stroke-linecap='round'/>"], "flying": ["Voador", "#A98FF3", "<path d='M4.5 13.5c4 0 6.3-2.2 8-6.2 1 3.2 3.3 5.2 7 5.2-1.8 3.3-5.6 5-9.3 5-2.8 0-4.7-1.2-5.7-4z' fill='#fff'/>"], "psychic": ["Psíquico", "#F95587", "<circle cx='12' cy='12' r='6' fill='none' stroke='#fff' stroke-width='2.2'/><circle cx='12' cy='12' r='2.4' fill='#fff'/>"], "bug": ["Inseto", "#A6B91A", "<ellipse cx='12' cy='13.5' rx='3.8' ry='4.8' fill='#fff'/><path d='M10.3 8.6L8.3 5.8M13.7 8.6l2-2.8M8 12.5H5.5M16 12.5h2.5M8.4 16l-2 1.6M15.6 16l2 1.6' stroke='#fff' stroke-width='1.4' stroke-linecap='round'/>"], "rock": ["Pedra", "#B6A136", "<path d='M6 16.5l2.2-7.3 5-3.2 5 4.1-1.1 6.3-6 2z' fill='#fff'/>"], "ghost": ["Fantasma", "#735797", "<path d='M7 18.8V11a5 5 0 0 1 10 0v7.8l-1.7-1.3-1.6 1.3-1.7-1.3-1.7 1.3-1.6-1.3z' fill='#fff'/><circle cx='10.3' cy='11.3' r='1.1' fill='#735797'/><circle cx='13.7' cy='11.3' r='1.1' fill='#735797'/>"], "dragon": ["Dragão", "#6F35FC", "<path d='M8 5c6 1 9.2 6 8.2 13.4-1.8-4.2-4.9-6.2-9-6.2 2-2 2.2-4.3.8-7.2z' fill='#fff'/>"], "dark": ["Sombrio", "#705746", "<path d='M14.8 5.6a6.6 6.6 0 1 0 3.6 11.3 5.4 5.4 0 1 1-3.6-11.3z' fill='#fff'/>"], "steel": ["Aço", "#B7B7CE", "<path d='M12 5.2l5.9 3.4v6.8L12 18.8l-5.9-3.4V8.6z' fill='none' stroke='#fff' stroke-width='2.2' stroke-linejoin='round'/><circle cx='12' cy='12' r='2' fill='#fff'/>"]};
const TYPE_NAMES = {};
const TYPE_COLORS = {};
const TYPE_ICONS = {};
Object.keys(TYPE_DEFS).forEach((k) => {
  const [name, color, glyph] = TYPE_DEFS[k];
  TYPE_NAMES[k] = name;
  TYPE_COLORS[k] = color;
  TYPE_ICONS[k] = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><circle cx='12' cy='12' r='11.5' fill='" + color + "'/>" + glyph + "</svg>");
});
// Ícones de tipo: os enviados pelo usuário (conjunto de símbolos de tipo)
Object.assign(TYPE_ICONS, { normal: 'assets/type-normal.png', fire: 'assets/type-fire.png', water: 'assets/type-water.png', grass: 'assets/type-grass.png', electric: 'assets/type-electric.png', ice: 'assets/type-ice.png', fighting: 'assets/type-fighting.png', poison: 'assets/type-poison.png', ground: 'assets/type-ground.png', flying: 'assets/type-flying.png', psychic: 'assets/type-psychic.png', bug: 'assets/type-bug.png', rock: 'assets/type-rock.png', ghost: 'assets/type-ghost.png', dragon: 'assets/type-dragon.png', dark: 'assets/type-dark.png', steel: 'assets/type-steel.png' });
// Campos que a carta compartilhada lê. d = linha de DATA, r = raridade (0–2).
function cardVals(d, r, opts) {
  const o = opts || {};
  const c = d[4][r];
  const t = TIERS[c[5]];
  const s = SHAPES[c[5]];
  const i = d[0] - 1;
  const owned = o.owned !== false;
  const types = d[2].split('/');
  return {
    name: d[1], ovr: c[4], hp: c[0], atk: c[1], def: c[2], spe: c[3],
    tierName: t.name, tierColor: owned ? t.color : '#3A3F4C', badgeFg: owned ? '#12141A' : '#C3C8D4',
    clip: s.clip, padB: Math.round(s.pad * 1.2),
    rarityName: RARITIES[r].name, ball: BALLS[r],
    type1Icon: TYPE_ICONS[types[0]], type1Name: TYPE_NAMES[types[0]],
    hasType2: types.length > 1,
    type2Icon: types[1] ? TYPE_ICONS[types[1]] : '', type2Name: types[1] ? TYPE_NAMES[types[1]] : '',
    iconFilter: owned ? 'none' : 'grayscale(1) brightness(0.6)',
    bx: -(i % COLS) * 80, by: -Math.floor(i / COLS) * 80,
    filter: owned ? 'none' : 'grayscale(1) brightness(0.45)',
    label: o.label || '',
    frame: r >= 1 && owned ? 'frame-tier ft' + c[5] : '', // rara e lendária: contorno animado na paleta do nível (global.css)
    tintOpacity: tintFor(r, c[5]), // fundo na cor do nível, mais forte quanto maior a raridade (src/cardfx.jsx)
    shineCls: r === 2 && owned ? 'card-shine' : '', // brilho passando, só na lendária
    fxR: r, fxTier: c[5], fxOwned: owned, // vidro e efeitos da lendária (<CardFx>)
    glowCls: ''
  };
}


const START_CUPS = { won: [false, false, false, false, false, false, false, false], active: [] }; // jogador novo: nenhuma copa
function savedCups() {
  const c = loadSave().cups;
  return c && Array.isArray(c.won) && Array.isArray(c.active) ? c : START_CUPS;
}


// Toast de conquista: todas as telas olham o save e avisam quando uma conquista nova fecha.
// Mesma lista da tela Conquistas (só nome, descrição, valor e meta). As já vistas ficam em save.achSeen.
// Mesma lista da tela Conquistas (src/achievements.js): aqui só nome, descrição, valor e meta.
function achDefs() {
  const s = loadSave();
  const won = (s.cups && Array.isArray(s.cups.won)) ? s.cups.won : [];
  return achList({ st: savedStats(), own: (i, r) => ownedNow(s, i, r), won, gold: savedGold(), fmtGold, typeNames: TYPE_NAMES })
    .map((a) => [a[1], a[2], a[3], a[4], a[6]]);
}
// Conquistas que fecharam desde a última olhada. Na primeira vez (ou depois de zerar) só registra, sem avisar.
function newAchievements() {
  const done = achDefs().filter((a) => a[2] >= a[3]);
  const seen = loadSave().achSeen;
  if (!Array.isArray(seen)) { writeSave({ achSeen: done.map((a) => a[0]) }); return []; }
  const fresh = done.filter((a) => !seen.includes(a[0]));
  // cada conquista nova paga essência pela dificuldade (só as feitas daqui pra frente: a primeira olhada não paga)
  const reward = (a) => ACH_LEVELS[a[4] || 0].essence;
  if (fresh.length) writeSave({ achSeen: seen.concat(fresh.map((a) => a[0])), essence: (loadSave().essence || 0) + fresh.reduce((n, a) => n + reward(a), 0) });
  return fresh.map((a) => ({ name: a[0], desc: a[1], reward: reward(a) }));
}
function installAchToasts(C) {
  const p = C.prototype;
  const dm = p.componentDidMount, wu = p.componentWillUnmount, rv = p.renderVals;
  p.componentDidMount = function () {
    if (dm) dm.call(this);
    this.achQueue = [];
    this.achPoll = setInterval(() => this.pollAch(), 800);
  };
  p.componentWillUnmount = function () {
    if (wu) wu.call(this);
    clearInterval(this.achPoll); clearTimeout(this.achHide);
  };
  p.pollAch = function () {
    if (this.achShown || (this.achHold && this.achHold())) return; // um toast por vez; a tela pode segurar (ex.: batalha em andamento)
    if (!this.achQueue.length) this.achQueue = newAchievements();
    if (!this.achQueue.length) return;
    this.achShown = this.achQueue.shift();
    this.setState({ achRev: (this.state.achRev || 0) + 1 });
    this.achOut = false;
    // entra descendo do topo; depois de ~3 s sobe e some (achOut troca a animação para a de saída)
    this.achHide = setTimeout(() => {
      this.achOut = true; this.setState({ achRev: (this.state.achRev || 0) + 1 });
      this.achHide = setTimeout(() => { this.achShown = null; this.achOut = false; this.setState({ achRev: (this.state.achRev || 0) + 1 }); }, 350);
    }, 3200);
  };
  p.renderVals = function () {
    const v = rv.call(this) || {};
    const a = this.achShown;
    return Object.assign(v, { achOn: !!a, achCls: this.achOut ? 'ach-toast ach-out' : 'ach-toast', achName: a ? a.name : '', achDesc: a ? a.desc : '', achReward: a ? '+' + a.reward : '', achRewardAria: a ? 'Ganhou ' + a.reward + ' de essência' : '' });
  };
}

// Favoritos: os 6 Pokémon com mais batalhas (stats.used, somado em batalhar.jsx)
function favoritesOf(used) {
  return DATA.map((d) => [d, (used || {})[d[0]] || 0]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 6);
}

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { tab: 'perfil', rev: 0, confirmReset: false, groupBy: 'cat', avatarOpen: false }; // groupBy: 'cat' (categoria), 'lvl' (dificuldade) ou 'todo' (só as pendentes)
  }

  componentDidMount() {
    this.stopSync = onSaveChange(() => this.setState({ rev: this.state.rev + 1 }));
  }

  componentWillUnmount() { if (this.stopSync) this.stopSync(); }

  renderVals() {
    const st = savedStats();
    const cups = savedCups();
    const gold = savedGold();
    const col = { species: 0, rare: 0, legend: 0 };
    DATA.forEach((d) => {
      if (d[4].some((c) => c[6])) col.species++;
      if (d[4][1][6]) col.rare++;
      if (d[4][2][6]) col.legend++;
    });

    // Conquistas: [grupo, nome, descrição, valor atual, meta, tipo (ícone opcional)]. Tudo calculado a partir do save.
    const list = achList({ st, own: (i, r) => DATA[i][4][r][6], won: cups.won, gold, fmtGold, typeNames: TYPE_NAMES });
    const fmtN = (n) => (n >= 1000 ? fmtGold(n) : String(n));
    const byLvl = this.state.groupBy === 'lvl', onlyTodo = this.state.groupBy === 'todo'; // todo: por categoria, só as pendentes
    // por dificuldade: Fácil … Muito difícil, nessa ordem, com a essência que cada uma paga
    const groups = byLvl ? ACH_LEVELS.map((l) => ({ name: l.name + ' · ' + l.essence + ' de essência', items: [], done: 0, total: 0 })) : [];
    list.forEach(([group, name, desc, cur, goal, ty, lvl, who]) => {
      let g = byLvl ? groups[lvl || 0] : groups.find((x) => x.name === group);
      if (!g) { g = { name: group, items: [], done: 0, total: 0 }; groups.push(g); }
      const done = cur >= goal;
      g.total++;
      if (done) g.done++;
      if (done && onlyTodo) return;
      g.items.push({
        name, desc, descParts: descParts(desc, who), pct: Math.min(100, Math.round((cur / goal) * 100)),
        reward: '+' + ACH_LEVELS[lvl || 0].essence, rewardAria: ACH_LEVELS[lvl || 0].essence + ' de essência',
        progress: done ? 'Concluída' : fmtN(Math.min(cur, goal)) + '/' + fmtN(goal),
        medal: done ? '#FFD45C' : '#2E3340', medalFg: done ? '#12141A' : '#6B7180', mark: done ? '✓' : '★',
        fg: done ? '#F2F3F5' : '#C3C8D4', border: done ? 'rgba(255,212,92,.45)' : '#262A35',
        barColor: done ? '#FFD45C' : '#7EB6FF',
        hasIcon: !!ty, noIcon: !ty, icon: ty ? TYPE_ICONS[ty] : '', iconFilter: done ? 'none' : 'grayscale(1) brightness(0.7)'
      });
    });
    groups.forEach((g) => { g.count = g.done + '/' + g.total; });
    const doneCount = list.filter((a) => a[3] >= a[4]).length;

    const titles = cups.won.filter(Boolean).length;
    const winPct = st.battles ? (st.wins / st.battles) * 100 : 0;
    // pizza de winrate: vitórias em verde, derrotas em vermelho, com 2 graus de respiro entre as fatias
    const winDeg = (winPct / 100) * 360;
    const pie = {
      total: String(st.battles), wins: String(st.wins), losses: String(st.losses),
      center: st.battles ? Math.round(winPct) + '%' : '—', centerSub: st.battles ? 'de vitórias' : 'sem batalhas',
      bg: !st.battles ? '#2E3340'
        : st.losses === 0 ? '#4ADE80' : st.wins === 0 ? '#F87171'
        : 'conic-gradient(#4ADE80 0deg ' + (winDeg - 1) + 'deg, #1C1F27 ' + (winDeg - 1) + 'deg ' + (winDeg + 1) + 'deg, #F87171 ' + (winDeg + 1) + 'deg 359deg, #1C1F27 359deg)',
      aria: st.battles ? 'Winrate: ' + Math.round(winPct) + '%, ' + st.wins + ' vitórias e ' + st.losses + ' derrotas em ' + st.battles + ' batalhas' : 'Nenhuma batalha ainda'
    };
    const stats = [
      { label: 'Torneios', value: titles + '/8', sub: 'copas vencidas' },
      { label: 'Pacotes abertos', value: fmtN(st.packs.reduce((n, x) => n + x, 0)), sub: fmtGold(st.goldSpent || 0) + ' moedas gastas' },
      { label: 'Pokédex', value: String(col.species), sub: col.rare + ' raras · ' + col.legend + ' lend.' },
      // vitórias seguidas defendendo o título; qualquer derrota zera
      { label: 'Sequência como Campeão Mundial', value: String(st.defenseStreak || 0), sub: 'recorde: ' + (st.bestDefenseStreak || 0) + ' seguidas', wide: true },
      { label: 'Shinies', value: String(shinyCount()), sub: 'resgatados' }
    ];

    // Nível de treinador (1 bronze … 8 diamante) pela % de conquistas, e a sorte que ele dá nos pacotes (src/luck.js)
    const trainerLvl = trainerLevel(doneCount, list.length);
    const luck = trainerLvl;

    return {
      goldLabel: fmtGold(gold), goldAria: 'Moedas: ' + fmtGold(gold),
      doneCount, totalCount: list.length, donePct: Math.round((doneCount / list.length) * 100),
      trainer: (() => {
        const lvl = trainerLvl;
        const t = TIERS[lvl];
        const need = lvl === 8 ? 0 : achievementsFor(lvl + 1, list.length) - doneCount;
        return {
          name: 'Treinador ' + t.name, color: t.color, glow: tierGlow(t.color),
          // gradiente na cor do nível com um brilho branco passando, como o "Nova" do pacote
          grad: tierGrad(t.color),
          next: lvl < 8 ? 'Faltam ' + need + (need === 1 ? ' conquista' : ' conquistas') + ' para ' + TIERS[lvl + 1].name : 'Nível máximo',
          aria: 'Treinador nível ' + t.name + ': ' + doneCount + ' de ' + list.length + ' conquistas'
        };
      })(),
      // os 8 níveis de treinador embaixo da barra: acesos até o seu, apagados os que faltam
      cups: TIERS.slice(1).map((t, i) => {
        const on = i + 1 <= trainerLvl;
        return {
          color: on ? t.color : '#2E3340', clip: SHAPES[i + 1].clip,
          opacity: on ? 1 : 0.45, fg: on ? '#F2F3F5' : '#6B7180',
          short: t.name.slice(0, 3),
          aria: 'Nível ' + t.name + (on ? ': alcançado' : ': ainda não')
        };
      }),
      // sprite do jogador: aparece aqui e na batalha; a lista vem de src/avatars.js
      avatar: (() => {
        const mine = avatarOf(loadSave()), isOpen = this.state.avatarOpen;
        return {
          name: mine[1], src: avatarSrc(mine[0]), isOpen,
          open: () => this.setState({ avatarOpen: true }),
          close: () => this.setState({ avatarOpen: false }),
          items: isOpen ? AVATARS.map(([id, name]) => ({
            id, name, src: avatarSrc(id), on: id === mine[0],
            pick: () => { writeSave({ avatar: id }); this.setState({ avatarOpen: false }); }
          })) : []
        };
      })(),
      luck: {
        label: luckLabel(luck), color: TIERS[luck].color,
        next: luck < 8 ? luckLabel(luck + 1) + ' no nível ' + TIERS[luck + 1].name : 'Sorte máxima'
      },
      worldChampion: !!loadSave().worldChampion,
      // insígnias: vencer o líder na maior dificuldade dele; as que faltam ficam em silhueta
      badges: Object.keys(GYMS).map((region) => {
        const list = GYMS[region].map((id) => {
          const on = beatTop(st, id);
          return { src: 'assets/badges/' + id + '.png', label: BADGES[id] + (on ? '' : ' (falta)'), bg: on ? '#3A3F4C' : '#262A35',
            filter: on ? 'none' : 'brightness(0)', opacity: on ? 1 : 0.45 };
        });
        return { region, list, count: GYMS[region].filter((id) => beatTop(st, id)).length + '/' + list.length };
      }),
      stats, groups: onlyTodo ? groups.filter((g) => g.items.length) : groups, pie,
      tab: this.state.tab,
      lite: isLite(),
      toggleLite: () => { setLite(!isLite()); this.setState({ rev: this.state.rev + 1 }); },
      tabs: [['perfil', 'Perfil'], ['conquistas', 'Conquistas'], ['stats', 'Estatísticas']].map(([id, label]) => {
        const on = this.state.tab === id;
        return { id, label, on, pick: () => this.setState({ tab: id, confirmReset: false }) };
      }),
      rival: (() => {
        const r = rivalOf(st.trainerLosses);
        if (!r) return null;
        const sprite = trainerSpriteOf(r.id);
        return { name: r.name, src: sprite || mugshotOf(r.id), pixel: !!sprite, note: 'Venceu você ' + fmtN(r.losses) + (r.losses === 1 ? ' vez' : ' vezes') };
      })(),
      favorites: favoritesOf(st.used).map(([d, n]) => {
        const r = Math.max(0, d[4].reduce((best, k, i) => (k[6] ? i : best), 0));
        return { id: d[0], name: shinyName(d), cls: 'spr' + shinyCls(d[0]), color: TIERS[d[4][r][5]].color, uses: fmtN(n) + (n === 1 ? ' batalha' : ' batalhas'),
          bx: -((d[0] - 1) % 13) * 80, by: -Math.floor((d[0] - 1) / 13) * 80 };
      }),
      // abas: agrupar as conquistas por categoria ou por dificuldade, ou ver só as pendentes
      allDone: onlyTodo && doneCount === list.length,
      groupTabs: [['cat', 'Por categoria'], ['lvl', 'Por dificuldade'], ['todo', 'Incompletas']].map(([id, label]) => {
        const on = this.state.groupBy === id;
        return { label, active: on, bg: on ? '#FFD45C' : 'transparent', fg: on ? '#12141A' : '#A4A9B6', pick: () => this.setState({ groupBy: id }) };
      }),
      // Resetar progresso: apaga o save (moedas, cartas, time, torneios, estatísticas, conquistas) e recarrega o jogo.
      // Preferências de filtro e a versão vista ficam.
      resetAsking: this.state.confirmReset,
      askReset: () => this.setState({ confirmReset: true }),
      cancelReset: () => this.setState({ confirmReset: false }),
      doReset: () => { clearSave(); window.location.reload(); }
    };
  }
}
installAchToasts(Component);


Component.prototype.render = function () {
  const v = this.renderVals() || {};
  return (<><style>{CSS + TIER_TEXT_CSS + SHINY_CSS}</style><div style={S("width: 390px; height: 844px; position: relative; overflow: hidden; background: #12141A; color: #F2F3F5; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column")}>{v.achOn ? (<><div role="status" className={String(v.achCls ?? "ach-toast")} style={S("position: absolute; z-index: 200; top: 14px; left: 16px; right: 16px; display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 14px; background: #1C1F27; border: 1px solid #FACC15; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5); pointer-events: none")}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M8 4h8v5a4 4 0 0 1-8 0z"></path><path d="M8 6H5a2 2 0 0 0 0 4h3"></path><path d="M16 6h3a2 2 0 0 1 0 4h-3"></path><path d="M12 13v4"></path><path d="M8 20h8"></path><path d="M9 17h6v3H9z"></path></svg><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px")}><span style={S("font-size: 11px; font-weight: 700; letter-spacing: 0.5px; color: #FACC15")}>{"CONQUISTA DESBLOQUEADA"}<span role="img" aria-label={String(v.achRewardAria ?? "")} style={S("display: inline-flex; align-items: center; gap: 4px; margin-left: 8px; color: #B57EDC")}>{v.achReward}<span aria-hidden="true" style={S("width: 9px; height: 9px; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span></span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; color: #F2F3F5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achName}</span><span style={S("font-size: 12px; color: #A4A9B6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achDesc}</span></span></div></>) : null}<header style={S("padding: 20px 20px 12px; display: flex; align-items: center; justify-content: space-between")}><div style={S("display: flex; flex-direction: column; gap: 2px")}><h1 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 700; letter-spacing: -0.5px")}>{"Perfil"}</h1><span style={S("font-size: 13px; color: #A4A9B6")}>{"Seu treinador, conquistas e estatísticas"}</span></div></header><div role="tablist" aria-label="Seções do perfil" style={S("flex-shrink: 0; margin: 0 16px 14px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 12px; background: #1C1F27")}>{v.tabs.map((t) => (<button key={t.id} type="button" role="tab" id={"aba-" + t.id} aria-selected={t.on} aria-controls="painel-perfil" onClick={t.pick} style={S("height: 40px; padding: 0; border: 0; border-radius: 9px; background: " + (t.on ? "#FFD45C" : "transparent") + "; color: " + (t.on ? "#12141A" : "#A4A9B6") + "; font-size: 13px; font-weight: 600; cursor: pointer")}>{t.label}</button>))}</div><main key={v.tab} id="painel-perfil" role="tabpanel" aria-labelledby={"aba-" + v.tab} className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding: 0 16px 20px; display: flex; flex-direction: column; gap: 20px")}>{v.tab === "perfil" ? (<><section aria-label="Resumo" style={S("border-radius: 16px; background: #1C1F27; padding: 14px; display: flex; flex-direction: column; gap: 12px")}><div style={S("display: flex; align-items: center; gap: 12px")}><button type="button" onClick={v.avatar.open} aria-label={"Trocar sprite do treinador. Atual: " + v.avatar.name} style={S("position: relative; width: 88px; height: 88px; flex-shrink: 0; padding: 0; border: 1px solid #2E3340; border-radius: 14px; background: #262A35; cursor: pointer; overflow: hidden")}><img src={v.avatar.src} width="88" height="88" alt="" draggable="false" style={S("display: block; margin: -1px; image-rendering: pixelated")} /><span aria-hidden="true" style={S("position: absolute; right: 4px; bottom: 4px; width: 22px; height: 22px; border-radius: 11px; background: #FFD45C; color: #12141A; display: flex; align-items: center; justify-content: center")}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19z"></path></svg></span></button><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"Nível de treinador"}</span><span className="tier-text" style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; line-height: 1.1; background-image: " + String(v.trainer.grad ?? "") + "; filter: drop-shadow(0 0 6px " + String(v.trainer.glow ?? "") + ")")}>{v.trainer.name}</span>{v.worldChampion ? (<><span style={S("align-self: flex-start; margin: 3px 0; padding: 2px 8px; border-radius: 9px; background: #B9F2FF; color: #12141A; font-size: 11px; font-weight: 700")}>{"Campeão Mundial"}</span></>) : null}<span style={S("font-size: 11px; color: #A4A9B6")}>{v.trainer.next}</span></span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{v.doneCount}<span style={S("font-size: 13px; color: #A4A9B6")}>{"/"}{v.totalCount}</span></span></div><span role="progressbar" aria-label={String(v.trainer.aria ?? "")} aria-valuenow={String(v.donePct ?? "")} aria-valuemin="0" aria-valuemax="100" style={S("height: 8px; border-radius: 4px; background: #2E3340; overflow: hidden")}><span className="bar-fill" style={S("display: block; height: 8px; border-radius: 4px; width: " + String(v.donePct ?? "") + "%; background: " + String(v.trainer.color ?? ""))}></span></span><div style={S("display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 6px; padding-top: 2px")}>{(v.cups || []).map((c, __i4) => (<React.Fragment key={__i4}><span role="img" aria-label={String(c.aria ?? "")} style={S("display: flex; flex-direction: column; align-items: center; gap: 4px")}><span aria-hidden="true" style={S("width: 30px; height: 30px; background: " + String(c.color ?? "") + "; clip-path: " + String(c.clip ?? "") + "; opacity: " + String(c.opacity ?? ""))}></span><span style={S("font-size: 9px; color: " + String(c.fg ?? ""))}>{c.short}</span></span></React.Fragment>))}</div><div style={S("display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px; border-radius: 12px; background: #262A35")}><span style={S("display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 13px; font-weight: 600")}>{"Sorte nos pacotes"}</span><span style={S("font-size: 11px; color: #A4A9B6")}>{"Muda a chance da melhor classe de cada pacote"}</span></span><span style={S("display: flex; flex-direction: column; align-items: flex-end; gap: 2px; flex-shrink: 0")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; line-height: 1; color: " + v.luck.color)}>{v.luck.label}</span><span style={S("font-size: 11px; color: #A4A9B6")}>{v.luck.next}</span></span></div>{(v.badges || []).map((g) => (<div key={g.region} role="group" aria-label={"Insígnias de " + g.region} style={S("display: flex; flex-direction: column; gap: 6px; padding-top: 2px")}><span style={S("display: flex; justify-content: space-between; font-size: 11px; color: #A4A9B6")}>{"Insígnias de " + g.region}<span>{g.count}</span></span><div style={S("display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 6px")}>{g.list.map((b) => (<span key={b.src} title={b.label} style={S("justify-self: center; width: 32px; height: 32px; border-radius: 16px; background: " + b.bg + "; display: flex; align-items: center; justify-content: center")}><img src={b.src} width="22" height="22" alt={b.label} draggable="false" style={S("display: block; filter: " + b.filter + "; opacity: " + b.opacity)} /></span>))}</div></div>))}</section><section aria-label="Favoritos" style={S("display: flex; flex-direction: column; gap: 10px")}><h2 style={S("margin: 0; display: flex; justify-content: space-between; align-items: baseline; font-size: 15px; font-weight: 700")}>{"Favoritos"}<span style={S("font-size: 12px; font-weight: 500; color: #A4A9B6")}>{"Mais usados em batalha"}</span></h2>{v.favorites.length ? (<div style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{v.favorites.map((f) => (<div key={f.id} style={S("min-width: 0; padding: 10px 6px; border-radius: 12px; background: #1C1F27; display: flex; flex-direction: column; align-items: center; gap: 2px")}><span aria-hidden="true" style={S("width: 80px; height: 80px; margin-bottom: 4px; border: 2px solid " + f.color + "; border-radius: 10px; overflow: hidden")}><span className={f.cls} style={S("display: block; width: 80px; height: 80px; background-position: " + f.bx + "px " + f.by + "px")}></span></span><span style={S("max-width: 100%; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{f.name}</span><span style={S("font-size: 11px; color: #A4A9B6")}>{f.uses}</span></div>))}</div>) : (<p style={S("margin: 0; padding: 18px 14px; border-radius: 12px; background: #1C1F27; font-size: 13px; line-height: 18px; color: #C3C8D4; text-align: center")}>{"Batalhe para ver aqui os 6 Pokémon que você mais usa."}</p>)}</section><section aria-label="Rival" style={S("display: flex; flex-direction: column; gap: 10px")}><h2 style={S("margin: 0; display: flex; justify-content: space-between; align-items: baseline; font-size: 15px; font-weight: 700")}>{"Rival"}<span style={S("font-size: 12px; font-weight: 500; color: #A4A9B6")}>{"Quem mais venceu você"}</span></h2>{v.rival ? (<div style={S("min-height: 88px; box-sizing: border-box; padding: 8px 14px 8px 8px; border-radius: 12px; background: #1C1F27; display: flex; align-items: center; gap: 12px")}>{v.rival.src ? <img src={v.rival.src} width={v.rival.pixel ? 80 : 64} height={v.rival.pixel ? 80 : 64} alt="" draggable="false" style={S("display: block; flex-shrink: 0; " + (v.rival.pixel ? "image-rendering: pixelated" : "margin: 0 8px; border-radius: 50%; object-fit: cover"))} /> : null}<span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px")}><span style={S("font-size: 16px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.rival.name}</span><span style={S("font-size: 13px; color: #FF8A9A")}>{v.rival.note}</span></span></div>) : (<p style={S("margin: 0; padding: 18px 14px; border-radius: 12px; background: #1C1F27; font-size: 13px; line-height: 18px; color: #C3C8D4; text-align: center")}>{"Nenhum rival ainda. O treinador que mais vencer você aparece aqui."}</p>)}</section><section aria-label="Opções" style={S("display: flex; flex-direction: column; gap: 12px; padding-top: 16px; border-top: 1px solid #262A35")}><button type="button" role="switch" aria-checked={v.lite} aria-label="Modo leve" onClick={v.toggleLite} style={S("min-height: 64px; padding: 12px 14px; border: 0; border-radius: 12px; background: #1C1F27; color: #F2F3F5; display: flex; align-items: center; gap: 12px; text-align: left; cursor: pointer")}><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 14px; font-weight: 600")}>{"Modo leve"}</span><span style={S("font-size: 12px; line-height: 16px; color: #A4A9B6")}>{"Desliga brilhos e raios das cartas. Ajuda se o jogo travar ou gastar muita bateria."}</span></span><span aria-hidden="true" style={S("position: relative; width: 46px; height: 28px; flex-shrink: 0; border-radius: 14px; transition: background .2s; background: " + (v.lite ? "#FFD45C" : "#3A3F4C"))}><span style={S("position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 11px; transition: transform .2s; background: " + (v.lite ? "#12141A" : "#F2F3F5") + "; transform: translateX(" + (v.lite ? 18 : 0) + "px)")}></span></span></button><button type="button" onClick={v.askReset} style={S("height: 48px; border-radius: 12px; border: 1px solid #5A2A33; background: transparent; color: #FF8A9A; font-size: 15px; font-weight: 600; cursor: pointer")}>{"Resetar progresso"}</button></section></>) : null}{v.tab === "stats" ? (<><section aria-label="Estatísticas" style={S("display: flex; flex-direction: column; gap: 10px")}><div style={S("border-radius: 14px; background: #1C1F27; padding: 14px; display: flex; align-items: center; gap: 18px")}><span role="img" aria-label={String(v.pie.aria ?? "")} style={S("position: relative; width: 112px; height: 112px; flex-shrink: 0; border-radius: 50%; background: " + String(v.pie.bg ?? ""))}><span style={S("position: absolute; inset: 18px; border-radius: 50%; background: #1C1F27; display: flex; flex-direction: column; align-items: center; justify-content: center")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; line-height: 1")}>{v.pie.center}</span><span style={S("font-size: 10px; color: #A4A9B6; margin-top: 2px")}>{v.pie.centerSub}</span></span></span><div style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px")}><span style={S("display: flex; flex-direction: column")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"Total de batalhas"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700; line-height: 1.1")}>{v.pie.total}</span></span><span style={S("display: flex; align-items: center; gap: 8px; font-size: 13px")}><span aria-hidden="true" style={S("width: 10px; height: 10px; border-radius: 2px; background: #4ADE80")}></span>{"Vitórias"}<span style={S("margin-left: auto; font-weight: 700")}>{v.pie.wins}</span></span><span style={S("display: flex; align-items: center; gap: 8px; font-size: 13px")}><span aria-hidden="true" style={S("width: 10px; height: 10px; border-radius: 2px; background: #F87171")}></span>{"Derrotas"}<span style={S("margin-left: auto; font-weight: 700")}>{v.pie.losses}</span></span></div></div><div style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{(v.stats || []).map((s, __i4) => (<React.Fragment key={__i4}><div style={S("border-radius: 12px; background: #1C1F27; padding: 10px; display: flex; flex-direction: column; gap: 2px; min-width: 0" + (s.wide ? "; grid-column: span 2" : ""))}><span style={S("font-size: 11px; color: #A4A9B6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{s.label}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; line-height: 1.15")}>{s.value}</span><span style={S("font-size: 10px; color: #C3C8D4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{s.sub}</span></div></React.Fragment>))}</div></section></>) : null}{v.tab === "conquistas" ? (<><div role="group" aria-label="Agrupar conquistas" style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 12px; background: #1C1F27")}>{(v.groupTabs || []).map((t, __i3) => (<React.Fragment key={__i3}><button type="button" onClick={t.pick} aria-pressed={String(t.active ?? "")} style={S("height: 36px; border: 0; border-radius: 9px; background: " + String(t.bg ?? "") + "; color: " + String(t.fg ?? "") + "; font-size: 13px; font-weight: 600; cursor: pointer")}>{t.label}</button></React.Fragment>))}</div>{v.allDone ? (<p style={S("margin: 24px 0; text-align: center; font-size: 14px; color: #A4A9B6")}>Você já fez todas as conquistas!</p>) : null}{(v.groups || []).map((g, __i2) => (<React.Fragment key={__i2}><section aria-label={String(g.name ?? "")} style={S("display: flex; flex-direction: column; gap: 8px")}><h2 style={S("margin: 0; display: flex; justify-content: space-between; align-items: baseline; font-size: 15px; font-weight: 700")}>{g.name}<span style={S("font-size: 12px; font-weight: 500; color: #A4A9B6")}>{g.count}</span></h2>{(g.items || []).map((a, __i4) => (<React.Fragment key={__i4}><div style={S("border-radius: 12px; background: #1C1F27; border: 1px solid " + String(a.border ?? "") + "; padding: 10px 12px; display: flex; align-items: center; gap: 12px")}><span aria-hidden="true" style={S("position: relative; width: 38px; height: 38px; flex-shrink: 0; display: flex; align-items: center; justify-content: center")}><span style={S("position: absolute; inset: 0; background: " + String(a.medal ?? "") + "; clip-path: polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)")}></span>{a.hasIcon ? (<><img src={String(a.icon ?? "")} width="22" height="22" alt="" style={S("position: relative; filter: " + String(a.iconFilter ?? ""))} /></>) : null}{a.noIcon ? (<><span style={S("position: relative; color: " + String(a.medalFg ?? "") + "; font-size: 16px; font-weight: 700")}>{a.mark}</span></>) : null}</span><div style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px")}><span style={S("display: flex; justify-content: space-between; gap: 8px; font-size: 13px; font-weight: 600")}><span style={S("white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: " + String(a.fg ?? ""))}>{a.name}</span><span style={S("flex-shrink: 0; font-size: 11px; font-weight: 500; color: #A4A9B6")}>{a.progress}</span></span><span style={S("display: flex; justify-content: space-between; align-items: flex-start; gap: 8px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{(a.descParts || []).map((d, __i5) => (d.label ? (<span key={__i5} style={S("white-space: nowrap")}>{d.label}<span role="img" aria-label={"(" + d.cup + ")"} title={d.cup} style={S("display: inline-block; width: 10px; height: 10px; margin-left: 3px; vertical-align: -1px; background: " + d.color + "; clip-path: " + d.clip)}></span>{d.tail}</span>) : (<React.Fragment key={__i5}>{d.text}</React.Fragment>)))}</span><span aria-label={String(a.rewardAria ?? "")} style={S("flex-shrink: 0; display: flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600; color: #B57EDC")}><span aria-hidden="true" style={S("width: 9px; height: 9px; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span>{a.reward}</span></span><span role="progressbar" aria-label={String(a.name ?? "")} aria-valuenow={String(a.pct ?? "")} aria-valuemin="0" aria-valuemax="100" style={S("height: 4px; border-radius: 2px; background: #2E3340; overflow: hidden")}><span className="bar-fill" style={S("display: block; height: 4px; border-radius: 2px; width: " + String(a.pct ?? "") + "%; background: " + String(a.barColor ?? ""))}></span></span></div></div></React.Fragment>))}</section></React.Fragment>))}</>) : null}</main><nav aria-label="Navegação principal" style={S("height: 72px; flex-shrink: 0; border-top: 1px solid #262A35; background: #15171E; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr))")}><a href="#time" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"></rect><rect x="14" y="4" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>{"Meu Time"}</a><a href="#batalhar" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path></svg>{"Batalhar"}</a><a href="#pacote" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"></rect><path d="M9 7V5a3 3 0 0 1 6 0v2"></path></svg>{"Loja"}</a><a href="#pokedex" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6"></path><path d="M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg>{"Pokédex"}</a><a href="#perfil" aria-current="page" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #FFD45C; font-weight: 600")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>{"Perfil"}</a></nav>{v.resetAsking ? (<div onClick={v.cancelReset} onKeyDown={(e) => { if (e.key === "Escape") v.cancelReset(); }} className="sheet-bg" style={S("position: absolute; z-index: 60; inset: 0; background: rgba(8, 9, 12, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><section role="alertdialog" aria-modal="true" aria-labelledby="reset-titulo" aria-describedby="reset-texto" onClick={(e) => e.stopPropagation()} style={S("background: #1C1F27; border-radius: 20px 20px 0 0; padding: 28px 24px 28px; display: flex; flex-direction: column; gap: 16px")}><h2 id="reset-titulo" style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{"Apagar todo o progresso?"}</h2><p id="reset-texto" style={S("margin: 0; font-size: 14px; line-height: 20px; color: #C3C8D4")}>{"Moedas, cartas, shinies, essência, time, torneios, energia, estatísticas e conquistas voltam ao início. Não dá para desfazer."}</p><div style={S("display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 8px")}><button type="button" autoFocus onClick={v.cancelReset} style={S("height: 48px; border-radius: 12px; border: 1px solid #3A3F4C; background: transparent; color: #F2F3F5; font-size: 15px; font-weight: 600; cursor: pointer")}>{"Cancelar"}</button><button type="button" onClick={v.doReset} style={S("height: 48px; border-radius: 12px; border: 0; background: #FF6B6B; color: #12141A; font-size: 15px; font-weight: 700; cursor: pointer")}>{"Apagar tudo"}</button></div></section></div>) : null}{v.avatar.isOpen ? (<div onClick={v.avatar.close} className="sheet-bg" style={S("position: absolute; z-index: 60; inset: 0; background: rgba(8, 9, 12, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><section role="dialog" aria-modal="true" aria-label="Escolher sprite do treinador" onClick={(e) => e.stopPropagation()} style={S("height: 86%; background: #1C1F27; border-radius: 20px 20px 0 0; padding: 16px 16px 0; display: flex; flex-direction: column; gap: 12px; border-top: 3px solid " + (v.trainer.color || "#FFD45C"))}><div style={S("display: flex; align-items: center; justify-content: space-between")}><h2 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{"Escolha seu treinador"}</h2><button type="button" onClick={v.avatar.close} aria-label="Fechar" style={S("width: 44px; height: 44px; margin: -8px -8px -8px 0; border: 0; background: transparent; color: #C3C8D4; font-size: 24px; cursor: pointer")}>{"×"}</button></div><div className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding-bottom: 20px")}><div style={S("display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px")}>{v.avatar.items.map((a) => (<button key={a.id} type="button" onClick={a.pick} aria-pressed={a.on} aria-label={a.name} style={S("min-width: 0; height: 92px; padding: 0; border-radius: 12px; border: 2px solid " + (a.on ? "#FFD45C" : "transparent") + "; background: #262A35; display: flex; align-items: center; justify-content: center; overflow: hidden; cursor: pointer")}><img src={a.src} width="88" height="88" loading="lazy" alt="" draggable="false" style={S("display: block; flex-shrink: 0; image-rendering: pixelated")} /></button>))}</div></div></section></div>) : null}</div></>);
};

export default Component;
