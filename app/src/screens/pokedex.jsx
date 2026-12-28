// Gerado a partir de Main.dc.html (protótipo). Lógica original preservada.
/* eslint-disable */
import React from 'react';
import { DCLogic, S } from '../dc.js';
import { DATA } from '../species-data.js';
import { SHINY_CSS, shinyName, shinyCls, hasShiny, isShiny, setShiny } from '../shiny.js';
import { CardFx, tintFor } from '../cardfx.jsx';
import { achList, ACH_LEVELS } from '../achievements.js';

const CSS = "\n.card-shine{position:absolute;inset:0;border-radius:4px;pointer-events:none;z-index:5;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 47%,rgba(255,229,138,.25) 52%,transparent 64%);background-size:250% 100%;background-repeat:no-repeat;mix-blend-mode:screen;animation:card-shine 2.8s ease-in-out infinite}@keyframes card-shine{from{background-position:130% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion: reduce){.card-shine{animation:none;background-position:50% 0;opacity:.5}}\nbody{margin:0;background:#0B0D12}\na{color:#A4A9B6}a:hover{color:#F2F3F5}\n.spr{background-image:url(assets/sprites.png?v=254);background-size:1040px 8000px;background-repeat:no-repeat;image-rendering:pixelated}\n.spr-lg{background-image:url(assets/sprites.png?v=254);background-size:1560px 12000px;background-repeat:no-repeat;image-rendering:pixelated}\n.scroll::-webkit-scrollbar{display:none}\nbutton{font-family:inherit}\n.frame-rare,.frame-leg{position:absolute;box-sizing:border-box;border-radius:7px;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.frame-rare::before,.frame-leg::before{content:'';position:absolute;left:50%;top:50%;width:440px;height:440px;margin:-220px 0 0 -220px;animation:frame-spin linear infinite}\n/* rara: contorno prateado com dois feixes brancos largos dando a volta */\n.frame-rare{inset:-3px;padding:4px}\n.frame-rare::before{background:conic-gradient(#8C96AA 0deg,#8C96AA 95deg,#fff 150deg,#DDE6FF 175deg,#8C96AA 215deg,#8C96AA 275deg,#fff 330deg,#DDE6FF 355deg,#8C96AA 360deg);animation-duration:1.4s}\n/* lendária: arco-íris dourado girando + glow pulsando por fora */\n.frame-leg{inset:-4px;padding:4px}\n.frame-leg::before{background:conic-gradient(#FFD45C,#FF8A3D,#FFF3B0,#B57EDC,#7EE2FF,#FFF3B0,#FFD45C);animation-duration:1.8s}\n.glow-leg{position:absolute;inset:-4px;border-radius:8px;pointer-events:none;animation:leg-glow 1.2s ease-in-out infinite alternate}\n@keyframes frame-spin{to{transform:rotate(360deg)}}\n@keyframes leg-glow{from{box-shadow:0 0 8px 2px rgba(255,212,92,.45)}to{box-shadow:0 0 26px 8px rgba(255,212,92,.9)}}\n.ach-toast{animation:ach-in .55s cubic-bezier(.2,1.35,.4,1) both}@keyframes ach-in{from{transform:translateY(-140%) scale(.92);opacity:0}to{transform:none;opacity:1}}.ach-toast>svg{animation:ach-cup .6s .3s cubic-bezier(.2,1.4,.4,1) both}@keyframes ach-cup{0%{transform:scale(0) rotate(-35deg)}70%{transform:scale(1.25) rotate(10deg)}100%{transform:none}}.ach-toast.ach-out{animation:ach-out .35s ease-in both}@keyframes ach-out{from{transform:none;opacity:1}to{transform:translateY(-140%) scale(.95);opacity:0}}@media (prefers-reduced-motion: reduce){.ach-toast,.ach-toast>svg,.ach-toast.ach-out{animation:none}}\n";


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
// Energia: cada batalha gasta 1; volta 1 a cada ~3 min de tempo real, até 234 (0 a 234 em 12 h).
// 234 = sessão de 2h30 no ritmo observado (~1,9 batalha por minuto), contando o que recarrega durante a sessão.
const ENERGY_MAX = 234;
const ENERGY_MS = Math.round((12 * 60 * 60 * 1000) / ENERGY_MAX); // 0 ao máximo em 12 h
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
const RARITIES = [
  { key: 'common', name: 'Comum', color: '#F2F3F5' },
  { key: 'rare', name: 'Rara', color: '#F2F3F5' },
  { key: 'legendary', name: 'Lendária', color: '#F2F3F5' }
];
const TIERS = [null,
  { name: 'Bronze', color: '#C98A4B' }, { name: 'Prata', color: '#C0C0C0' }, { name: 'Ouro', color: '#FFD700' },
  { name: 'Esmeralda', color: '#2ECC71' }, { name: 'Safira', color: '#2E6DEB' }, { name: 'Rubi', color: '#E8283E' },
  { name: 'Ametista', color: '#F72BB0' }, { name: 'Diamante', color: '#B9F2FF' }];
const TYPES = { normal: 'Normal', fire: 'Fogo', water: 'Água', grass: 'Grama', electric: 'Elétrico', ice: 'Gelo', fighting: 'Lutador', poison: 'Venenoso', ground: 'Terra', flying: 'Voador', psychic: 'Psíquico', bug: 'Inseto', rock: 'Pedra', ghost: 'Fantasma', dragon: 'Dragão', dark: 'Sombrio', steel: 'Aço' };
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
// Forma do selo de OVR por nível: o nº de lados sobe com o nível (bronze = círculo, prata = 3 … diamante = 9).
const SHAPES = [null, {"clip": "circle(45.4% at 50% 50%)", "pad": 0, "name": "Círculo"}, {"clip": "polygon(50.0% 0.0%, 100.0% 100.0%, 0.0% 100.0%)", "pad": 9, "name": "Triângulo"}, {"clip": "polygon(90.3% 9.7%, 90.3% 90.3%, 9.7% 90.3%, 9.7% 9.7%)", "pad": 0, "name": "Quadrado"}, {"clip": "polygon(50.0% 1.5%, 98.5% 38.6%, 80.0% 98.5%, 20.0% 98.5%, 1.5% 38.6%)", "pad": 2, "name": "Pentágono"}, {"clip": "polygon(73.3% 3.4%, 96.6% 50.0%, 73.3% 96.6%, 26.7% 96.6%, 3.4% 50.0%, 26.7% 3.4%)", "pad": 0, "name": "Hexágono"}, {"clip": "polygon(50.0% 3.1%, 87.6% 21.7%, 96.8% 63.4%, 70.9% 96.8%, 29.1% 96.8%, 3.1% 63.4%, 12.4% 21.7%)", "pad": 0, "name": "Heptágono"}, {"clip": "polygon(68.3% 5.8%, 94.2% 31.7%, 94.2% 68.3%, 68.3% 94.2%, 31.7% 94.2%, 5.8% 68.3%, 5.8% 31.7%, 31.7% 5.8%)", "pad": 0, "name": "Octógono"}, {"clip": "polygon(50.0% 3.8%, 80.2% 14.9%, 96.2% 43.2%, 90.7% 75.3%, 66.1% 96.2%, 33.9% 96.2%, 9.3% 75.3%, 3.8% 43.2%, 19.8% 14.9%)", "pad": 0, "name": "Eneágono"}]; // formas encolhidas para ter o mesmo peso visual (o triângulo usa a caixa inteira)
const COLS = 13;
const BY_ID = {};
DATA.forEach((d) => { BY_ID[d[0]] = d; });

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
    name: shinyName(d), sprCls: shinyCls(d[0]), ovr: c[4], hp: c[0], atk: c[1], def: c[2], spe: c[3],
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

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { own: 'have', rarity: -1, peek: null, tier: 0, sort: 'dex', selected: null, rev: 0, asking: false, toast: '' };
    // Vindo do "Localizar na Pokédex" do Meu Time: já abre o modal da carta
    try {
      const o = JSON.parse(sessionStorage.getItem('put.openDex') || 'null');
      sessionStorage.removeItem('put.openDex');
      if (o && BY_ID[o.id]) Object.assign(this.state, { selected: o.id });
    } catch (e) { /* ignora */ }
  }

  // cartas novas tiradas na Loja aparecem aqui sem recarregar
  componentDidMount() { this.stopSync = onSaveChange(() => this.setState({ rev: this.state.rev + 1 })); }

  componentWillUnmount() { if (this.stopSync) this.stopSync(); }

  sprite(id, cell) {
    const i = id - 1;
    return { bx: -(i % COLS) * cell, by: -Math.floor(i / COLS) * cell };
  }

  renderVals() {
    const { rarity, tier, sort, selected } = this.state; // rarity: filtro (−1 = todas)
    // cada espécie aparece uma vez, na raridade da sua carta (a que você não tem aparece como comum)
    const vr = (d) => Math.max(0, rarityOf(d));
    const R = RARITIES[Math.max(0, rarity)];
    const owned = DATA.filter((d) => rarityOf(d) >= 0).length;

    const rarityTabs = [{ name: 'Todas', ball: '', color: '#A4A9B6', i: -1 }].concat(RARITIES.map((r, i) => ({ name: r.name, ball: BALLS[i], color: r.color, i })))
      .map((r) => {
        const active = r.i === rarity;
        return {
          name: r.name,
          ball: r.ball, hasBall: !!r.ball,
          count: r.i < 0 ? owned : DATA.filter((d) => rarityOf(d) === r.i).length,
          active: active ? 'true' : 'false',
          bg: active ? r.color + '26' : '#1C1F27',
          border: active ? r.color : '#2E3340',
          fg: active ? r.color : '#F2F3F5',
          pick: () => this.setState({ rarity: r.i, tier: 0, own: r.i >= 0 ? 'have' : this.state.own, selected: null })
        };
      });

    // filtro de raridade: só as cartas que você tem nessa raridade
    const byRarity = rarity < 0 ? DATA : DATA.filter((d) => rarityOf(d) === rarity);
    const tierChips = [{ label: 'Todos', color: '#A4A9B6', t: 0, clip: 'none' }]
      .concat(TIERS.slice(1).map((t, i) => ({ label: t.name, color: t.color, t: i + 1, clip: SHAPES[i + 1].clip })))
      .map((c) => {
        const n = c.t === 0 ? byRarity.length : byRarity.filter((d) => d[4][vr(d)][5] === c.t).length;
        const active = c.t === tier;
        return {
          label: c.label + ' ' + n,
          color: c.color,
          clip: c.clip,
          active: active ? 'true' : 'false',
          bg: active ? '#2E3340' : 'transparent',
          border: active ? c.color : '#2E3340',
          pick: () => this.setState({ tier: c.t })
        };
      });

    const own = this.state.own;
    const byTier = byRarity.filter((d) => tier === 0 || d[4][vr(d)][5] === tier);
    // filtro de posse: todas, só as que você tem, só as que faltam
    const haveN = byTier.filter((d) => rarityOf(d) >= 0).length;
    const ownTabs = [['all', 'Todas', byTier.length], ['have', 'Tenho', haveN], ['missing', 'Faltam', byTier.length - haveN]].map(([key, name, n]) => ({
      label: name + ' ' + n, active: own === key ? 'true' : 'false',
      bg: own === key ? '#2E3340' : 'transparent', fg: own === key ? '#F2F3F5' : '#A4A9B6',
      pick: () => this.setState({ own: key })
    }));
    let list = byTier.filter((d) => own === 'all' || (own === 'have') === (rarityOf(d) >= 0));
    if (sort === 'ovr') list = list.slice().sort((a, b) => b[4][vr(b)][4] - a[4][vr(a)][4] || a[0] - b[0]);

    const cards = list.map((d) => {
      const r = vr(d);
      const c = d[4][r];
      const t = TIERS[c[5]];
      const has = rarityOf(d) >= 0;
      return Object.assign(cardVals(d, r, { owned: has }), {
        opacity: has ? 1 : 0.6,
        aria: shinyName(d) + ', ' + RARITIES[r].name + ', OVR ' + c[4] + ', ' + t.name + (has ? '' : ', não obtido'),
        open: () => this.setState({ selected: d[0], peek: null, asking: false, toast: '' })
      });
    });

    let sel = null;
    if (selected) {
      const d = BY_ID[selected];
      const mine = rarityOf(d);
      const rarity = this.state.peek !== null ? this.state.peek : Math.max(0, mine); // raridade vista no detalhe
      const R = RARITIES[rarity];
      const c = d[4][rarity];
      const t = TIERS[c[5]];
      const has = !!c[6];
      const sp = this.sprite(d[0], 120);
      sel = Object.assign({
        num: String(d[0]).padStart(3, '0'),
        name: shinyName(d), sprCls: shinyCls(d[0]),
        shinyShow: mine >= 0 && hasShiny(d[0]), shinyOn: isShiny(d[0]),
        shinyToggle: () => { setShiny(d[0], !isShiny(d[0])); this.setState({ rev: this.state.rev + 1 }); },
        types: d[2].split('/').map((k) => TYPES[k] || k).join(' / '),
        ovr: c[4],
        tierName: t.name,
        tierColor: t.color,
        badgeFg: '#12141A',
        clip: SHAPES[c[5]].clip,
        padLg: SHAPES[c[5]].pad * 1.6,
        rarityName: R.name, rarityIdx: rarity,
        filter: has ? 'none' : 'grayscale(1) brightness(0.45)',
        bx: sp.bx, by: sp.by,
        stats: [['HP', c[0]], ['ATK', c[1]], ['DEF', c[2]], ['VEL', c[3]]].map(([label, value]) => ({ label, value })),
        ladder: RARITIES.map((r, i) => ({
          rarity: r.name + (i === mine ? ' ✓' : ''),
          ball: BALLS[i],
          ovr: d[4][i][4],
          tier: TIERS[d[4][i][5]].name,
          tierColor: TIERS[d[4][i][5]].color,
          clip: SHAPES[d[4][i][5]].clip,
          active: i === rarity ? 'true' : 'false',
          border: i === rarity ? r.color : '#2E3340',
          borderW: i === rarity ? 2 : 1,
          bg: i === rarity ? '#262A35' : 'transparent',
          pick: () => this.setState({ peek: i, asking: false, toast: '' })
        }))
      });
      // Aprimorar carta com essência (a essência vem das repetidas nos pacotes)
      const essence = essenceFor(d, rarity);
      const upCost = upgradeCost(d, rarity);
      const enough = savedEssence() >= upCost;
      const canUp = has && rarity < 2 && enough;
      Object.assign(sel, {
        canScrap: has,
        essence: fmtGold(essence),
        notAsking: true, // essência agora só vem de cartas repetidas nos pacotes: sem desfazer carta
        upCost: fmtGold(upCost),
        upDisabled: canUp ? 'false' : 'true', upCursor: canUp ? 'pointer' : 'not-allowed',
        upBg: canUp ? '#4C9BEA' : '#262A35', upFg: canUp ? '#12141A' : '#6B7180',
        upNote: mine < 0 ? 'Você ainda não tem este Pokémon'
          : rarity < mine ? 'Sua carta já é ' + RARITIES[mine].name.toLowerCase()
          : rarity > mine ? 'Prévia: sua carta é ' + RARITIES[mine].name.toLowerCase()
          : rarity >= 2 ? 'Já é lendária: raridade máxima'
          : !enough ? 'Falta ' + fmtGold(upCost - savedEssence()) + ' de essência'
          : 'Vira ' + RARITIES[rarity + 1].name.toLowerCase() + ' · OVR ' + d[4][rarity + 1][4],
        upgrade: () => {
          if (!canUp || !upgradeCard(d, rarity)) return;
          this.setState({ peek: null, asking: false, toast: d[1] + ' agora é ' + RARITIES[rarity + 1].name.toLowerCase() + '!', rev: this.state.rev + 1 });
        },
        hasToast: !!this.state.toast, toast: this.state.toast, toastEss: this.state.toast.charAt(0) === '+'
      });
    }

    return {
      rarityTabs,
      tierChips,
      cards,
      rarityColor: rarity < 0 ? '#FFD45C' : R.color,
      rarityBall: BALLS[sel ? sel.rarityIdx : 0],
      ownedLabel: owned + '/' + DATA.length + ' Pokémon obtidos',
      ownedPct: Math.round((100 * owned) / DATA.length),
      ownTabs,
      sortLabel: sort === 'dex' ? 'Ordem: Nº' : 'Ordem: OVR',
      toggleSort: () => this.setState({ sort: sort === 'dex' ? 'ovr' : 'dex' }),
      hasSelected: !!sel,
      sel: sel || { stats: [], ladder: [] },
      essenceLabel: fmtGold(savedEssence()),
      close: () => this.setState({ selected: null, asking: false, toast: '' })
    };
  }
}
installAchToasts(Component);


Component.prototype.render = function () {
  const v = this.renderVals() || {};
  return (<><style>{CSS + SHINY_CSS}</style><div style={S("width: 390px; height: 844px; position: relative; overflow: hidden; background: #12141A; color: #F2F3F5; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column")}>{v.achOn ? (<><div role="status" className={String(v.achCls ?? "ach-toast")} style={S("position: absolute; z-index: 200; top: 14px; left: 16px; right: 16px; display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 14px; background: #1C1F27; border: 1px solid #FACC15; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5); pointer-events: none")}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M8 4h8v5a4 4 0 0 1-8 0z"></path><path d="M8 6H5a2 2 0 0 0 0 4h3"></path><path d="M16 6h3a2 2 0 0 1 0 4h-3"></path><path d="M12 13v4"></path><path d="M8 20h8"></path><path d="M9 17h6v3H9z"></path></svg><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px")}><span style={S("font-size: 11px; font-weight: 700; letter-spacing: 0.5px; color: #FACC15")}>{"CONQUISTA DESBLOQUEADA"}<span role="img" aria-label={String(v.achRewardAria ?? "")} style={S("display: inline-flex; align-items: center; gap: 4px; margin-left: 8px; color: #B57EDC")}>{v.achReward}<span aria-hidden="true" style={S("width: 9px; height: 9px; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span></span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; color: #F2F3F5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achName}</span><span style={S("font-size: 12px; color: #A4A9B6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achDesc}</span></span></div></>) : null}<header style={S("padding: 20px 20px 12px; display: flex; flex-direction: column; gap: 10px")}><div style={S("display: flex; align-items: center; justify-content: space-between")}><h1 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 700; letter-spacing: -0.5px")}>{"Pokédex"}</h1></div><span style={S("font-size: 12px; color: #A4A9B6; margin-bottom: -4px")}>{v.ownedLabel}</span><div style={S("height: 6px; border-radius: 3px; background: #262A35; overflow: hidden")}><div style={S("height: 6px; width: " + String(v.ownedPct ?? "") + "%; background: " + String(v.rarityColor ?? "") + "; border-radius: 3px")}></div></div></header><nav aria-label="Raridade" style={S("padding: 0 16px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px")}>{(v.rarityTabs || []).map((tab, __i2) => (<React.Fragment key={__i2}><button type="button" onClick={tab.pick} aria-pressed={String(tab.active ?? "")} style={S("height: 52px; border-radius: 12px; border: 1px solid " + String(tab.border ?? "") + "; background: " + String(tab.bg ?? "") + "; color: " + String(tab.fg ?? "") + "; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; cursor: pointer; padding: 0")}><span style={S("font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 5px")}>{tab.hasBall ? (<img src={String(tab.ball ?? "")} width="14" height="14" alt="" style={S("flex-shrink: 0")} />) : null}{tab.name}</span><span style={S("font-size: 11px; opacity: 0.85")}>{tab.count}</span></button></React.Fragment>))}</nav><div className="scroll" style={S("padding: 12px 16px 4px; display: flex; gap: 6px; overflow-x: auto; flex-shrink: 0")}>{(v.tierChips || []).map((chip, __i2) => (<React.Fragment key={__i2}><button type="button" onClick={chip.pick} aria-pressed={String(chip.active ?? "")} style={S("flex-shrink: 0; height: 32px; padding: 0 12px; border-radius: 16px; border: 1px solid " + String(chip.border ?? "") + "; background: " + String(chip.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; cursor: pointer")}><span aria-hidden="true" style={S("width: 11px; height: 11px; flex-shrink: 0; background: " + String(chip.color ?? "") + "; clip-path: " + String(chip.clip ?? ""))}></span>{chip.label}{" "}</button></React.Fragment>))}</div><div style={S("padding: 8px 16px; display: flex; align-items: center; justify-content: space-between")}><div role="group" aria-label="Filtrar por posse" style={S("display: flex; gap: 4px; padding: 3px; border-radius: 10px; background: #1C1F27")}>{(v.ownTabs || []).map((o, __i3) => (<React.Fragment key={__i3}><button type="button" onClick={o.pick} aria-pressed={String(o.active ?? "")} style={S("height: 28px; padding: 0 9px; border-radius: 7px; border: 0; background: " + String(o.bg ?? "") + "; color: " + String(o.fg ?? "") + "; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap")}>{o.label}</button></React.Fragment>))}</div><button type="button" onClick={v.toggleSort} style={S("height: 32px; padding: 0 10px; border-radius: 8px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; font-size: 12px; cursor: pointer")}>{v.sortLabel}</button></div><main className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding: 0 16px 16px")}><div style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{(v.cards || []).map((c, __i3) => (<React.Fragment key={__i3}><button type="button" onClick={c.open} aria-label={String(c.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; width: 100%; border: 2px solid " + String(c.tierColor ?? "") + "; cursor: pointer; opacity: " + String(c.opacity ?? ""))}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={c.fxR} tier={c.fxTier} owned={c.fxOwned} /><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span><span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className={"spr" + (c.sprCls || "")} aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span></button></React.Fragment>))}</div></main><nav aria-label="Navegação principal" style={S("height: 72px; flex-shrink: 0; border-top: 1px solid #262A35; background: #15171E; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr))")}><a href="#time" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"></rect><rect x="14" y="4" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>{"Meu Time"}</a><a href="#batalhar" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path></svg>{"Batalhar"}</a><a href="#pacote" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"></rect><path d="M9 7V5a3 3 0 0 1 6 0v2"></path></svg>{"Loja"}</a><a href="#pokedex" aria-current="page" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #FFD45C; font-weight: 600")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6"></path><path d="M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg>{"Pokédex"}</a><a href="#perfil" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>{"Perfil"}</a></nav>{v.hasSelected ? (<><div className="sheet-bg" style={S("position: absolute; z-index: 20; inset: 0; background: rgba(5, 6, 9, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><button type="button" onClick={v.close} aria-label="Fechar detalhes" style={S("flex: 1; border: 0; background: transparent; cursor: pointer")}></button><section aria-label="Detalhes da carta" style={S("background: #1C1F27; border-radius: 20px 20px 0 0; padding: 20px 20px 24px; display: flex; flex-direction: column; gap: 16px; border-top: 3px solid " + String(v.sel.tierColor ?? ""))}><div style={S("display: flex; gap: 16px; align-items: center")}><span className={"spr-lg" + (v.sel.sprCls || "")} aria-hidden="true" style={S("width: 120px; height: 120px; border-radius: 12px; flex-shrink: 0; background-position: " + String(v.sel.bx ?? "") + "px " + String(v.sel.by ?? "") + "px; filter: " + String(v.sel.filter ?? "") + "; border: 2px solid " + String(v.sel.tierColor ?? ""))}></span><div style={S("display: flex; flex-direction: column; gap: 6px; min-width: 0")}><span style={S("font-size: 12px; color: #A4A9B6")}>{"#"}{v.sel.num}{" · "}{v.sel.types}</span><h2 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700")}>{v.sel.name}</h2><div style={S("display: flex; align-items: center; gap: 8px")}><span style={S("position: relative; width: 52px; height: 52px; flex-shrink: 0; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(v.sel.tierColor ?? "") + "; clip-path: " + String(v.sel.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(v.sel.padLg ?? "") + "px; color: " + String(v.sel.badgeFg ?? "") + "; font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; line-height: 1")}>{v.sel.ovr}</span></span><span style={S("font-size: 12px; line-height: 16px")}>{v.sel.tierName}<br /><span style={S("display: inline-flex; align-items: center; gap: 4px")}><img src={String(v.rarityBall ?? "")} width="12" height="12" alt="" style={S("flex-shrink: 0")} />{v.sel.rarityName}</span></span></div></div></div><div style={S("display: flex; flex-direction: column; gap: 8px")}>{(v.sel.stats || []).map((st, __i5) => (<React.Fragment key={__i5}><div style={S("display: grid; grid-template-columns: 36px 28px minmax(0, 1fr); align-items: center; gap: 8px")}><span style={S("font-size: 12px; color: #A4A9B6; font-weight: 600")}>{st.label}</span><span style={S("font-size: 14px; font-weight: 700; text-align: right")}>{st.value}</span><div style={S("height: 8px; border-radius: 4px; background: #262A35; overflow: hidden")}><div style={S("height: 8px; width: " + String(st.value ?? "") + "%; background: " + String(v.sel.tierColor ?? "") + "; border-radius: 4px")}></div></div></div></React.Fragment>))}</div><div style={S("display: flex; flex-direction: column; gap: 8px")}><span style={S("font-size: 12px; color: #A4A9B6")}>{"Raridades (toque para ver · ✓ = a sua)"}</span><div style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px")}>{(v.sel.ladder || []).map((l, __i6) => (<React.Fragment key={__i6}><button type="button" onClick={l.pick} aria-pressed={String(l.active ?? "")} style={S("border-radius: 10px; border: " + String(l.borderW ?? "") + "px solid " + String(l.border ?? "") + "; background: " + String(l.bg ?? "") + "; color: #F2F3F5; cursor: pointer; padding: 6px 4px; display: flex; flex-direction: column; align-items: center; gap: 2px")}><span style={S("font-size: 11px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px")}><img src={String(l.ball ?? "")} width="11" height="11" alt="" style={S("flex-shrink: 0")} />{l.rarity}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 700; color: " + String(l.tierColor ?? ""))}>{l.ovr}</span><span style={S("font-size: 10px; color: #A4A9B6; display: flex; align-items: center; gap: 4px")}><span aria-hidden="true" style={S("width: 9px; height: 9px; flex-shrink: 0; background: " + String(l.tierColor ?? "") + "; clip-path: " + String(l.clip ?? ""))}></span>{l.tier}</span></button></React.Fragment>))}</div></div>{v.sel.shinyShow ? (<button type="button" role="switch" aria-checked={v.sel.shinyOn} onClick={v.sel.shinyToggle} style={S("height: 44px; padding: 0 14px; border-radius: 12px; border: 1px solid " + (v.sel.shinyOn ? "#FFD45C" : "#2E3340") + "; background: #262A35; color: #F2F3F5; font-size: 14px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; cursor: pointer")}>{"Usar shiny"}<span aria-hidden="true" style={S("width: 40px; height: 24px; border-radius: 12px; padding: 3px; box-sizing: border-box; display: flex; transition: background 150ms; background: " + (v.sel.shinyOn ? "#FFD45C" : "#3A3F4C"))}><span style={S("width: 18px; height: 18px; border-radius: 9px; background: " + (v.sel.shinyOn ? "#12141A" : "#A4A9B6") + "; transition: transform 150ms; transform: translateX(" + (v.sel.shinyOn ? 16 : 0) + "px)")}></span></span></button>) : null}{v.sel.canScrap ? (<><div style={S("display: flex; flex-direction: column; gap: 8px; padding-top: 12px; border-top: 1px solid #262A35")}>{v.sel.notAsking ? (<><button type="button" onClick={v.sel.upgrade} aria-disabled={String(v.sel.upDisabled ?? "")} style={S("min-height: 48px; border-radius: 12px; border: 0; background: " + String(v.sel.upBg ?? "") + "; color: " + String(v.sel.upFg ?? "") + "; font-size: 15px; font-weight: 700; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; padding: 6px; cursor: " + String(v.sel.upCursor ?? ""))}><span style={S("display: flex; align-items: center; gap: 7px")}>{"Aprimorar carta por "}<span aria-hidden="true" style={S("width: 12px; height: 12px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span>{v.sel.upCost}</span><span style={S("font-size: 11px; font-weight: 500; opacity: 0.85")}>{v.sel.upNote}</span></button></>) : null}</div></>) : null}{v.sel.hasToast ? (<><span role="status" style={S("align-self: center; height: 32px; padding: 0 14px; border-radius: 16px; background: rgba(181,126,220,0.18); color: #E2C8F5; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 6px")}>{v.sel.toastEss ? (<><span aria-hidden="true" style={S("width: 10px; height: 10px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></>) : null}{v.sel.toast}</span></>) : null}</section></div></>) : null}</div></>);
};

export default Component;
