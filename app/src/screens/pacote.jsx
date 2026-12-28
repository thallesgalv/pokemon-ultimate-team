// Gerado a partir de Pacote.dc.html (protótipo). Lógica original preservada.
/* eslint-disable */
import React from 'react';
import { DCLogic, S } from '../dc.js';
import { DATA } from '../species-data.js';
import { PACKS as PACK_LIST, swipeReveals } from '../packs.js';
import { luckLabel, luckyOdds, tierGlow, tierGrad, TIER_TEXT_CSS, trainerLevel } from '../luck.js';
import { CardFx, tintFor } from '../cardfx.jsx';
import { achList, ACH_LEVELS } from '../achievements.js';

const CSS = "\n.card-shine{position:absolute;inset:0;border-radius:4px;pointer-events:none;z-index:5;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 47%,rgba(255,229,138,.25) 52%,transparent 64%);background-size:250% 100%;background-repeat:no-repeat;mix-blend-mode:screen;animation:card-shine 2.8s ease-in-out infinite}@keyframes card-shine{from{background-position:130% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion: reduce){.card-shine{animation:none;background-position:50% 0;opacity:.5}}\nbody{margin:0;background:#0B0D12}\na{color:#A4A9B6}a:hover{color:#F2F3F5}\nbutton{font-family:inherit}\n.spr{background-image:url(assets/sprites.png?v=254);background-size:1040px 8000px;background-repeat:no-repeat;image-rendering:pixelated}\n.glow{animation:glow 1.2s ease-in-out infinite alternate}\n@keyframes glow{from{filter:brightness(1)}to{filter:brightness(1.35)}}\n/* abrir: o pacote treme, a tira de cima rasga, o pacote estoura num clarão */\n.pack-open{animation:shake .7s ease-in-out,burst .4s ease-in .8s forwards}\n@keyframes shake{0%,100%{transform:none}15%{transform:rotate(-4deg)}30%{transform:rotate(4deg)}45%{transform:rotate(-3deg) scale(1.02)}60%{transform:rotate(3deg) scale(1.04)}80%{transform:rotate(-1deg) scale(1.06)}}\n@keyframes burst{to{transform:scale(1.3);opacity:0;filter:brightness(2.2)}}\n.tear{animation:tear .45s ease-in .55s forwards}\n@keyframes tear{to{transform:translate(80px,-110px) rotate(30deg);opacity:0}}\n/* cartas: distribuídas uma a uma, viram ao revelar */\n.deal{animation:deal .5s cubic-bezier(.2,.8,.3,1.15) both}\n@keyframes deal{from{transform:translateY(-140px) scale(.55) rotate(-10deg);opacity:0}}\n/* virada 3D: verso e frente numa mesma peça que gira 180° */\n.flipper{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.3,.7,.3,1.2)}\n.face{position:absolute;inset:0;box-sizing:border-box;border-radius:6px;backface-visibility:hidden;-webkit-backface-visibility:hidden}\n.rare-hit{animation:rarehit .9s ease-out .4s}\n@keyframes rarehit{0%{box-shadow:0 0 0 0 rgba(130,190,255,.95)}100%{box-shadow:0 0 0 16px rgba(130,190,255,0)}}\n/* lendária: a carta salta, brilha em dourado e fica com o halo */\n.walkout{animation:walkout 1.5s ease-out .45s}\n@keyframes walkout{0%{transform:scale(1);box-shadow:0 0 0 0 rgba(255,212,92,1)}15%{transform:scale(1.14)}35%{box-shadow:0 0 70px 24px rgba(255,212,92,.85)}60%{transform:scale(1.02)}100%{transform:none;box-shadow:0 0 24px rgba(255,212,92,.6)}}\n.tease{animation:tease .9s ease-in-out infinite alternate}\n@keyframes tease{from{box-shadow:0 0 6px rgba(255,212,92,.25)}to{box-shadow:0 0 22px rgba(255,212,92,.85)}}\n.shine{animation:shine 1.1s ease-in-out .55s both}\n@keyframes shine{from{transform:translateX(-130%)}to{transform:translateX(130%)}}\n.pop-in{animation:popin .4s ease-out both}\n@keyframes popin{from{transform:scale(.7);opacity:0}}\n.shiny-new{font-size:12px;font-weight:800;letter-spacing:.3px;background:linear-gradient(100deg,#7EE2A8 0%,#7EE2A8 35%,#FFFFFF 50%,#FFE58A 55%,#7EE2A8 70%,#7EE2A8 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shiny-new 1.8s linear infinite;filter:drop-shadow(0 0 4px rgba(126,226,168,.55))}\n@keyframes shiny-new{from{background-position:120% 0}to{background-position:-130% 0}}\n.frame-rare,.frame-leg{position:absolute;box-sizing:border-box;border-radius:7px;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.frame-rare::before,.frame-leg::before{content:'';position:absolute;left:50%;top:50%;width:440px;height:440px;margin:-220px 0 0 -220px;animation:frame-spin linear infinite}\n/* rara: contorno prateado com dois feixes brancos largos dando a volta */\n.frame-rare{inset:-3px;padding:4px}\n.frame-rare::before{background:conic-gradient(#8C96AA 0deg,#8C96AA 95deg,#fff 150deg,#DDE6FF 175deg,#8C96AA 215deg,#8C96AA 275deg,#fff 330deg,#DDE6FF 355deg,#8C96AA 360deg);animation-duration:1.4s}\n/* lendária: arco-íris dourado girando + glow pulsando por fora */\n.frame-leg{inset:-4px;padding:4px}\n.frame-leg::before{background:conic-gradient(#FFD45C,#FF8A3D,#FFF3B0,#B57EDC,#7EE2FF,#FFF3B0,#FFD45C);animation-duration:1.8s}\n.glow-leg{position:absolute;inset:-4px;border-radius:8px;pointer-events:none;animation:leg-glow 1.2s ease-in-out infinite alternate}\n@keyframes frame-spin{to{transform:rotate(360deg)}}\n@keyframes leg-glow{from{box-shadow:0 0 8px 2px rgba(255,212,92,.45)}to{box-shadow:0 0 26px 8px rgba(255,212,92,.9)}}\n.ach-toast{animation:ach-in .55s cubic-bezier(.2,1.35,.4,1) both}@keyframes ach-in{from{transform:translateY(-140%) scale(.92);opacity:0}to{transform:none;opacity:1}}.ach-toast>svg{animation:ach-cup .6s .3s cubic-bezier(.2,1.4,.4,1) both}@keyframes ach-cup{0%{transform:scale(0) rotate(-35deg)}70%{transform:scale(1.25) rotate(10deg)}100%{transform:none}}.ach-toast.ach-out{animation:ach-out .35s ease-in both}@keyframes ach-out{from{transform:none;opacity:1}to{transform:translateY(-140%) scale(.95);opacity:0}}@media (prefers-reduced-motion: reduce){.ach-toast,.ach-toast>svg,.ach-toast.ach-out{animation:none}}\n";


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
  { name: 'Comum', glow: 'none' },
  { name: 'Rara', glow: 'none' },
  { name: 'Lendária', glow: 'none' }
];
const TIERS = [null,
  { name: 'Bronze', color: '#C98A4B' }, { name: 'Prata', color: '#C0C0C0' }, { name: 'Ouro', color: '#FFD700' },
  { name: 'Esmeralda', color: '#2ECC71' }, { name: 'Safira', color: '#2E6DEB' }, { name: 'Rubi', color: '#E8283E' },
  { name: 'Ametista', color: '#F72BB0' }, { name: 'Diamante', color: '#B9F2FF' }];
// Pacotes (src/packs.js) com a cor da copa de cada um
const PACKS = PACK_LIST.map((p) => Object.assign({ priceLabel: fmtGold(p.price), color: TIERS[p.cup].color }, p));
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

// Cartas que um pacote pode dar: espécies das classes do pacote × raridades com chance (cartas 1–3 ou escolha).
// Devolve [obtidas, possíveis] por raridade (null = raridade que não sai nesse pacote).
function packCollection(pack) {
  const classes = Object.keys(pack.odds).map(Number);
  const species = DATA.filter((d) => classes.includes(d[3]));
  return RARITIES.map((r, i) => (pack.rarity[i] || pack.choice[i])
    ? [species.filter((d) => rarityOf(d) >= i).length, species.length] : null); // tem nessa raridade ou acima
}
function packTotal(pack) {
  return packCollection(pack).filter(Boolean).reduce((t, x) => [t[0] + x[0], t[1] + x[1]], [0, 0]);
}
function weighted(pairs) {
  const total = pairs.reduce((n, p) => n + p[1], 0);
  let r = Math.random() * total;
  for (const p of pairs) { r -= p[1]; if (r <= 0) return p[0]; }
  return pairs[pairs.length - 1][0];
}
function pickSpecies(cls, exclude) {
  const pool = DATA.filter((d) => d[3] === cls && !exclude.includes(d[0]));
  return pool[Math.floor(Math.random() * pool.length)];
}
function draw(pack, rarityOdds, exclude, minClass) {
  const classes = Object.entries(pack.odds).map(([c, w]) => [Number(c), w]).filter(([c]) => c >= (minClass || 0));
  const cls = weighted(classes.length ? classes : [[minClass, 1]]);
  const d = pickSpecies(cls, exclude);
  const rarity = weighted(rarityOdds.map((w, i) => [i, w]));
  return { id: d[0], cls, rarity };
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

// Toast de conquista: todas as telas olham o save e avisam quando uma conquista nova fecha.
// Mesma lista da tela Conquistas (só nome, descrição, valor e meta). As já vistas ficam em save.achSeen.
// Mesma lista da tela Conquistas (src/achievements.js): aqui só nome, descrição, valor e meta.
function achDefs() {
  const s = loadSave();
  const won = (s.cups && Array.isArray(s.cups.won)) ? s.cups.won : [];
  return achList({ st: savedStats(), own: (i, r) => ownedNow(s, i, r), won, gold: savedGold(), fmtGold, typeNames: TYPE_NAMES })
    .map((a) => [a[1], a[2], a[3], a[4], a[6]]);
}
// nível de treinador atual: define a sorte nos pacotes
function currentTrainerLevel() {
  const list = achDefs();
  return trainerLevel(list.filter((a) => a[2] >= a[3]).length, list.length);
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

// Preferências da tela (não fazem parte do progresso): aba de pacote e tabela de raridades aberta
const LOJA_PREFS_KEY = 'put-loja';
function lojaPrefs() {
  try { return JSON.parse(window.localStorage.getItem(LOJA_PREFS_KEY) || '{}') || {}; } catch (e) { return {}; }
}
function saveLojaPrefs(patch) {
  try { window.localStorage.setItem(LOJA_PREFS_KEY, JSON.stringify(Object.assign(lojaPrefs(), patch))); } catch (e) { /* sem localStorage */ }
}
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const prefs = lojaPrefs();
    this.state = { pack: Math.max(0, PACKS.findIndex((p) => p.id === prefs.pack)), rarOpen: !!prefs.rarOpen, stage: 'closed', drawn: [], options: [], revealed: [false, false, false], picked: null, gold: savedGold() };
    this.timers = [];
    this.tabsRef = (el) => { this.tabs = el; };
    // roda do mouse também anda na fila de pacotes
    this.tabsWheel = (e) => { if (!e.deltaX) e.currentTarget.scrollLeft += e.deltaY; };
  }

  // deixa o pacote escolhido no meio da fila, com os vizinhos à vista
  centerTab(i, smooth) {
    const nav = this.tabs, tab = nav && nav.children[i];
    if (!tab) return;
    const n = nav.getBoundingClientRect(), t = tab.getBoundingClientRect();
    nav.scrollBy({ left: t.left + t.width / 2 - n.left - n.width / 2, behavior: smooth ? 'smooth' : 'auto' });
  }

  componentDidMount() {
    this.centerTab(this.state.pack, false);
    this.stopSync = onSaveChange(() => this.setState({ gold: savedGold() }));
  }

  componentWillUnmount() { this.clearTimers(); if (this.stopSync) this.stopSync(); }

  clearTimers() { this.timers.forEach(clearTimeout); this.timers = []; }

  later(ms, fn) { this.timers.push(setTimeout(fn, ms)); }

  // animações sempre ligadas, mesmo com "reduzir movimento" no sistema (pedido do projeto)
  reducedMotion() { return false; }

  reveal(k) {
    if (this.state.revealed[k]) return;
    const next = this.state.revealed.slice(); next[k] = true;
    this.setState({ revealed: next });
  }

  // deslizar para o lado revela as cartas uma atrás da outra, no sentido do gesto; a melhor classe do pacote espera o toque
  swipeReveal(dir) {
    const tiers = this.state.drawn.map((c) => DATA.find((d) => d[0] === c.id)[4][c.rarity][5]);
    const ks = swipeReveals(PACKS[this.state.pack], tiers, this.state.revealed);
    (dir < 0 ? ks.reverse() : ks).forEach((k, i) => this.later(i * 130, () => this.reveal(k)));
  }

  swipeHandlers() {
    return {
      onPointerDown: (e) => { this.swipe = e.isPrimary ? { x: e.clientX, y: e.clientY, done: false } : null; },
      onPointerMove: (e) => {
        const s = this.swipe;
        if (!s || s.done || !e.isPrimary || (e.pointerType === 'mouse' && !e.buttons)) return;
        const dx = e.clientX - s.x, dy = e.clientY - s.y;
        if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        s.done = true;
        this.swipeReveal(dx);
      },
      // o clique que o navegador solta no fim do gesto não vira a carta onde ele terminou
      onClickCapture: (e) => { if (e.detail && this.swipe && this.swipe.done) { e.stopPropagation(); e.preventDefault(); this.swipe = null; } }
    };
  }

  open() {
    const pack = PACKS[this.state.pack];
    if (this.state.stage !== 'closed' || this.state.gold < pack.price) return;
    const lucky = Object.assign({}, pack, { odds: luckyOdds(pack.odds, currentTrainerLevel()) }); // sorte do nível de treinador
    const drawn = [0, 1, 2].map(() => draw(lucky, pack.rarity, [], 0));
    const options = [];
    for (let i = 0; i < 3; i++) options.push(draw(lucky, pack.choice, options.map((o) => o.id), 0));
    // sem garantia de classe mínima: cada carta segue só as chances de classe do pacote
    const ovr = (c) => DATA.find((d) => d[0] === c.id)[4][c.rarity][4];
    drawn.sort((a, b) => ovr(a) - ovr(b)); // da pior para a melhor
    // Abertura animada: ~1,3 s de pacote tremendo e estourando, depois as cartas
    const gold = this.state.gold - pack.price;
    // repetida: você já tem a espécie nessa raridade ou acima (ou ela já saiu assim neste pacote) e vira essência.
    // raridade acima da sua: a carta sobe (c.from = raridade que você tinha); espécie nova: entra na coleção.
    const top = {};
    const mark = (c) => {
      const mine = Math.max(rarityOf(DATA.find((d) => d[0] === c.id)), c.id in top ? top[c.id] : -1);
      c.dup = mine >= c.rarity;
      c.from = !c.dup && mine >= 0 ? mine : null;
      return mine;
    };
    drawn.forEach((c) => { mark(c); if (!c.dup) top[c.id] = c.rarity; });
    options.forEach(mark);
    this.setState({ stage: 'opening', drawn, options, revealed: [false, false, false], picked: null, gold });
    writeSave({ gold });
    bumpStats((s) => { for (let i = 0; i < PACKS.length; i++) s.packs[i] = s.packs[i] || 0; s.packs[pack.id]++; s.goldSpent += pack.price; });
    this.later(this.reducedMotion() ? 0 : 1250, () => this.setState({ stage: 'reveal' }));
  }

  view(c, extra) {
    const d = DATA.find((x) => x[0] === c.id);
    const card = d[4][c.rarity];
    const r = RARITIES[c.rarity];
    return Object.assign(cardVals(d, c.rarity, { label: '' }), {
      shadow: r.glow, dupOpacity: c.dup ? 0.5 : 1,
      aria: d[1] + ', ' + r.name + ', OVR ' + card[4] + ', ' + TIERS[card[5]].name
        + (c.dup ? ', já possui' : c.from !== null && c.from !== undefined ? ', sua carta sobe de ' + RARITIES[c.from].name.toLowerCase() + ' para ' + r.name.toLowerCase() : ', nova'),
      dupBadge: !!c.dup, newBadge: !c.dup,
      newText: c.from !== null && c.from !== undefined ? '✦ Aprimorada ✦' : '✦ Nova ✦',
      essGain: c.dup ? fmtGold(essenceFor(d, c.rarity)) : '' // repetida vira essência
    }, extra || {});
  }

  renderVals() {
    const { stage, revealed, picked } = this.state;
    const base = PACKS[this.state.pack], luck = currentTrainerLevel();
    const pack = Object.assign({}, base, { odds: luckyOdds(base.odds, luck) }); // a tela mostra as chances já com a sorte
    const packTabs = PACKS.map((p, i) => ({
      name: p.name, price: p.priceLabel, color: p.color,
      active: i === this.state.pack ? 'true' : 'false',
      disabled: stage !== 'closed',
      opacity: stage !== 'closed' && i !== this.state.pack ? 0.4 : 1,
      bg: i === this.state.pack ? '#262A35' : '#1C1F27',
      border: i === this.state.pack ? p.color : '#2E3340',
      pick: () => { if (stage === 'closed') { this.setState({ pack: i }); saveLojaPrefs({ pack: p.id }); this.centerTab(i, true); } },
      ...(() => { const [o, t] = packTotal(p); return { owned: o + '/' + t, ownedAria: o + ' de ' + t + ' cartas obtidas', ownedColor: o >= t ? '#7EE2A8' : '#A4A9B6' }; })()
    }));
    const drawn = this.state.drawn.map((c, k) => {
      const shown = revealed[k];
      const v = this.view(c, {
        revealed: shown, hidden: !shown, delay: (k * 140) + 'ms',
        shiny: shown && c.rarity >= 1,
        flip: () => this.reveal(k)
      });
      v.rot = shown ? 180 : 0;
      v.dupBadge = shown && !!c.dup; v.newBadge = shown && !c.dup; // selo só depois de virar
      v.frontHidden = shown ? 'false' : 'true';
      if (!shown) {
        v.aria = 'Carta ' + (k + 1) + ', toque para virar';
        // verso na cor da classe da carta (não do pacote); lendária ainda ganha um brilho dourado
        v.backBorder = v.tierColor;
        v.backIcon = v.tierColor;
        v.backBg = 'radial-gradient(circle at 50% 45%, ' + v.tierColor + '55 0%, #262A35 72%)';
        v.shadow = c.rarity >= 2 ? '0 0 14px 2px rgba(255,212,92,.55)' : 'none';
        v.hit = '';
      } else {
        v.backBorder = '#2E3340';
        v.backIcon = v.tierColor;
        v.backBg = '#262A35';
        v.hit = '';
      }
      return v;
    });
    const allRevealed = revealed.every(Boolean);
    const options = this.state.options.map((c, k) => this.view(c, {
      delay: (k * 140) + 'ms',
      selectedAttr: picked === k ? 'true' : 'false',
      lift: picked === k ? 'translateY(-8px)' : 'none',
      shadow: picked === k ? '0 0 0 3px ' + pack.color : RARITIES[c.rarity].glow,
      pick: () => this.setState({ picked: k })
    }));
    // 4ª carta: todas as opções já possui? (a de maior essência fica para o botão grande)
    const opts = this.state.options;
    const allDup = stage === 'choice' && opts.length > 0 && opts.every((c) => c.dup);
    const essOf = (c) => essenceFor(DATA.find((d) => d[0] === c.id), c.rarity);
    const bestEss = allDup ? opts.reduce((b, c, k) => (essOf(c) > essOf(opts[b]) ? k : b), 0) : null;
    const final = stage === 'summary'
      ? this.state.drawn.concat([this.state.options[picked]]).map((c, k) => this.view(c, { delay: (k * 110) + 'ms' }))
      : [];
    return {
      goldLabel: fmtGold(this.state.gold),
      packTabs,
      tabsRef: this.tabsRef, tabsWheel: this.tabsWheel,
      rarOpen: this.state.rarOpen,
      rarChevron: this.state.rarOpen ? 'rotate(180deg)' : 'none',
      toggleRar: () => { const o = !this.state.rarOpen; this.setState({ rarOpen: o }); saveLojaPrefs({ rarOpen: o }); },
      pack: (() => {
        const entries = Object.keys(pack.odds).map(Number);
        const segments = entries.map((c, k) => ({
          name: TIERS[c].name, color: TIERS[c].color, clip: SHAPES[c].clip, pct: pack.odds[c], pctLabel: String(pack.odds[c]).replace('.', ','),
          tip: TIERS[c].name + ': ' + String(pack.odds[c]).replace('.', ',') + '% por carta',
          radius: (k === 0 ? '4px ' : '0 ') + (k === entries.length - 1 ? '4px 4px ' : '0 0 ') + (k === 0 ? '4px' : '0')
        }));
        return {
          name: 'Pacote ' + pack.name, short: pack.name, color: pack.color, price: pack.priceLabel, segments,
          rarityRows: RARITIES.map((r, i) => ({
            name: r.name, ball: BALLS[i],
            cards: pack.rarity[i] ? pack.rarity[i] + '%' : '—', choice: pack.choice[i] ? pack.choice[i] + '%' : '—',
            opacity: pack.rarity[i] || pack.choice[i] ? 1 : 0.45,
            ...(() => { const x = packCollection(pack)[i]; return { owned: x ? x[0] + '/' + x[1] : '—', ownedColor: x && x[0] >= x[1] ? '#7EE2A8' : '#F2F3F5' }; })()
          })),
          chartAria: 'Chance de cada classe por carta: ' + segments.map((g) => g.name + ' ' + String(g.pct).replace('.', ',') + '%').join(', ')

        };
      })(),
      packColor: pack.color,
      luckLabel: 'Sorte ' + luckLabel(luck), luckGrad: tierGrad(TIERS[luck].color), luckGlow: tierGlow(TIERS[luck].color),
      luckAria: 'Sorte ' + luckLabel(luck) + ' na melhor classe, pelo nível de treinador ' + TIERS[luck].name,
      noCoins: stage === 'closed' && this.state.gold < pack.price,
      isClosed: stage === 'closed' || stage === 'opening', opening: stage === 'opening',
      packAnim: stage === 'opening' ? 'pack-open' : 'glow',
      openOpacity: stage === 'opening' ? 0 : 1,
      summaryTitle: (() => {
        const got = stage === 'summary' ? this.state.drawn.concat([this.state.options[picked]]) : [];
        const n = got.filter((c) => !c.dup && c.from === null).length, up = got.filter((c) => !c.dup && c.from !== null).length;
        const parts = [];
        if (n) parts.push(n === 1 ? '1 carta nova' : n + ' cartas novas');
        if (up) parts.push(up === 1 ? '1 carta subiu' : up + ' cartas subiram');
        return parts.length ? parts.join(' · ') : 'Nenhuma carta nova';
      })(),
      summarySub: '',
      isReveal: stage === 'reveal', isChoice: stage === 'choice', isSummary: stage === 'summary',
      open: () => this.open(),
      drawn,
      revealHint: (() => {
        if (allRevealed) return 'Agora a carta de escolha';
        const tiers = this.state.drawn.map((c) => DATA.find((d) => d[0] === c.id)[4][c.rarity][5]);
        if (swipeReveals(base, tiers, revealed).length) return 'Toque para virar ou deslize para revelar as 3';
        return revealed.filter((r) => !r).length > 1 ? 'As melhores do pacote! Toque para virar' : 'A melhor do pacote! Toque para virar';
      })(),
      swipe: this.swipeHandlers(),
      allRevealed,
      toChoice: () => this.setState({ stage: 'choice' }),
      options,
      noPick: picked === null,
      confirmLabel: allDup ? 'Pegar carta com maior essência' : picked === null ? 'Toque numa carta para escolher' : 'Ficar com ' + options[picked].name,
      confirmBg: allDup || picked !== null ? pack.color : '#262A35',
      confirmFg: allDup || picked !== null ? '#12141A' : '#A4A9B6',
      // as 4 cartas entram na coleção salva (aparecem na Pokédex e em Meu Time)
      // se as 3 opções já são suas, o botão pega a que rende mais essência
      confirm: () => {
        const k = allDup ? bestEss : picked;
        if (k === null) return;
        const got = this.state.drawn.concat([this.state.options[k]]);
        addCards(got);
        // repetidas (já na Pokédex ou já saídas neste pacote) viram essência
        const essGot = got.filter((c) => c.dup).reduce((n, c) => n + essenceFor(DATA.find((d) => d[0] === c.id), c.rarity), 0);
        if (essGot) writeSave({ essence: savedEssence() + essGot });
        bumpStats((s) => got.forEach((c) => { s.pulled[c.rarity]++; }));
        this.setState({ stage: 'summary', essGot, picked: k });
      },
      final,
      canAgain: this.state.gold >= pack.price, // sem moedas para outro pacote igual: some o botão
      again: () => this.clearTimers() || this.setState({ stage: 'closed', drawn: [], options: [], picked: null })
    };
  }
}
installAchToasts(Component);


Component.prototype.render = function () {
  const v = this.renderVals() || {};
  return (<><style>{CSS + TIER_TEXT_CSS}</style><div style={S("width: 390px; height: 844px; position: relative; overflow: hidden; background: #12141A; color: #F2F3F5; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column")}>{v.achOn ? (<><div role="status" className={String(v.achCls ?? "ach-toast")} style={S("position: absolute; z-index: 200; top: 14px; left: 16px; right: 16px; display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 14px; background: #1C1F27; border: 1px solid #FACC15; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5); pointer-events: none")}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M8 4h8v5a4 4 0 0 1-8 0z"></path><path d="M8 6H5a2 2 0 0 0 0 4h3"></path><path d="M16 6h3a2 2 0 0 1 0 4h-3"></path><path d="M12 13v4"></path><path d="M8 20h8"></path><path d="M9 17h6v3H9z"></path></svg><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px")}><span style={S("font-size: 11px; font-weight: 700; letter-spacing: 0.5px; color: #FACC15")}>{"CONQUISTA DESBLOQUEADA"}<span role="img" aria-label={String(v.achRewardAria ?? "")} style={S("display: inline-flex; align-items: center; gap: 4px; margin-left: 8px; color: #B57EDC")}>{v.achReward}<span aria-hidden="true" style={S("width: 9px; height: 9px; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span></span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; color: #F2F3F5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achName}</span><span style={S("font-size: 12px; color: #A4A9B6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achDesc}</span></span></div></>) : null}<nav aria-label="Tipo de pacote" ref={v.tabsRef} onWheel={v.tabsWheel} className="scroll" style={S("flex-shrink: 0; padding: 16px 16px 0; display: flex; gap: 8px; overflow-x: auto; overflow-y: hidden; scrollbar-width: none")}>{(v.packTabs || []).map((p, __i2) => (<React.Fragment key={__i2}><button type="button" onClick={p.pick} aria-pressed={String(p.active ?? "")} style={S("height: 60px; width: 98px; flex-shrink: 0; border-radius: 12px; border: 1px solid " + String(p.border ?? "") + "; background: " + String(p.bg ?? "") + "; color: #F2F3F5; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; cursor: pointer; padding: 0 4px; opacity: " + String(p.opacity ?? ""))}><span style={S("font-size: 12px; font-weight: 600; color: " + String(p.color ?? "") + "; white-space: nowrap; line-height: 1")}>{p.name}</span><span style={S("font-size: 11px; color: #C3C8D4; display: flex; align-items: center; gap: 3px; line-height: 1")}><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{p.price}</span><span aria-label={String(p.ownedAria ?? "")} style={S("font-size: 10px; color: " + String(p.ownedColor ?? "") + "; line-height: 1; font-variant-numeric: tabular-nums; white-space: nowrap")}>{p.owned}</span></button></React.Fragment>))}</nav><main className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding: 16px 12px; display: flex; flex-direction: column; align-items: center; gap: 16px")}>{v.isClosed ? (<><div style={S("flex: 1; display: flex; flex-direction: column; align-items: center; gap: 14px; width: 100%")}><div aria-hidden="true" style={S("position: relative; width: 210px; height: 290px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; transform: scale(0.86); margin: -20px 0")}><div style={S("position: absolute; width: 176px; height: 268px; background: " + String(v.pack.color ?? "") + "; opacity: 0.22; clip-path: polygon(0.00% 0.00%, 3.12% 2.24%, 6.25% 0.00%, 9.38% 2.24%, 12.50% 0.00%, 15.62% 2.24%, 18.75% 0.00%, 21.88% 2.24%, 25.00% 0.00%, 28.12% 2.24%, 31.25% 0.00%, 34.38% 2.24%, 37.50% 0.00%, 40.62% 2.24%, 43.75% 0.00%, 46.88% 2.24%, 50.00% 0.00%, 53.12% 2.24%, 56.25% 0.00%, 59.38% 2.24%, 62.50% 0.00%, 65.62% 2.24%, 68.75% 0.00%, 71.88% 2.24%, 75.00% 0.00%, 78.12% 2.24%, 81.25% 0.00%, 84.38% 2.24%, 87.50% 0.00%, 90.62% 2.24%, 93.75% 0.00%, 96.88% 2.24%, 100.00% 0.00%, 100.00% 100.00%, 96.88% 97.76%, 93.75% 100.00%, 90.62% 97.76%, 87.50% 100.00%, 84.38% 97.76%, 81.25% 100.00%, 78.12% 97.76%, 75.00% 100.00%, 71.88% 97.76%, 68.75% 100.00%, 65.62% 97.76%, 62.50% 100.00%, 59.38% 97.76%, 56.25% 100.00%, 53.12% 97.76%, 50.00% 100.00%, 46.88% 97.76%, 43.75% 100.00%, 40.62% 97.76%, 37.50% 100.00%, 34.38% 97.76%, 31.25% 100.00%, 28.12% 97.76%, 25.00% 100.00%, 21.88% 97.76%, 18.75% 100.00%, 15.62% 97.76%, 12.50% 100.00%, 9.38% 97.76%, 6.25% 100.00%, 3.12% 97.76%, 0.00% 100.00%); transform: translate(-22px, 8px) rotate(-9deg)")}></div><div style={S("position: absolute; width: 176px; height: 268px; background: " + String(v.pack.color ?? "") + "; opacity: 0.4; clip-path: polygon(0.00% 0.00%, 3.12% 2.24%, 6.25% 0.00%, 9.38% 2.24%, 12.50% 0.00%, 15.62% 2.24%, 18.75% 0.00%, 21.88% 2.24%, 25.00% 0.00%, 28.12% 2.24%, 31.25% 0.00%, 34.38% 2.24%, 37.50% 0.00%, 40.62% 2.24%, 43.75% 0.00%, 46.88% 2.24%, 50.00% 0.00%, 53.12% 2.24%, 56.25% 0.00%, 59.38% 2.24%, 62.50% 0.00%, 65.62% 2.24%, 68.75% 0.00%, 71.88% 2.24%, 75.00% 0.00%, 78.12% 2.24%, 81.25% 0.00%, 84.38% 2.24%, 87.50% 0.00%, 90.62% 2.24%, 93.75% 0.00%, 96.88% 2.24%, 100.00% 0.00%, 100.00% 100.00%, 96.88% 97.76%, 93.75% 100.00%, 90.62% 97.76%, 87.50% 100.00%, 84.38% 97.76%, 81.25% 100.00%, 78.12% 97.76%, 75.00% 100.00%, 71.88% 97.76%, 68.75% 100.00%, 65.62% 97.76%, 62.50% 100.00%, 59.38% 97.76%, 56.25% 100.00%, 53.12% 97.76%, 50.00% 100.00%, 46.88% 97.76%, 43.75% 100.00%, 40.62% 97.76%, 37.50% 100.00%, 34.38% 97.76%, 31.25% 100.00%, 28.12% 97.76%, 25.00% 100.00%, 21.88% 97.76%, 18.75% 100.00%, 15.62% 97.76%, 12.50% 100.00%, 9.38% 97.76%, 6.25% 100.00%, 3.12% 97.76%, 0.00% 100.00%); transform: translate(18px, 4px) rotate(7deg)")}></div><div className={String(v.packAnim ?? "")} style={S("position: absolute; width: 176px; height: 268px; background: " + String(v.pack.color ?? "") + "; clip-path: polygon(0.00% 0.00%, 3.12% 2.24%, 6.25% 0.00%, 9.38% 2.24%, 12.50% 0.00%, 15.62% 2.24%, 18.75% 0.00%, 21.88% 2.24%, 25.00% 0.00%, 28.12% 2.24%, 31.25% 0.00%, 34.38% 2.24%, 37.50% 0.00%, 40.62% 2.24%, 43.75% 0.00%, 46.88% 2.24%, 50.00% 0.00%, 53.12% 2.24%, 56.25% 0.00%, 59.38% 2.24%, 62.50% 0.00%, 65.62% 2.24%, 68.75% 0.00%, 71.88% 2.24%, 75.00% 0.00%, 78.12% 2.24%, 81.25% 0.00%, 84.38% 2.24%, 87.50% 0.00%, 90.62% 2.24%, 93.75% 0.00%, 96.88% 2.24%, 100.00% 0.00%, 100.00% 100.00%, 96.88% 97.76%, 93.75% 100.00%, 90.62% 97.76%, 87.50% 100.00%, 84.38% 97.76%, 81.25% 100.00%, 78.12% 97.76%, 75.00% 100.00%, 71.88% 97.76%, 68.75% 100.00%, 65.62% 97.76%, 62.50% 100.00%, 59.38% 97.76%, 56.25% 100.00%, 53.12% 97.76%, 50.00% 100.00%, 46.88% 97.76%, 43.75% 100.00%, 40.62% 97.76%, 37.50% 100.00%, 34.38% 97.76%, 31.25% 100.00%, 28.12% 97.76%, 25.00% 100.00%, 21.88% 97.76%, 18.75% 100.00%, 15.62% 97.76%, 12.50% 100.00%, 9.38% 97.76%, 6.25% 100.00%, 3.12% 97.76%, 0.00% 100.00%); overflow: hidden")}><div style={S("position: absolute; inset: 0; background: linear-gradient(155deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 38%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.38) 100%)")}></div><div style={S("position: absolute; left: 0; right: 0; top: 0; height: 26px; background: repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0 2px, rgba(0,0,0,0) 2px 6px)")}></div><div style={S("position: absolute; left: 0; right: 0; bottom: 0; height: 26px; background: repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0 2px, rgba(0,0,0,0) 2px 6px)")}></div><div style={S("position: absolute; left: 10px; right: 10px; top: 38px; border-top: 2px dashed rgba(18,20,26,0.35)")}></div><div style={S("position: absolute; inset: 52px 0 40px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; color: #12141A")}><svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#12141A" strokeWidth="1.5"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 2px; opacity: 0.75")}>{"PACOTE"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700; line-height: 1; text-align: center; padding: 0 8px")}>{v.pack.short}</span><span style={S("font-size: 12px; font-weight: 600; opacity: 0.75")}>{"4 cartas"}</span></div></div>{v.opening ? (<><div className="tear" style={S("position: absolute; top: 11px; left: 17px; width: 176px; height: 38px; background: " + String(v.pack.color ?? "") + "; filter: brightness(1.15); clip-path: polygon(0% 0%, 6% 6%, 12% 0%, 18% 6%, 25% 0%, 31% 6%, 37% 0%, 43% 6%, 50% 0%, 56% 6%, 62% 0%, 68% 6%, 75% 0%, 81% 6%, 87% 0%, 93% 6%, 100% 0%, 100% 100%, 92% 88%, 84% 100%, 76% 90%, 68% 100%, 60% 88%, 52% 100%, 44% 90%, 36% 100%, 28% 88%, 20% 100%, 12% 90%, 4% 100%, 0% 92%)")}></div></>) : null}</div><div style={S("width: 100%; box-sizing: border-box; border-radius: 14px; background: #1C1F27; padding: 12px 14px; display: flex; flex-direction: column; gap: 10px")}><div style={S("display: flex; align-items: center; justify-content: space-between")}><span style={S("font-size: 13px; font-weight: 600")}>{"Chance de cada classe"}</span><span title={v.luckAria} aria-label={v.luckAria} role="img" className="tier-text" style={S("font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700; background-image: " + v.luckGrad + "; filter: drop-shadow(0 0 6px " + v.luckGlow + ")")}>{v.luckLabel}</span></div><div role="img" aria-label={String(v.pack.chartAria ?? "")} style={S("display: flex; gap: 2px; height: 14px")}>{(v.pack.segments || []).map((g, __i6) => (<React.Fragment key={__i6}><span title={String(g.tip ?? "")} style={S("flex: " + String(g.pct ?? "") + " 1 0; min-width: 4px; background: " + String(g.color ?? "") + "; border-radius: " + String(g.radius ?? ""))}></span></React.Fragment>))}</div><div style={S("display: grid; grid-auto-flow: column; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(" + Math.ceil((v.pack.segments || []).length / 2) + ", auto); gap: 6px 24px")}>{(v.pack.segments || []).map((g, __i6) => (<React.Fragment key={__i6}><span style={S("display: flex; align-items: center; gap: 6px; font-size: 13px")}><span aria-hidden="true" style={S("width: 11px; height: 11px; flex-shrink: 0; background: " + String(g.color ?? "") + "; clip-path: " + String(g.clip ?? ""))}></span><span style={S("color: " + String(g.color ?? "") + "; font-weight: 600")}>{g.name}</span><span style={S("margin-left: auto; color: #F2F3F5; font-variant-numeric: tabular-nums")}>{g.pctLabel}{"%"}</span></span></React.Fragment>))}</div></div><button type="button" onClick={v.open} disabled={v.noCoins} aria-label={v.noCoins ? "Moedas insuficientes para o " + v.pack.name : "Abrir " + String(v.pack.name ?? "") + " por " + String(v.pack.price ?? "") + " moedas"} style={S("opacity: " + String(v.openOpacity ?? "") + "; margin-top: auto; height: 52px; width: 100%; flex-shrink: 0; border-radius: 14px; border: 0; background: " + (v.noCoins ? "#262A35" : v.pack.color) + "; color: " + (v.noCoins ? "#A4A9B6" : "#12141A") + "; font-size: 16px; font-weight: 700; cursor: " + (v.noCoins ? "default" : "pointer") + "; display: flex; align-items: center; justify-content: center; gap: 8px")}>{v.noCoins ? "Moedas insuficientes" : "Abrir"}<span aria-hidden="true" style={S("opacity: 0.5")}>{"·"}</span><span style={S("display: flex; align-items: center; gap: 5px")}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{v.pack.price}</span></button></div></>) : null}{v.isReveal ? (<><div {...v.swipe} style={S("touch-action: pan-y; user-select: none; -webkit-user-select: none; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; width: 100%")}><span style={S("font-size: 14px; color: #C3C8D4")}>{v.revealHint}</span><div style={S("display: grid; grid-template-columns: repeat(3, 118px); gap: 6px")}>{(v.drawn || []).map((c, __i5) => (<React.Fragment key={__i5}><div className="deal" style={S("animation-delay: " + String(c.delay ?? ""))}><button type="button" onClick={c.flip} aria-label={String(c.aria ?? "")} className={String(c.hit ?? "")} style={S("position: relative; display: block; width: 118px; height: 200px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: #F2F3F5; cursor: pointer; perspective: 800px; box-shadow: " + String(c.shadow ?? ""))}><span className="flipper" style={S("transform: rotateY(" + String(c.rot ?? "") + "deg)")}><span className="face" style={S("border: 2px solid " + String(c.backBorder ?? "") + "; background: " + String(c.backBg ?? "") + "; display: flex; align-items: center; justify-content: center")}><svg aria-hidden="true" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={String(c.backIcon ?? "")} strokeWidth="1.4"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg></span><span className="face" aria-hidden={String(c.frontHidden ?? "")} style={S("transform: rotateY(180deg); border: 2px solid " + String(c.tierColor ?? "") + "; background: #1C1F27")}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={c.fxR} tier={c.fxTier} owned={c.fxOwned} /><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span><span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span>{c.shiny ? (<><span aria-hidden="true" style={S("position: absolute; z-index: 4; inset: 0; border-radius: 4px; overflow: hidden; pointer-events: none")}><span className="shine" style={S("position: absolute; inset: 0; background: linear-gradient(110deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 70%)")}></span></span></>) : null}</span></span></button><span style={S("display: block; height: 38px; margin-top: 6px")}>{c.dupBadge ? (<><span className="pop-in" style={S("display: block")}><span style={S("display: block; height: 22px; color: #8A90A0; font-size: 12px; font-weight: 600; line-height: 22px; text-align: center")}>{"Já possui"}</span><span style={S("display: flex; align-items: center; justify-content: center; gap: 4px; height: 16px; color: #C9A3E8; font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; line-height: 16px")}>{"+"}{c.essGain}{" "}<span aria-hidden="true" style={S("width: 9px; height: 9px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span></span></>) : null}{c.newBadge ? (<><span className="pop-in" style={S("display: block; height: 22px; line-height: 22px; text-align: center")}><span className="shiny-new">{c.newText}</span></span></>) : null}</span></div></React.Fragment>))}</div><div style={S("width: 100%; height: 52px; flex-shrink: 0")}>{v.allRevealed ? (<><button type="button" className="pop-in" onClick={v.toChoice} style={S("height: 52px; width: 100%; border-radius: 14px; border: 0; background: " + String(v.packColor ?? "") + "; color: #12141A; font-size: 16px; font-weight: 700; cursor: pointer")}>{"Escolher a 4ª carta"}</button></>) : null}</div></div></>) : null}{v.isChoice ? (<><div style={S("flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; width: 100%")}><div style={S("display: flex; flex-direction: column; align-items: center; gap: 4px")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{"Escolha 1 de 3"}</span><span style={S("font-size: 13px; color: #C3C8D4")}>{"As outras 2 são descartadas"}</span></div><div style={S("display: grid; grid-template-columns: repeat(3, 118px); gap: 6px")}>{(v.options || []).map((c, __i5) => (<React.Fragment key={__i5}><div className="deal" style={S("animation-delay: " + String(c.delay ?? ""))}><button type="button" onClick={c.pick} aria-pressed={String(c.selectedAttr ?? "")} aria-label={String(c.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; width: 118px; display: block; cursor: pointer; border: 2px solid " + String(c.tierColor ?? "") + "; box-shadow: " + String(c.shadow ?? "") + "; transform: " + String(c.lift ?? "") + "; transition: transform 160ms ease-out, box-shadow 160ms ease-out")}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={c.fxR} tier={c.fxTier} owned={c.fxOwned} /><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span><span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span></button>{c.dupBadge ? (<><span style={S("display: block; margin-top: 6px; height: 38px")}><span style={S("display: block; height: 22px; color: #8A90A0; font-size: 12px; font-weight: 600; line-height: 22px; text-align: center")}>{"Já possui"}</span><span style={S("display: flex; align-items: center; justify-content: center; gap: 4px; height: 16px; color: #C9A3E8; font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; line-height: 16px")}>{"+"}{c.essGain}{" "}<span aria-hidden="true" style={S("width: 9px; height: 9px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span></span></>) : null}{c.newBadge ? (<><span style={S("display: block; margin-top: 6px; height: 38px; line-height: 22px; text-align: center")}><span className="shiny-new">{c.newText}</span></span></>) : null}</div></React.Fragment>))}</div><button type="button" onClick={v.confirm} style={S("height: 52px; width: 100%; border-radius: 14px; border: 0; background: " + String(v.confirmBg ?? "") + "; color: " + String(v.confirmFg ?? "") + "; font-size: 16px; font-weight: 700; cursor: pointer")}>{v.confirmLabel}</button></div></>) : null}{v.isSummary ? (<><div style={S("flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; width: 100%")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{v.summaryTitle}</span><div style={S("display: grid; grid-template-columns: repeat(2, 118px); gap: 10px")}>{(v.final || []).map((c, __i5) => (<React.Fragment key={__i5}><div className="pop-in" style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; width: 118px; border: 2px solid " + String(c.tierColor ?? "") + "; box-shadow: " + String(c.shadow ?? "") + "; animation-delay: " + String(c.delay ?? "") + "; opacity: " + String(c.dupOpacity ?? ""))}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={c.fxR} tier={c.fxTier} owned={c.fxOwned} /><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span><span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span></div></React.Fragment>))}</div><div style={S("display: flex; gap: 10px; width: 100%")}><a href="#pokedex" style={S("flex: 1; height: 52px; border-radius: 14px; border: 1px solid #2E3340; color: #F2F3F5; font-size: 15px; font-weight: 600; text-decoration: none; display: flex; align-items: center; justify-content: center")}>{"Ver na Pokédex"}</a>{v.canAgain ? (<><button type="button" onClick={v.again} style={S("flex: 1; height: 52px; border-radius: 14px; border: 0; background: " + String(v.packColor ?? "") + "; color: #12141A; font-size: 15px; font-weight: 700; cursor: pointer")}>{"Abrir outro"}</button></>) : null}</div></div></>) : null}</main><nav aria-label="Navegação principal" style={S("height: 72px; flex-shrink: 0; border-top: 1px solid #262A35; background: #15171E; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr))")}><a href="#time" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"></rect><rect x="14" y="4" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>{"Meu Time"}</a><a href="#batalhar" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path></svg>{"Batalhar"}</a><a href="#pacote" aria-current="page" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #FFD45C; font-weight: 600")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"></rect><path d="M9 7V5a3 3 0 0 1 6 0v2"></path></svg>{"Loja"}</a><a href="#pokedex" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6"></path><path d="M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg>{"Pokédex"}</a><a href="#perfil" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>{"Perfil"}</a></nav></div></>);
};

export default Component;
