// Gerado a partir de Batalhar.dc.html (protótipo). Lógica original preservada.
/* eslint-disable */
import { holdWallet, releaseWallet } from '../walletHold.js';
import React from 'react';
import { DCLogic, S } from '../dc.js';
import { DATA } from '../species-data.js';
import { FOE_ONLY, spriteCell } from '../foe-only.js';
import { mugshotOf } from '../mugshots.js';
import { trainerSpriteOf } from '../trainer-sprites.js';
import { avatarOf, avatarSrc } from '../avatars.js';
import { SHINY_CSS, shinyName, shinyCls, gymXp, addGymWin, shinyChoices, claimShiny, SHINY_GOAL } from '../shiny.js';
import { CardFx, tintFor } from '../cardfx.jsx';
import { CUPS, PHASES, LAST, PHASE_OFFSET, TRAINER_CLASSES, LEADERS, classPool, classGap } from '../league.js';
import { sharedTypes, gymRange, drawGymCap, buildChallenger, foeOvrFor, GYM_COUNTERS } from '../gym.js';
import { achList, ACH_LEVELS, STYLE_TEAMS, styleMinCup, MONO_MIN_CUP } from '../achievements.js';

const CSS = "\n.card-shine{position:absolute;inset:0;border-radius:4px;pointer-events:none;z-index:5;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 47%,rgba(255,229,138,.25) 52%,transparent 64%);background-size:250% 100%;background-repeat:no-repeat;mix-blend-mode:screen;animation:card-shine 2.8s ease-in-out infinite}@keyframes card-shine{from{background-position:130% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion: reduce){.card-shine{animation:none;background-position:50% 0;opacity:.5}}\nbody{margin:0;background:#0B0D12}\na{color:#A4A9B6}a:hover{color:#F2F3F5}\nbutton{font-family:inherit}\n.spr{background-image:url(assets/sprites.png?v=254);background-size:1040px 8000px;background-repeat:no-repeat;image-rendering:pixelated}\n.spr-sm{background-image:url(assets/sprites.png?v=254);background-size:624px 4800px;background-repeat:no-repeat;image-rendering:pixelated}\n.scroll::-webkit-scrollbar{display:none}\n/* batalha: o atacante avança, o atingido treme, o dano sobe. Pares a/b para a animação recomeçar a cada evento */\n.lunge-r-a,.lunge-r-b{animation:lunge-r calc(.37s / var(--bs,1)) ease-out}.lunge-l-a,.lunge-l-b{animation:lunge-l calc(.37s / var(--bs,1)) ease-out}\n.lunge-r-b{animation-name:lunge-r2}.lunge-l-b{animation-name:lunge-l2}\n@keyframes lunge-r{40%{transform:translateX(14px) scale(1.04)}}@keyframes lunge-r2{40%{transform:translateX(14px) scale(1.04)}}\n@keyframes lunge-l{40%{transform:translateX(-14px) scale(1.04)}}@keyframes lunge-l2{40%{transform:translateX(-14px) scale(1.04)}}\n.shake-a{animation:shake calc(.39s / var(--bs,1)) ease-out calc(.1s / var(--bs,1))}.shake-b{animation:shake2 calc(.39s / var(--bs,1)) ease-out calc(.1s / var(--bs,1))}\n@keyframes shake{20%,60%{transform:translateX(-5px);filter:brightness(1.8)}40%,80%{transform:translateX(5px)}}\n@keyframes shake2{20%,60%{transform:translateX(-5px);filter:brightness(1.8)}40%,80%{transform:translateX(5px)}}\n.float-a{animation:floatup calc(.7s / var(--bs,1)) ease-out calc(.1s / var(--bs,1)) both}.float-b{animation:floatup2 calc(.7s / var(--bs,1)) ease-out calc(.1s / var(--bs,1)) both}\n@keyframes floatup{from{transform:translateY(8px);opacity:0}25%{opacity:1}to{transform:translateY(-14px);opacity:1}}\n@keyframes floatup2{from{transform:translateY(8px);opacity:0}25%{opacity:1}to{transform:translateY(-14px);opacity:1}}\n/* cartas empilhadas: fade embaixo e, ao rolar, cada carta cresce ao entrar */\n.deck{-webkit-mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.18) 3%,#000 8%,#000 45%,rgba(0,0,0,.18) 64%,transparent 82%);mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.18) 3%,#000 8%,#000 45%,rgba(0,0,0,.18) 64%,transparent 82%)}\n/* debug: batalha 50x, todas as animações quase instantâneas */\n.fast-battle *{animation-duration:.02s!important;animation-delay:0s!important;transition-duration:.02s!important;transition-delay:0s!important}\n/* rolagem animada até a carta ativa: espera o nocaute aparecer e desliza */\n.deck-track{transition:transform calc(.78s / var(--bs,1)) cubic-bezier(.45,0,.2,1) calc(.61s / var(--bs,1))}\n.call-a{animation:callpop calc(.39s / var(--bs,1)) cubic-bezier(.2,.9,.3,1.3) both}.call-b{animation:callpop2 calc(.39s / var(--bs,1)) cubic-bezier(.2,.9,.3,1.3) both}\n@keyframes callpop{from{transform:scale(.6);opacity:0}}@keyframes callpop2{from{transform:scale(.6);opacity:0}}\n.frame-rare,.frame-leg{position:absolute;box-sizing:border-box;border-radius:7px;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.frame-rare::before,.frame-leg::before{content:'';position:absolute;left:50%;top:50%;width:440px;height:440px;margin:-220px 0 0 -220px;animation:frame-spin linear infinite}\n/* rara: contorno prateado com dois feixes brancos largos dando a volta */\n.frame-rare{inset:-3px;padding:4px}\n.frame-rare::before{background:conic-gradient(#8C96AA 0deg,#8C96AA 95deg,#fff 150deg,#DDE6FF 175deg,#8C96AA 215deg,#8C96AA 275deg,#fff 330deg,#DDE6FF 355deg,#8C96AA 360deg);animation-duration:1.4s}\n/* lendária: arco-íris dourado girando + glow pulsando por fora */\n.frame-leg{inset:-4px;padding:4px}\n.frame-leg::before{background:conic-gradient(#FFD45C,#FF8A3D,#FFF3B0,#B57EDC,#7EE2FF,#FFF3B0,#FFD45C);animation-duration:1.8s}\n.aura-bad{position:absolute;inset:-2px;border-radius:8px;border:2px solid #FF2E2E;pointer-events:none;z-index:6;box-shadow:0 0 14px 4px rgba(255,20,20,.75),0 0 30px 10px rgba(230,0,0,.35),inset 0 0 20px 4px rgba(255,20,20,.4);animation:aura-bad 2.4s ease-in-out infinite}@keyframes aura-bad{0%,100%{opacity:.45}50%{opacity:1}}@media (prefers-reduced-motion: reduce){.aura-bad{animation:none;opacity:.8}}\n.glow-leg{position:absolute;inset:-4px;border-radius:8px;pointer-events:none;animation:leg-glow 1.2s ease-in-out infinite alternate}\n@keyframes frame-spin{to{transform:rotate(360deg)}}\n@keyframes leg-glow{from{box-shadow:0 0 8px 2px rgba(255,212,92,.45)}to{box-shadow:0 0 26px 8px rgba(255,212,92,.9)}}\n.ach-toast{animation:ach-in .55s cubic-bezier(.2,1.35,.4,1) both}@keyframes ach-in{from{transform:translateY(-140%) scale(.92);opacity:0}to{transform:none;opacity:1}}.ach-toast>svg{animation:ach-cup .6s .3s cubic-bezier(.2,1.4,.4,1) both}@keyframes ach-cup{0%{transform:scale(0) rotate(-35deg)}70%{transform:scale(1.25) rotate(10deg)}100%{transform:none}}.ach-toast.ach-out{animation:ach-out .35s ease-in both}@keyframes ach-out{from{transform:none;opacity:1}to{transform:translateY(-140%) scale(.95);opacity:0}}@media (prefers-reduced-motion: reduce){.ach-toast,.ach-toast>svg,.ach-toast.ach-out{animation:none}}\n";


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
    titles: 0, streak: 0, bestStreak: 0, kos: 0, fainted: 0, crits: 0, supers: 0, flawless: 0, bestHit: 0, peakGold: 0, monoWins: {}, tierWins: {}, leaderWins: {}, trainerWins: {}, trainerCups: {}, styleWins: {}, monoTopWins: {}, finalsLost: 0, metapodDuels: 0, closeWins: 0, giantWins: 0 }, loadSave().stats);
}
function bumpStats(fn) {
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
function essenceFor(d, r) { return ESSENCE_BASE[r] * d[4][r][5]; }
function savedEssence() { return loadSave().essence || 0; }
// Prêmio de consolação (1x por dia): quando uma batalha leva a energia a 0.
// Dinheiro para 3 pacotes + essência, pela copa mais forte já vencida (índice em CUPS; -1 = nenhuma).
const CONSOLATION = [
  { upTo: 1, pack: 'Novato', price: 5, essence: 300 },        // nenhuma, Bronze ou Prata
  { upTo: 4, pack: 'Desafiante', price: 500, essence: 500 },  // Ouro, Esmeralda ou Safira
  { upTo: 6, pack: 'Líder', price: 50000, essence: 700 },     // Rubi ou Ametista
  { upTo: 7, pack: 'Mestre', price: 5000000, essence: 1000 }, // Copa Diamante
];
// Campeão Mundial: status de quem vence a Copa Diamante. Rende essência por vitória na Copa Diamante
// (nas outras um time forte vence quase sempre, e viraria farm sem risco). Uma derrota em qualquer copa tira o status.
// A vitória que dá o título ainda não rende: o bônus vale a partir da batalha seguinte.
const CHAMPION_ESSENCE = 50;
const CHAMPION_MIN_CUP = 7; // índice em CUPS: 7 = Diamante
function championBonus(cupIndex) { return isWorldChampion() && cupIndex >= CHAMPION_MIN_CUP ? CHAMPION_ESSENCE : 0; }
function isWorldChampion() { return !!loadSave().worldChampion; }
// Defesa do título: só o Campeão Mundial recebe desafiantes, sem limite e sem inscrição. O adversário é secreto:
// sorteado ao confirmar, entre os da Copa Diamante com OVR DEFENSE_MIN_OVR ou mais. Perder tira o título, como em qualquer batalha.
const DEFENSE = 'defense'; // valor de state.lobby quando a antessala é a da defesa
const DEFENSE_CUP = Object.assign({}, CUPS[CHAMPION_MIN_CUP], { name: 'Campeão Mundial', entry: 0, win: 10000000, title: 0 });
const DEFENSE_LABEL = 'Defesa do título';
const DEFENSE_MIN_OVR = 80;
function drawChallenger() {
  const all = buildCupTrainers(CUPS[CHAMPION_MIN_CUP], CHAMPION_MIN_CUP, newRunSeed());
  const pool = all.filter((f) => f.ovr >= DEFENSE_MIN_OVR);
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : all[LAST];
}
// Líder de Ginásio: liberado ao vencer a Copa Diamante (e não fecha mais). Grátis e sem limite, como a defesa do título,
// mas o time precisa compartilhar um tipo e caber no OVR sorteado do desafio (save.gymCap; outro a cada batalha). Regras em src/gym.js.
// Não é copa: perder não tira o título de Campeão Mundial, e vencer não conta para conquistas que pedem uma copa.
const GYM = 'gym'; // valor de state.lobby quando a antessala é a do ginásio
const GYM_WIN = 5000000;
const GYM_ESSENCE = 20; // por vitória, com ou sem o título de Campeão Mundial
const GYM_COLOR = '#FFB454';
const LOBBY_HOLD_MS = 180; // antessala que rola: quanto segurar a carta para pegá-la
const LOBBY_EDGE = 70; // px da borda da janela (a altura do título e do botão presos) em que ela rola sozinha com a carta na mão
const GYM_PICK_RANGE = 10; // o seletor do ginásio mostra cartas até 10 de OVR acima ou abaixo do limite
const gymUnlocked = () => !!savedCups().won[CHAMPION_MIN_CUP];
function gymCupOf(cap) { return Object.assign({}, CUPS[CHAMPION_MIN_CUP], { name: 'Líder de Ginásio', maxOvr: cap, target: cap, entry: 0, win: GYM_WIN, title: 0 }); }
// OVR máximo do desafio atual; sorteia outro se ainda não há, ou se a coleção mudou e ele ficou impossível
function currentGymCap() {
  if (!gymUnlocked()) return 0;
  const range = gymRange(COLLECTION.map((k) => ({ id: k.id, ovr: ovrOf(k) })));
  const cap = loadSave().gymCap;
  if (cap >= range.lo && cap <= range.hi) return cap;
  const drawn = drawGymCap(range);
  writeSave({ gymCap: drawn });
  return drawn;
}
function drawGymFoe(cap, types) {
  return Object.assign({ name: 'Desafiante', cls: null }, buildChallenger(foeOvrFor(cap), types, eff));
}
function localDay() { return new Date().toLocaleDateString('sv-SE'); } // AAAA-MM-DD no fuso do aparelho
function consolationFor(won) {
  const best = won.lastIndexOf(true);
  const c = CONSOLATION.find((x) => best <= x.upTo);
  return { pack: c.pack, packs: 3, gold: c.price * 3, essence: c.essence };
}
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
  if (!e || e.v >= ENERGY_MAX) return { v: e ? e.v : ENERGY_MAX, t: now, next: 0 }; // acima do máximo só pelo botão de debug
  const gained = Math.floor((now - e.t) / ENERGY_MS);
  const v = Math.min(ENERGY_MAX, e.v + gained);
  const t = e.t + gained * ENERGY_MS;
  return { v, t, next: v >= ENERGY_MAX ? 0 : ENERGY_MS - (now - t) };
}
// Debug: +120 de energia na hora (pode passar do máximo)
function addEnergy(n) {
  const e = energyNow();
  writeSave({ energy: { v: e.v + n, t: e.t } });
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
// Seção 8.6: tabela de tipos corrigida (Gen 2+), com os 17 tipos da Gen 2. Imunidade vale ×0,15 no dano (não zera).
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
// imunidade não zera mais o dano: vale ×0,15 (multiplica com o outro tipo, como as resistências)
const IMMUNE_MULT = 0.15;
function eff(atk, defTypes) {
  return defTypes.reduce((m, d) => { const v = CHART[atk][d]; return m * (v === undefined ? 1 : v === 0 ? IMMUNE_MULT : v); }, 1);
}
const COLS = 13;
const BY_ID = {};
DATA.concat(FOE_ONLY).forEach((d) => { BY_ID[d[0]] = d; }); // com as cartas só de adversário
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
  const i = spriteCell(d[0]);
  const owned = o.owned !== false;
  const types = d[2].split('/');
  return {
    name: o.foe ? d[1] : shinyName(d), sprCls: o.foe ? '' : shinyCls(d[0]), ovr: c[4], hp: c[0], atk: c[1], def: c[2], spe: c[3],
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

// visual dos botões de debug de velocidade (ligado = amarelo)
function dbgBtn(on) {
  return { pressed: on ? 'true' : 'false', bg: on ? '#FACC15' : '#1C1F27', fg: on ? '#12141A' : '#C3C8D4', border: on ? '#FACC15' : '#2E3340' };
}
// Velocidade do replay da batalha (1 = ~1,6 s por ataque, 2,4 s depois de nocaute; 2 = o dobro da velocidade). Só por código.
// 1,15 = 15% mais rápido; as animações CSS da batalha (avanço, tremor, dano, rolagem) já estão encurtadas na mesma proporção.
const BATTLE_SPEED = 1.15;
// multiplicador padrão (era 4x; agora 3,5x, um pouco mais calmo); o botão de debug alterna para 50x
const BASE_MULT = 3.5;


// Bônus de vitória, no máximo 50% das moedas por vitória da copa, somando três partes:
// - OVR do time alto (times fortes farmam mais): até 20%, cheio quando o time está no limite da copa,
//   zero 10 pontos abaixo (copa sem limite ou já vencida: compara com o OVR médio dos adversários);
// - sequência de vitórias: +5% por vitória seguida, até 15%;
// - pouco dinheiro: até 15% com saldo até 1× o prêmio por vitória, caindo até zero com 10× ou mais.
function winBonus(cup, cupWon, teamOvr, streak, gold) {
  const ref = cup.maxOvr >= 99 || cupWon ? cup.target : cup.maxOvr;
  const strong = 20 * Math.max(0, Math.min(1, (teamOvr - (ref - 10)) / 10));
  const seq = Math.min(15, 5 * Math.max(0, streak));
  const ratio = cup.win > 0 ? Math.max(1, (gold || 0) / cup.win) : 10;
  const poor = 15 * Math.max(0, Math.min(1, 1 - Math.log10(ratio)));
  const pct = Math.min(50, Math.round(strong + seq + poor));
  const coins = Math.floor(cup.win * pct / 100);
  const why = [];
  if (strong >= 1) why.push('time forte');
  if (seq) why.push('sequência ×' + streak);
  if (poor >= 1) why.push('poucas moedas');
  return { pct, coins, why: why.join(', ') };
}

const NAMES = ['Léo', 'Bia', 'Davi', 'Tito', 'Flora', 'Beto', 'Lia', 'Vera', 'Sônia', 'Caio', 'Nina', 'Gael', 'Hugo', 'Rui', 'Igor', 'Ana', 'Téo', 'Iara', 'Juca', 'Malu', 'Otto', 'Rita', 'Saulo', 'Yara', 'Zeca', 'Dora', 'Enzo', 'Lara', 'Ivo', 'Mel', 'Noel', 'Clara'];

const avgOvr = (team) => team.reduce((n, k) => n + k.ovr, 0) / team.length;

// makeTrainer(classe, OVR alvo do time, { cap, seed, name }):
// 1) 6 espécies diferentes da lista da classe, cada uma na raridade que deixa a média mais perto do alvo;
// 2) se ficar abaixo do alvo, troca a carta mais fraca por outra mais forte. Nunca repete espécie.
function makeTrainer(cls, target, opts) {
  const o = opts || {};
  const cap = o.cap == null ? 99 : o.cap;
  const rnd = seeded(o.seed || 1);
  const pool = classPool(cls, cap);
  // melhor raridade de cada espécie para o alvo (um pouco de sorteio para variar entre treinadores da mesma classe)
  const best = {};
  pool.forEach((k) => {
    const sc = Math.abs(k.ovr - target);
    if (!best[k.id] || sc < best[k.id].sc) best[k.id] = Object.assign({ sc }, k);
  });
  const picks = Object.values(best).map((k) => Object.assign({}, k, { sc: k.sc + rnd() * 4 })).sort((x, y) => x.sc - y.sc);
  const team = picks.slice(0, 6);
  // não chegou no alvo: troca a carta mais fraca por uma mais forte de espécie fora do time, enquanto a média melhorar
  for (let guard = 0; guard < 12 && avgOvr(team) < target - 2; guard++) {
    let wi = 0;
    team.forEach((k, i) => { if (k.ovr < team[wi].ovr) wi = i; });
    let bestSwap = null;
    pool.forEach((k) => {
      if (team.some((t, i) => i !== wi && t.id === k.id)) return; // sem espécie repetida no time
      const t2 = team.slice(); t2[wi] = k;
      const gain = Math.abs(avgOvr(team) - target) - Math.abs(avgOvr(t2) - target);
      if (gain > 0.01 && (!bestSwap || gain > bestSwap.gain)) bestSwap = { k, gain };
    });
    if (!bestSwap) break;
    team[wi] = bestSwap.k;
  }
  team.sort((x, y) => x.ovr - y.ovr); // o mais forte entra por último
  // tipo mais comum no time (ícone do adversário)
  const count = {};
  team.forEach((k) => BY_ID[k.id][2].split('/').forEach((t) => { count[t] = (count[t] || 0) + 1; }));
  const type = Object.keys(count).sort((x, y) => count[y] - count[x])[0] || 'normal';
  return {
    // sempre só o nome: da classe (Pescador) ou do personagem (Misty, Lorelei), sem título na frente
    name: cls.name,
    cls: cls.id, sprite: cls.sprite, type,
    team: team.map((k) => ({ id: k.id, rarity: k.rarity })),
    ovr: Math.round(avgOvr(team))
  };
}

// Um treinador por copa e rodada, sempre o mesmo (seed fixa). Sorteia entre as classes que alcançam o alvo
// sem repetir classe na mesma copa enquanto houver opção.
function buildCupTrainers(cup, ci, runSeed) {
  const rs = (runSeed || 0) * 2654435761;
  const used = [];
  return PHASES.map((p, phase) => {
    const target = cup.target + PHASE_OFFSET[phase];
    const rnd = seeded(rs + ci * 7919 + phase * 104729 + 17);
    const gap = (c) => classGap(c, cup.cap, target);
    const ranked = TRAINER_CLASSES.slice().sort((x, y) => gap(x) - gap(y));
    const unused = ranked.filter((c) => !used.includes(c.id));
    const exact = unused.filter((c) => gap(c) === 0);
    // nenhuma chega: sorteia entre as que ficam mais perto (até 2 pontos da melhor)
    const near = unused.length ? unused : ranked;
    const list = exact.length ? exact : near.filter((c) => gap(c) <= gap(near[0]) + 2);
    const cls = list[Math.floor(rnd() * list.length)];
    used.push(cls.id);
    return makeTrainer(cls, target + (cup.foeUp || 0), { cap: cup.cap, seed: rs + ci * 1000 + phase * 31 + 7, name: NAMES[(ci * 8 + phase * 3 + (runSeed || 0)) % NAMES.length] });
  });
}
// Cada campanha tem a sua seed: ao começar um torneio novo, os 8 adversários são outros.
// cups.next[ci] = seed da próxima campanha daquela copa (a lista mostrada antes de entrar é a que você vai enfrentar).
const TRAINER_CACHE = {};
function trainersFor(ci, runSeed) {
  const key = ci + ':' + (runSeed || 0);
  return TRAINER_CACHE[key] || (TRAINER_CACHE[key] = buildCupTrainers(CUPS[ci], ci, runSeed || 0));
}
function foeTypeList(foe) {
  const count = {}, order = [];
  foe.team.forEach((k) => BY_ID[k.id][2].split('/').forEach((t) => { if (!count[t]) { count[t] = 0; order.push(t); } count[t]++; }));
  return order.slice().sort((x, y) => count[y] - count[x] || order.indexOf(x) - order.indexOf(y))
    .map((t) => ({ key: t, icon: TYPE_ICONS[t], title: TYPE_INFO[t][0] + ' ×' + count[t], countLabel: '×' + count[t] }));
}
// Vantagem de tipo de uma carta contra o time do adversário: para cada Pokémon dele, o melhor
// golpe seu (×2 = +1, ×0,5 = −1) menos o melhor golpe dele em você. Média por adversário.
function matchupOf(k, foe) {
  const mine = BY_ID[k.id][2].split('/');
  const lg = (m) => Math.log2(m); // imunidade (×0,15) ≈ −2,7, pior que ×0,25 (−2)
  const total = foe.team.reduce((n, f) => {
    const theirs = BY_ID[f.id][2].split('/');
    const off = Math.max(...mine.map((t) => eff(t, theirs)));
    const def = Math.max(...theirs.map((t) => eff(t, mine)));
    return n + lg(off) - lg(def);
  }, 0);
  return foe.team.length ? total / foe.team.length : 0;
}
const BAD_MATCHUP = -0.67; // abaixo disso: muita desvantagem (carimbo DESVANTAGEM na antessala)
function newRunSeed() { return 1 + Math.floor(Math.random() * 999983); }

// Time do jogador: o mesmo salvo em Meu Time.
function playerTeam() { return savedTeam().filter(Boolean); }

const START_CUPS = { won: [false, false, false, false, false, false, false, false], active: [] }; // jogador novo: nenhuma copa
function savedCups() {
  const c = loadSave().cups;
  const ok = c && Array.isArray(c.won) && Array.isArray(c.active) ? c : START_CUPS;
  return { won: ok.won, active: ok.active, next: Array.isArray(ok.next) ? ok.next : [] };
}

// Motor de batalha (8.3 e 8.4): 1v1 em sequência, quem sobra continua com o HP que restou.
function fighter(k) {
  const d = BY_ID[k.id];
  const c = d[4][k.rarity];
  return { name: d[1], types: d[2].split('/'), hp: c[0], maxHp: c[0], atk: c[1], def: c[2], spe: c[3] };
}
// Registra cada ataque como um evento; a tela de batalha reproduz a lista (8.7).
function simulate(mine, theirs, rand) {
  const A = mine.map(fighter);
  const B = theirs.map(fighter);
  const teams = [A, B];
  const at = [0, 0];
  let turn = 0;
  const events = [];
  const log = [];
  const hits = [0, 0];
  while (at[0] < A.length && at[1] < B.length && turn < 300) {
    turn++;
    const x = A[at[0]], y = B[at[1]];
    const order = x.spe > y.spe || (x.spe === y.spe && rand() < 0.5) ? [0, 1] : [1, 0];
    for (const side of order) {
      const foeSide = 1 - side;
      const atk = teams[side][at[side]];
      const def = teams[foeSide][at[foeSide]];
      hits[side]++;
      // o melhor tipo do atacante contra este defensor (8.2)
      let type = atk.types[0];
      let mult = eff(type, def.types);
      atk.types.forEach((tp) => { const m = eff(tp, def.types); if (m > mult) { mult = m; type = tp; } });
      const ev = { side, ai: at[side], di: at[foeSide], turn, type, mult, dmg: 0, crit: false, miss: false, ko: false };
      if (rand() < 0.05) {
        ev.miss = true;
      } else {
        ev.crit = rand() < atk.spe / 240;
        ev.dmg = Math.max(1, Math.round(atk.atk * 50 / (50 + def.def) * mult * (ev.crit ? 1.5 : 1) * (0.85 + rand() * 0.15)));
      }
      ev.before = def.hp;
      def.hp = Math.max(0, def.hp - ev.dmg);
      ev.hp = def.hp;
      if (def.hp <= 0) {
        ev.ko = true;
        log.push({ side, text: atk.name + ' derrubou ' + def.name + ' (' + hits[side] + (hits[side] === 1 ? ' ataque' : ' ataques') + ')' });
        hits[0] = 0; hits[1] = 0;
        at[foeSide]++;
      }
      events.push(ev);
      if (ev.ko) break; // quem entra não ataca neste turno
    }
  }
  let won = at[1] >= B.length;
  if (at[0] < A.length && at[1] < B.length) { // limite de turnos: maior soma de % de HP
    const pct = (team, from) => team.slice(from).reduce((n, f) => n + f.hp / f.maxHp, 0);
    won = pct(A, at[0]) > pct(B, at[1]);
  }
  return { won, left: A.length - at[0], foeLeft: B.length - at[1], log, events, turns: turn };
}
function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function tierOfTeam(ovr) { return Math.max(1, Math.min(8, Math.floor(ovr / 10) - 1)); }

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

// Filtro do seletor de troca (classe e tipo): fica salvo neste navegador e vale em Meu Time e na antessala
const PICK_FILTER_KEY = 'put-filtro-troca';
function loadPickFilter() {
  try { const f = JSON.parse(window.localStorage.getItem(PICK_FILTER_KEY) || '{}') || {}; return { tier: Number(f.tier) || 0, type: typeof f.type === 'string' ? f.type : '' }; } catch (e) { return { tier: 0, type: '' }; }
}
// Filtro de vantagem da antessala (Vantagem / Desvantagem / Todas): também fica salvo; o padrão é Vantagem
const MATCH_FILTER_KEY = 'put-filtro-vantagem';
function loadMatchFilter() {
  try { const m = window.localStorage.getItem(MATCH_FILTER_KEY); return m === 'dis' || m === 'all' ? m : 'adv'; } catch (e) { return 'adv'; }
}
function saveMatchFilter(m) {
  try { window.localStorage.setItem(MATCH_FILTER_KEY, m); } catch (e) { /* vale só nesta visita */ }
}
function savePickFilter(patch) {
  const f = Object.assign(loadPickFilter(), patch);
  try { window.localStorage.setItem(PICK_FILTER_KEY, JSON.stringify(f)); } catch (e) { /* sem localStorage: vale só nesta visita */ }
}
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const cups = savedCups();
    this.state = { gold: savedGold(), won: cups.won, active: cups.active, next: cups.next, team: playerTeam(), sheet: null, result: null, battles: 0, battle: null, lobby: null, swapPos: null, gymCap: currentGymCap() };
  }

  componentDidMount() {
    // com a carta na mão, o dedo não rola a janela; e segurar a carta não abre o menu do navegador
    this.lobbyNoScroll = (e) => { if (this.lobbyOrigin && this.lobbyOrigin.armed && e.cancelable) e.preventDefault(); };
    this.lobbyNoMenu = (e) => { if (this.lobbyOrigin) e.preventDefault(); };
    document.addEventListener('touchmove', this.lobbyNoScroll, { passive: false });
    document.addEventListener('contextmenu', this.lobbyNoMenu);
    // relógio: a energia volta com o tempo real, então a tela se atualiza a cada segundo
    this.clock = setInterval(() => this.setState({ tick: Date.now() }), 1000);
    // ao voltar para a aba no meio da batalha, o navegador solta a trava: pede de novo
    this.onVis = () => { if (document.visibilityState === 'visible' && this.wantAwake) { this.wake = null; this.keepAwake(true); } };
    document.addEventListener('visibilitychange', this.onVis);
    this.stopSync = onSaveChange(() => {
      COLLECTION = buildCollection();
      const cups = savedCups();
      this.setState({ gold: savedGold(), won: cups.won, active: cups.active, next: cups.next, team: playerTeam(), gymCap: currentGymCap() });
    });
  }

  // toast de conquista espera a batalha acabar (o resultado já fica salvo no início)
  achHold() { return !!this.state.battle; }

  componentWillUnmount() { this.lobbyUp({ type: 'pointercancel' }); document.removeEventListener('touchmove', this.lobbyNoScroll); document.removeEventListener('contextmenu', this.lobbyNoMenu); releaseWallet(); if (this.stopSync) this.stopSync(); clearTimeout(this.timer); clearInterval(this.clock); document.removeEventListener('visibilitychange', this.onVis); this.keepAwake(false); if (this.raf) cancelAnimationFrame(this.raf); }

  // muda gold e torneios e grava no save
  commit(patch) {
    this.setState(patch);
    const s = Object.assign({}, this.state, patch);
    writeSave({ gold: s.gold, cups: { won: s.won, active: s.active, next: s.next || [] } });
  }

  // target: índice da copa, DEFENSE para a defesa do título ou GYM para o Líder de Ginásio
  fight(target) {
    const defense = target === DEFENSE;
    const gym = target === GYM;
    const special = defense || gym; // fora das copas: sem campanha
    if (defense && !isWorldChampion()) return;
    if (gym && !gymUnlocked()) return;
    const gymTypes = gym ? sharedTypes(this.state.team) : [];
    if (gym && !gymTypes.length) return; // os 6 precisam ter um tipo em comum
    const cupIndex = special ? CHAMPION_MIN_CUP : target;
    const run = special ? { cup: cupIndex, phase: null } : this.state.active.find((r) => r.cup === cupIndex);
    if (!run) return;
    const cup = gym ? gymCupOf(this.state.gymCap) : defense ? DEFENSE_CUP : CUPS[cupIndex];
    if (this.state.team.length < 6) return; // validação: só batalha com 6 Pokémon (o aviso no topo explica)
    if (this.problemsFor(cup).length) return; // time passou do OVR da copa
    if (!spendEnergy()) return; // cada batalha gasta 1 de energia
    const zeroed = energyNow().v <= 0;
    const foe = gym ? drawGymFoe(this.state.gymCap, gymTypes) : defense ? drawChallenger() : trainersFor(cupIndex, run.seed)[run.phase];
    const battles = this.state.battles + 1;
    const out = simulate(this.state.team, foe.team, special ? Math.random : seeded(battles * 7919 + cupIndex * 104729 + run.phase));
    let prize = 0;
    let champion = false;
    let firstTitle = false;
    let active = this.state.active.slice();
    const won = this.state.won.slice();
    let bonus = null;
    if (out.won) {
      bonus = winBonus(cup, !gym && this.state.won[cupIndex], this.teamOvrOf(this.state.team), savedStats().streak, this.state.gold);
      prize = cup.win + bonus.coins;
      if (run.phase === LAST) {
        champion = true;
        firstTitle = !won[cupIndex];
        prize += cup.title * (firstTitle ? 2 : 1); // primeira vitória: título em dobro (9.3)
        won[cupIndex] = true;
        active = active.filter((r) => r.cup !== cupIndex);
      } else if (!special) {
        active = active.map((r) => (r.cup === cupIndex ? Object.assign({}, r, { phase: r.phase + 1 }) : r));
      }
    } else if (!special) {
      active = active.filter((r) => r.cup !== cupIndex); // perder encerra a campanha
    }
    // Campeão Mundial: vencer a Copa Diamante dá o status; qualquer derrota tira (menos no Líder de Ginásio)
    const wasWorld = isWorldChampion();
    const nowWorld = gym ? wasWorld : out.won && (wasWorld || (champion && cup.tier === 8));
    const champEssence = !out.won ? 0 : gym ? GYM_ESSENCE : championBonus(cupIndex);
    // O resultado já fica salvo (fechar no meio não desfaz a batalha); a tela só reproduz.
    const result = { cupIndex, defense, gym, phaseLabel: cup.name + ' · ' + (gym ? 'OVR até ' + this.state.gymCap : defense ? DEFENSE_LABEL : PHASES[run.phase]), phase: run.phase, foe: foe.name, foeCls: foe.cls, out, prize, bonus, champion, firstTitle, champEssence, wasWorld, nowWorld, mine: this.state.team.slice(), theirs: foe.team };
    const prev = loadSave().consolation;
    const consol = zeroed && !(prev && prev.day === localDay()) ? consolationFor(won) : null;
    holdWallet({ gold: this.state.gold, essence: savedEssence() }); // o cabeçalho só mostra os prêmios quando o resultado aparecer
    this.commit({ gold: this.state.gold + prize + (consol ? consol.gold : 0), won, active, battles });
    if (gym && out.won) { addGymWin(gymTypes); result.gymXp = gymTypes.map((t) => TYPE_INFO[t][0] + ' ' + gymXp(t) + '/' + SHINY_GOAL).join(' · '); }
    if (gym) writeSave({ gymCap: null }); // o próximo desafio tem outro OVR
    const gymCap = currentGymCap(); // também sorteia o primeiro, quando esta batalha venceu a Copa Diamante
    this.setState({ gymCap });
    result.nextCap = gymCap;
    if (nowWorld !== wasWorld || champEssence) writeSave({ worldChampion: nowWorld, essence: savedEssence() + champEssence });
    if (consol) writeSave({ essence: savedEssence() + consol.essence, consolation: Object.assign({ day: localDay(), seen: false }, consol) });
    bumpStats((s) => {
      s.battles++;
      result.mine.forEach((k) => { s.used[k.id] = (s.used[k.id] || 0) + 1; }); // batalhas de cada Pokémon: os Favoritos do Perfil
      if (out.won) { s.wins++; s.streak++; s.bestStreak = Math.max(s.bestStreak, s.streak); } else { s.losses++; s.streak = 0; }
      // defesas de título seguidas: zera ao perder o título, isto é, em qualquer derrota
      if (gym) { /* o título não está em jogo */ }
      else if (!out.won) s.defenseStreak = 0;
      else if (defense) { s.defenseStreak = (s.defenseStreak || 0) + 1; s.bestDefenseStreak = Math.max(s.bestDefenseStreak || 0, s.defenseStreak); }
      // derrotas para cada treinador: o Rival do Perfil. Sai e volta para o fim da lista, que fica em ordem de quem venceu por último
      if (!out.won && !gym) {
        const n = ((s.trainerLosses || {})[foe.cls] || 0) + 1;
        s.trainerLosses = Object.assign({}, s.trainerLosses);
        delete s.trainerLosses[foe.cls];
        s.trainerLosses[foe.cls] = n;
      }
      if (!out.won && run.phase === LAST) s.finalsLost++; // final perdida (conquista Ash Ketchum)
      if (gym && out.won) s.gymWins = (s.gymWins || 0) + 1; // desafios vencidos como Líder de Ginásio
      if (champion) s.titles++;
      if (out.won && out.left === 6) s.flawless++;
      if (out.won && out.left === 1) s.closeWins++; // Por um fio: só 1 de pé
      if (out.won && foe.ovr >= this.teamOvrOf(result.mine) + 5) s.giantWins++; // Davi contra Golias: adversário 5+ de OVR acima
      if (out.won) {
        // vitória só com um tipo: tipos que os 6 Pokémon do time têm em comum
        const sets = result.mine.map((k) => BY_ID[k.id][2].split('/'));
        sets[0].filter((ty) => sets.every((st) => st.includes(ty))).forEach((ty) => {
          s.monoWins[ty] = (s.monoWins[ty] || 0) + 1;
          if (!gym && cupIndex >= MONO_MIN_CUP) s.monoTopWins[ty] = (s.monoTopWins[ty] || 0) + 1; // Especialista: só da copa mínima para cima
        });
        // vitória só com um nível: as 6 cartas da mesma cor (nível que sai do OVR da carta)
        const tiers = result.mine.map((k) => BY_ID[k.id][4][k.rarity][5]);
        if (tiers.length === 6 && tiers.every((t) => t === tiers[0])) s.tierWins[tiers[0]] = (s.tierWins[tiers[0]] || 0) + 1;
        // "à moda" de um treinador: o time são os 6 Pokémon da conquista
        // (o time exato da conquista, a partir da copa mínima dela)
        STYLE_TEAMS.forEach((t) => { if (!gym && cupIndex >= styleMinCup(t) && result.mine.every((k) => t[2].includes(k.id))) s.styleWins[t[0]] = (s.styleWins[t[0]] || 0) + 1; });
        // treinadores já vencidos (qualquer copa), para conquistas como a LHPC
        if (!gym) s.trainerWins[foe.cls] = (s.trainerWins[foe.cls] || 0) + 1;
        // e em quais copas (dificuldades) cada um já foi vencido (a defesa do título não é copa: não conta para as insígnias)
        const tc = s.trainerCups[foe.cls] || [];
        if (!special && !tc.includes(cupIndex)) s.trainerCups[foe.cls] = tc.concat(cupIndex);
        // Líder de Ginásio vencido: guarda em quais copas (as "dificuldades" dele)
        if (!special && LEADERS.some((l) => l.id === foe.cls)) {
          const cupsBeaten = s.leaderWins[foe.cls] || [];
          if (!cupsBeaten.includes(cupIndex)) s.leaderWins[foe.cls] = cupsBeaten.concat(cupIndex);
        }
      }
      s.goldWon += prize;
      out.events.forEach((e) => {
        if (e.miss) return;
        if (e.side === 0) {
          if (e.ko) s.kos++;
          if (e.ko && result.mine[e.ai].id === 11 && result.theirs[e.di].id === 11) s.metapodDuels++; // Metapod contra Metapod
          if (e.crit) s.crits++;
          if (e.mult >= 2) s.supers++;
          s.bestHit = Math.max(s.bestHit, e.dmg);
        } else if (e.ko) s.fainted++;
      });
    });
    // O replay guarda o próprio andamento (this.bt): não depende de o setState já ter sido aplicado.
    this.bt = { result, mine: this.state.team.slice(), theirs: foe.team, step: 0 };
    const full = [this.bt.mine, this.bt.theirs].map((team) => team.map((k) => BY_ID[k.id][4][k.rarity][0]));
    this.hpShown = full.map((r) => r.slice());
    this.hpTrail = full.map((r) => r.slice());
    this.keepAwake(true);
    this.show();
    this.play();
  }

  // Tela sempre ligada durante a batalha (Screen Wake Lock). Onde o navegador não deixar, segue sem.
  keepAwake(on) {
    this.wantAwake = on;
    try {
      if (on && !this.wake && navigator.wakeLock) {
        navigator.wakeLock.request('screen').then((w) => {
          if (!this.wantAwake) { w.release(); return; }
          this.wake = w;
          w.addEventListener('release', () => { this.wake = null; });
        }).catch(() => {});
      }
      if (!on && this.wake) { this.wake.release(); this.wake = null; }
    } catch (e) { /* sem suporte */ }
  }

  show() {
    this.setState({ battle: Object.assign({}, this.bt) });
  }

  // Debug: o botão 50x acelera a batalha (vale até desligar; tocar no ativo volta ao normal).
  speed() { return BATTLE_SPEED * (this.mult || BASE_MULT); }
  setMult(m) {
    this.mult = this.mult === m ? BASE_MULT : m;
    if (this.bt) { this.setState({ battle: Object.assign({}, this.bt) }); this.play(); }
  }
  toggleFast() { this.setMult(50); }

  // Replay: um evento por vez, sempre turno a turno. O resultado só abre depois do último evento.
  play() {
    clearTimeout(this.timer);
    const b = this.bt;
    if (!b) return;
    if (b.step >= b.result.out.events.length) {
      this.timer = setTimeout(() => this.finish(), 1800 / this.speed());
      return;
    }
    const last = b.step > 0 ? b.result.out.events[b.step - 1] : null;
    const wait = (b.step === 0 ? 1600 : last && last.ko ? 2400 : 1600) / this.speed();
    this.timer = setTimeout(() => { this.next(); this.play(); }, wait);
  }

  next() {
    const b = this.bt;
    if (!b) return;
    if (b.step >= b.result.out.events.length) { this.finish(); return; }
    b.step++;
    this.startHpTween();
    this.show();
  }

  // HP como barra de progresso: o valor mostrado desce quadro a quadro até o real;
  // o rastro claro segue logo depois.
  startHpTween() {
    const b = this.bt;
    const target = [b.mine, b.theirs].map((team) => team.map((k) => BY_ID[k.id][4][k.rarity][0]));
    for (let i = 0; i < b.step; i++) { const e = b.result.out.events[i]; target[1 - e.side][e.di] = e.hp; }
    this.tw = { from: this.hpShown.map((r) => r.slice()), trailFrom: this.hpTrail.map((r) => r.slice()), to: target, t0: Date.now() };
    if (!this.raf) this.raf = requestAnimationFrame(() => this.hpFrame());
  }

  hpFrame() {
    this.raf = null;
    const tw = this.tw;
    if (!tw || !this.bt) return;
    const el = (Date.now() - tw.t0) * this.speed();
    const ease = (x) => { const v = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - v, 3); };
    const p = ease((el - 120) / 700);
    const q = ease((el - 650) / 550);
    this.hpShown = tw.to.map((r, s) => r.map((v, i) => tw.from[s][i] + (v - tw.from[s][i]) * p));
    this.hpTrail = tw.to.map((r, s) => r.map((v, i) => tw.trailFrom[s][i] + (v - tw.trailFrom[s][i]) * q));
    this.setState({ hpTick: el });
    if (el < 1250) this.raf = requestAnimationFrame(() => this.hpFrame());
  }

  finish() {
    clearTimeout(this.timer);
    this.keepAwake(false);
    const b = this.bt;
    this.bt = null;
    releaseWallet();
    if (b) this.setState({ battle: null, result: b.result });
  }

  battleVals() {
    const b = this.state.battle;
    if (!b) return {};
    const { result, step } = b;
    const events = result.out.events;
    const cup = CUPS[result.cupIndex];
    // estado depois dos eventos já mostrados
    const teams = [b.mine, b.theirs].map((team) => team.map((k) => { const c = BY_ID[k.id][4][k.rarity]; return { hp: c[0], max: c[0] }; }));
    const down = [0, 0];
    for (let i = 0; i < step; i++) {
      const e = events[i];
      teams[1 - e.side][e.di].hp = e.hp;
      if (e.ko) down[1 - e.side]++;
    }
    const cur = step > 0 ? events[step - 1] : null;
    const done = step >= events.length;
    const flip = step % 2 === 0 ? 'a' : 'b'; // alterna o nome da animação para ela recomeçar a cada evento
    const column = (team, side) => {
      const cards = team.map((k, i) => {
        const d = BY_ID[k.id];
        const c = d[4][k.rarity];
        const t = TIERS[c[5]];
        const s = teams[side][i];
        const fainted = s.hp <= 0;
        const isActive = i === down[side] && !fainted;
        const attacking = cur && cur.side === side && cur.ai === i;
        const hit = cur && cur.side !== side && cur.di === i;
        const shown = this.hpShown ? this.hpShown[side][i] : s.hp;
        const trailHp = this.hpTrail ? this.hpTrail[side][i] : s.hp;
        const pct = (shown / s.max) * 100;
        const before = (trailHp / s.max) * 100;
        let pop = '';
        let popColor = '#F2F3F5';
        if (hit) {
          pop = cur.miss ? 'Errou' : '−' + cur.dmg;
          popColor = cur.miss ? '#A4A9B6' : cur.mult >= 2 ? '#FFD45C' : cur.mult < 1 ? '#A4A9B6' : '#FF8A9A';
        }
        // expressão do retrato (blocos do atlas): 1 ataque, 2 golpe, 3 nocaute, 4 vitória, 0 normal
        // só a carta em campo muda de expressão; as da fila ficam normais (exceto nocauteadas, que ficam tontas)
        const won = done && isActive && !fainted && (side === 0) === result.out.won;
        // golpe que não causa dano (erro) não muda a cara nem treme a carta
        const struck = hit && !cur.miss && cur.mult > 0;
        const face = fainted ? 3 : !isActive ? 0 : attacking ? 1 : struck ? 2 : 0; // sem a cara de feliz (4)
        // Avisos do lance como carimbos em cima dos stats: na carta atingida (errou, crítico, ultra/super efetivo,
        // resistiu), "mais rápido" na carta de quem abriu o duelo, e KO fixo na carta nocauteada. No máximo 2.
        const stampTags = [];
        if (attacking && (step === 1 || events[step - 2].ko)) stampTags.push(['MAIS RÁPIDO', '#FACC15', '#12141A']);
        if (hit) {
          if (cur.miss) stampTags.push(['ERROU', '#3A3F4C', '#F2F3F5']);
          if (cur.crit) stampTags.push(['GOLPE CRÍTICO', '#F97316', '#12141A']);
          if (!cur.miss && cur.mult >= 4) stampTags.push(['ULTRA EFETIVO', '#22C55E', '#12141A']);
          else if (!cur.miss && cur.mult >= 2) stampTags.push(['SUPER EFETIVO', '#86EFAC', '#12141A']);
          else if (!cur.miss && cur.mult < 1) stampTags.push(['RESISTIU', '#DC2626', '#F2F3F5']); // ×0,5, ×0,25 e imunidade (×0,15)
        }
        if (fainted) stampTags.push(['KO', '#F87171', '#12141A']);
        const stamps = stampTags.slice(-2).map(([text, bg, fg], n, all) => ({
          text, bg, fg, size: text === 'KO' ? 14 : 12,
          rot: 'rotate(' + (all.length > 1 && n === 0 ? -4 : -8) + 'deg)'
        }));
        const base = cardVals(d, k.rarity, { label: (i + 1) + 'º', foe: side === 1 }); // o shiny é só do jogador
        return Object.assign(base, {
          by: base.by - face * 1600,
          i, isActive, fainted, stamps, hasStamps: stamps.length > 0, stampAnim: hit || attacking ? 'call-' + flip : '', // só anima no lance; o KO das cartas já caídas fica parado
          hpLabel: Math.round(shown) + '/' + s.max, hpPct: pct.toFixed(2), hpFrom: before.toFixed(2),
          hpAnim: '', trail: '',
          hpColor: pct > 50 ? '#4ADE80' : pct > 20 ? '#FACC15' : '#F87171',
          border: isActive ? t.color : '#2E3340',
          glow: isActive ? '0 0 0 1px ' + t.color + ', 0 0 18px ' + t.color + '55' : 'none',
          dim: fainted ? 'grayscale(1)' : 'none',
          anim: attacking ? (side === 0 ? 'lunge-r-' : 'lunge-l-') + flip : struck ? 'shake-' + flip : '',
          showPop: !!hit && !cur.miss, pop, popColor, popAnim: 'float-' + flip, popSize: cur && hit && cur.crit ? 24 : 18,
          aria: base.name + ', HP ' + s.hp + ' de ' + s.max + (fainted ? ', desmaiado' : isActive ? ', em campo' : ', na fila')
        });
      });
      // ordem de entrada; a coluna rola até a ativa
      return cards.map((c) => Object.assign(c, { opacity: c.isActive ? 1 : 0.35 }));
    };
    const teamHp = (side) => {
      const sum = (arr) => arr.reduce((n, v) => n + v, 0);
      const max = sum(teams[side].map((s) => s.max));
      const now = this.hpShown ? sum(this.hpShown[side]) : sum(teams[side].map((s) => s.hp));
      const tr = this.hpTrail ? sum(this.hpTrail[side]) : now;
      return { to: ((now / max) * 100).toFixed(2), from: ((tr / max) * 100).toFixed(2), anim: '', trail: '', color: side === 0 ? '#4ADE80' : '#F87171' };
    };
    // Pokébolas no topo: acesa = Pokémon de pé, apagada = nocauteado
    const teamBalls = (side) => {
      const left = teams[side].filter((s) => s.hp > 0).length;
      return {
        aria: left + ' de ' + teams[side].length + ' Pokémon restantes',
        list: (side === 1 ? teams[side].slice().reverse() : teams[side]) // espelhado: as apagadas ficam na borda de fora
          .map((s) => ({ src: BALLS[0], filter: s.hp > 0 ? 'none' : 'grayscale(1) brightness(0.6)', opacity: s.hp > 0 ? 1 : 0.3 }))
      };
    };
    return {
      title: result.phaseLabel, foe: result.foe,
      // sprites dos treinadores: o seu (Conquistas) e o do adversário; quem não tem sprite (e o desafiante do ginásio) não mostra nada
      mySprite: avatarSrc(avatarOf(loadSave())[0]), foeSprite: trainerSpriteOf(result.foeCls),
      turn: done ? 'Fim' : 'Turno ' + (cur ? cur.turn : 1),
      mine: column(b.mine, 0), theirs: column(b.theirs, 1),
      // deslocamento para centralizar a carta ativa (226 px de carta + 14 px de espaço)
      mineOffset: Math.min(down[0], 5) * 240 + 113, theirsOffset: Math.min(down[1], 5) * 240 + 113,
      mineHp: teamHp(0), theirsHp: teamHp(1), mineBalls: teamBalls(0), theirsBalls: teamBalls(1),
      // o aviso fica do lado de quem fez a jogada (esquerda = você, direita = oponente)
      cupColor: TIERS[cup.tier].color,
      bs: this.mult || BASE_MULT, fastCls: this.mult === 50 ? 'fast-battle' : '',
      f4: dbgBtn(this.mult === 4), f50: dbgBtn(this.mult === 50)
    };
  }

  // Limite da copa: OVR médio do time (não o nível de cada carta).
  teamOvrOf(team) { return team.length ? Math.round(team.reduce((n, k) => n + ovrOf(k), 0) / 6) : 0; }
  // Copa já vencida: o limite de OVR deixa de valer.
  limitOf(cup) { return this.state.won[CUPS.indexOf(cup)] ? 99 : cup.maxOvr; }
  problemsFor(cup) {
    const ovr = this.teamOvrOf(this.state.team);
    return ovr > this.limitOf(cup) ? ['OVR do time ' + ovr] : [];
  }

  // Muda o time pela antessala: slots = as 6 posições (null = vazia), salvas para Meu Time também
  setLobbyTeam(slots, patch) {
    writeSave({ team: slots });
    this.setState(Object.assign({ team: slots.filter(Boolean) }, patch));
  }

  // Arrastar para reordenar o time na antessala
  lobbyStartDrag(p, e) {
    if (e.button !== undefined && e.button !== 0) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    this.lobbyScale = el.offsetWidth ? rect.width / el.offsetWidth : 1; // o canvas pode estar com zoom
    // Dedo numa janela que rola: deslizar na vertical rola; segurar um instante (ou puxar de lado) pega a carta, e aí
    // ela vai para qualquer lado sem a janela rolar. Mouse, ou janela que cabe inteira: pega na hora.
    const box = el.closest('section');
    const wait = e.pointerType === 'touch' && !!box && box.scrollHeight > box.clientHeight + 1;
    const o = this.lobbyOrigin = { p, x: e.clientX, y: e.clientY, moved: false, armed: !wait, box, top: box ? box.scrollTop : 0 };
    clearTimeout(this.lobbyHold);
    if (wait) this.lobbyHold = setTimeout(() => {
      if (this.lobbyOrigin !== o || o.armed) return;
      o.armed = true;
      this.setState({ lobbyDrag: { from: p, dx: 0, dy: 0, over: null } }); // a carta levanta: já dá para arrastar
      try { if (navigator.vibrate) navigator.vibrate(12); } catch (err) { /* sem vibração */ }
    }, LOBBY_HOLD_MS);
    if (!this.onLobbyMove) {
      this.onLobbyMove = this.lobbyMove.bind(this);
      this.onLobbyUp = this.lobbyUp.bind(this);
    }
    window.addEventListener('pointermove', this.onLobbyMove);
    window.addEventListener('pointerup', this.onLobbyUp);
    window.addEventListener('pointercancel', this.onLobbyUp);
  }

  lobbyMove(e) {
    const o = this.lobbyOrigin;
    if (!o) return;
    const dx = (e.clientX - o.x) / this.lobbyScale;
    const dy = (e.clientY - o.y + (o.box ? o.box.scrollTop - o.top : 0)) / this.lobbyScale; // a janela pode ter rolado no caminho
    if (!o.moved && Math.hypot(dx, dy) < 8) return;
    if (!o.armed) {
      clearTimeout(this.lobbyHold);
      if (Math.abs(dx) <= Math.abs(dy)) { this.lobbyUp(); return; } // na vertical, antes de pegar a carta: é rolagem
      o.armed = true;
    }
    o.moved = true;
    o.last = { clientX: e.clientX, clientY: e.clientY };
    this.lobbyEdge();
    // a carta pode estar embaixo do título ou do botão, que ficam presos nas bordas
    const slot = document.elementsFromPoint(e.clientX, e.clientY).map((x) => x.closest('[data-lslot]')).find((x) => x && Number(x.getAttribute('data-lslot')) !== o.p) || null;
    const over = slot ? Number(slot.getAttribute('data-lslot')) : null;
    this.setState({ lobbyDrag: { from: o.p, dx, dy, over: over === o.p ? null : over } });
  }

  // Carta perto da borda de uma janela que rola: rola sozinha até a outra fileira aparecer
  lobbyEdge() {
    if (this.lobbyRaf) return;
    const step = () => {
      this.lobbyRaf = 0;
      const o = this.lobbyOrigin;
      if (!o || !o.last || !o.box) return;
      const r = o.box.getBoundingClientRect(), y = o.last.clientY, before = o.box.scrollTop;
      const v = y > r.bottom - LOBBY_EDGE ? 6 : y < r.top + LOBBY_EDGE ? -6 : 0;
      if (!v) return;
      o.box.scrollTop = before + v;
      if (o.box.scrollTop !== before) this.lobbyMove(o.last); // reposiciona a carta e pede o próximo passo
    };
    this.lobbyRaf = requestAnimationFrame(step);
  }

  lobbyUp(e) {
    clearTimeout(this.lobbyHold);
    if (this.lobbyRaf) { cancelAnimationFrame(this.lobbyRaf); this.lobbyRaf = 0; }
    window.removeEventListener('pointermove', this.onLobbyMove);
    window.removeEventListener('pointerup', this.onLobbyUp);
    window.removeEventListener('pointercancel', this.onLobbyUp);
    const o = this.lobbyOrigin;
    this.lobbyOrigin = null;
    if (!o || !o.moved) { // foi um toque: o onClick abre o seletor
      if (this.state.lobbyDrag) this.setState({ lobbyDrag: null });
      return;
    }
    this.lobbyJustDragged = true;
    setTimeout(() => { this.lobbyJustDragged = false; }, 0);
    const drag = this.state.lobbyDrag;
    const cancelled = e && e.type === 'pointercancel'; // o dedo passou a rolar a janela: não troca nada
    if (!cancelled && drag && drag.over !== null && drag.over !== undefined) {
      const slots = savedTeam();
      const x = slots[drag.from]; slots[drag.from] = slots[drag.over]; slots[drag.over] = x;
      this.setLobbyTeam(slots, { lobbyDrag: null }); // a ordem vale para Meu Time também
    } else {
      this.setState({ lobbyDrag: null });
    }
  }

  renderVals() {
    const { gold, won, active, sheet, result } = this.state;
    const team = this.state.team;
    const full = team.length === 6;
    const energy = energyNow();
    const mmss = (ms) => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
    const teamOvr = team.length ? Math.round(team.reduce((n, k) => n + ovrOf(k), 0) / 6) : 0;
    const teamTier = tierOfTeam(teamOvr);
    const unlocked = (i) => i === 0 || won[i - 1];

    const activeVals = active.map((run) => {
      const cup = CUPS[run.cup];
      const foe = trainersFor(run.cup, run.seed)[run.phase];
      const over = this.problemsFor(cup).length > 0;
      // acima do limite ainda abre a antessala, para trocar cartas; lá a confirmação fica bloqueada
      const ok = full && energy.v > 0;
      return {
        name: cup.name, color: TIERS[cup.tier].color, clip: SHAPES[cup.tier].clip,
        phaseLabel: PHASES[run.phase] + ' · batalha ' + (run.phase + 1) + ' de ' + PHASES.length,
        ladderAria: 'Progresso: ' + run.phase + ' de ' + PHASES.length + ' batalhas vencidas',
        steps: PHASES.map((p, i) => ({
          label: String(i + 1),
          bar: i < run.phase ? TIERS[cup.tier].color : i === run.phase ? '#F2F3F5' : '#2E3340',
          fg: i === run.phase ? '#F2F3F5' : '#A4A9B6', weight: i === run.phase ? 700 : 400
        })),
        foeName: foe.name, foeOvr: foe.ovr, foeIcon: TYPE_ICONS[foe.type], foeMug: mugshotOf(foe.cls), foeSprite: trainerSpriteOf(foe.cls),
        // tipos do time adversário, do mais presente ao menos presente
        foeTypes: foeTypeList(foe), foeTypesAria: 'Tipos do time: ' + foeTypeList(foe).map((t) => t.title).join(', '),
        winPrize: fmtGold(cup.win),
        fight: () => { if (ok) this.setState({ lobby: run.cup }); }, // abre a antessala antes da batalha
        quit: () => this.commit({ active: active.filter((r) => r.cup !== run.cup) }),
        fightBg: ok ? TIERS[cup.tier].color : '#262A35', fightFg: ok ? '#12141A' : '#6B7180',
        fightDisabled: ok ? 'false' : 'true',
        fightLabel: energy.v <= 0 ? 'Sem energia' : over ? 'Ajustar time (OVR acima de ' + cup.maxOvr + ')' : 'Batalhar'
      };
    });

    // Antessala: adversário (OVR e tipos) e o seu time, antes de confirmar a batalha
    let lobbyVals = null;
    const defending = this.state.lobby === DEFENSE && isWorldChampion(); // adversário secreto: sem nome, tipos nem vantagem
    const gymming = this.state.lobby === GYM && gymUnlocked(); // idem, e o time precisa ter um tipo em comum
    const secret = defending || gymming;
    const gymCup = gymCupOf(this.state.gymCap);
    const gymTypes = sharedTypes(team);
    const lobbyRun = secret ? { cup: CHAMPION_MIN_CUP } : this.state.lobby == null ? null : active.find((r) => r.cup === this.state.lobby);
    if (lobbyRun) {
      const cup = gymming ? gymCup : defending ? DEFENSE_CUP : CUPS[lobbyRun.cup];
      const foe = secret ? null : trainersFor(lobbyRun.cup, lobbyRun.seed)[lobbyRun.phase];
      const ok = full && energy.v > 0 && !this.problemsFor(cup).length && (!gymming || gymTypes.length > 0);
      const types = foe ? foeTypeList(foe) : [];
      const lb = winBonus(cup, !gymming && won[lobbyRun.cup], teamOvr, savedStats().streak, gold);
      const essence = gymming ? GYM_ESSENCE : championBonus(lobbyRun.cup);
      const color = gymming ? GYM_COLOR : TIERS[cup.tier].color;
      const lobbyLimit = this.limitOf(cup);
      lobbyVals = {
        overLimit: teamOvr > lobbyLimit,
        limitLabel: 'máx. ' + lobbyLimit,
        teamOvrColor: teamOvr > lobbyLimit ? '#FF8A9A' : '#F2F3F5',
        winLabel: fmtGold(cup.win),
        bonusLabel: lb.coins ? ' +' + fmtGold(lb.coins) + ' bônus' : '',
        essence,
        rewardAria: 'Se vencer: ' + fmtGold(cup.win) + ' moedas' + (lb.coins ? ' mais ' + fmtGold(lb.coins) + ' de bônus (' + lb.pct + '%: ' + lb.why + ')' : '') + (essence ? ' e ' + essence + ' de essência' : ''),
        color, clip: SHAPES[cup.tier].clip,
        phase: cup.name + ' · ' + (gymming ? 'OVR do time até ' + lobbyLimit : defending ? DEFENSE_LABEL : PHASES[lobbyRun.phase]),
        secret, secretNote: gymming ? GYM_COUNTERS + '+ com vantagem contra o seu tipo' : 'OVR ' + DEFENSE_MIN_OVR + ' ou mais',
        // Líder de Ginásio: o tipo que o time compartilha, ou o que falta para valer
        gymRule: !gymming ? '' : gymTypes.length && team.length > 1 ? 'Ginásio de ' + gymTypes.map((t) => TYPE_INFO[t][0]).join(' e ') : 'Os 6 Pokémon precisam ter um tipo em comum',
        gymOk: gymTypes.length > 0, gymIcons: gymming && team.length > 1 ? gymTypes.map((t) => {
          const xp = gymXp(t);
          return { src: TYPE_ICONS[t], color: TYPE_INFO[t][1], xp, ready: xp >= SHINY_GOAL, aria: 'Shiny de ' + TYPE_INFO[t][0] + ': ' + xp + ' de ' + SHINY_GOAL + ' vitórias',
            label: gymTypes.length > 1 ? 'Resgatar shiny (' + TYPE_INFO[t][0] + ')' : 'Resgatar shiny', claim: () => this.setState({ shinyType: t, shinyPick: null }) };
        }) : [],
        ...(foe ? { foeName: foe.name, foeOvr: foe.ovr, foeIcon: TYPE_ICONS[types.length ? types[0].key : foe.type], foeMug: mugshotOf(foe.cls), foeSprite: trainerSpriteOf(foe.cls) } : { foeName: 'Desafiante secreto', foeOvr: gymming ? '≈' + foeOvrFor(lobbyLimit) : '?' }),
        foeTypes: types, foeTypesAria: 'Tipos do time adversário: ' + types.map((t) => t.title).join(', '),
        teamOvr,
        clearDisabled: !team.length,
        clear: () => this.setLobbyTeam(defaultTeam(), { swapPos: null, lobbyDrag: null }),
        mine: savedTeam().map((k, p) => {
          const open = () => { if (!this.lobbyJustDragged) { const f = loadPickFilter();
            // no ginásio o seletor já abre no tipo que as outras cartas têm em comum
            const rest = gymming ? sharedTypes(savedTeam().filter((x, i) => x && i !== p)) : [];
            this.setState({ swapPos: p, swapTier: gymming ? 0 : f.tier, swapType: rest[0] || (gymming ? '' : f.type), gymAll: false, swapMatch: loadMatchFilter() }); } };
          if (!k) {
            const over = this.state.lobbyDrag && this.state.lobbyDrag.over === p;
            return { idx: p, empty: true, label: (p + 1) + 'º', aria: (p + 1) + 'º: posição vazia, escolher carta', open, border: over ? '#F2F3F5' : '#3A3F4C' };
          }
          const d = BY_ID[k.id];
          const ld = this.state.lobbyDrag;
          const dragging = ld && ld.from === p;
          const target = ld && ld.over === p;
          const bad = !!foe && matchupOf(k, foe) <= BAD_MATCHUP;
          return Object.assign(cardVals(d, k.rarity, { label: (p + 1) + 'º' }), {
            idx: p,
            bad,
            aria: (p + 1) + 'º: ' + shinyName(d) + ' ' + RARITIES[k.rarity].name + ', OVR ' + d[4][k.rarity][4] + (bad ? ', muita desvantagem contra ' + foe.name : '') + '. Toque para trocar, arraste para mudar a ordem',
            open,
            pointerDown: (e) => this.lobbyStartDrag(p, e),
            z: dragging ? 10 : 1,
            transform: dragging ? 'translate(' + ld.dx + 'px, ' + ld.dy + 'px) scale(1.05)' : target ? 'scale(0.95)' : 'none',
            shadow: dragging ? '0 12px 28px rgba(0,0,0,0.55)' : target ? '0 0 0 2px #F2F3F5' : 'none',
            pe: dragging ? 'none' : 'auto',
            transition: dragging ? 'none' : 'transform 120ms ease-out'
          });
        }),
        bg: ok ? color : '#262A35', fg: ok ? '#12141A' : '#6B7180', disabled: ok ? 'false' : 'true',
        label: ok ? 'Confirmar time e batalhar' : energy.v <= 0 ? 'Sem energia' : !full ? 'Complete o time (' + team.length + ' de 6)' : teamOvr > lobbyLimit ? 'OVR do time acima de ' + lobbyLimit : 'Os 6 precisam ter um tipo em comum',
        confirm: () => { if (!ok) return; this.setState({ lobby: null }); this.fight(gymming ? GYM : defending ? DEFENSE : lobbyRun.cup); }
      };
    }

    // Trocar carta pela antessala: o mesmo seletor de Meu Time (filtro por classe e por tipo)
    let swapVals = null;
    const swapPos = lobbyVals ? this.state.swapPos : null;
    if (swapPos != null) {
      const slots = savedTeam();
      const current = slots[swapPos]; // null = posição vazia
      const curTypes = current ? BY_ID[current.id][2].split('/') : [];
      const pickTier = this.state.swapTier || 0;
      const pickType = this.state.swapType || '';
      const tierOf = (k) => BY_ID[k.id][4][k.rarity][5];
      const typesOf = (k) => BY_ID[k.id][2].split('/');
      // filtro de vantagem contra o próximo adversário (o último escolhido; na primeira vez, Vantagem)
      // desafiante secreto: não há filtro nem aviso de vantagem, mostra todas
      const foe = secret ? null : trainersFor(lobbyRun.cup, lobbyRun.seed)[lobbyRun.phase];
      const pickMatch = gymming ? (this.state.gymAll ? 'all' : 'near') : secret ? 'all' : this.state.swapMatch || 'adv';
      const score = {};
      COLLECTION.forEach((k) => { score[k.id + ':' + k.rarity] = foe ? matchupOf(k, foe) : 0; });
      const scoreOf = (k) => score[k.id + ':' + k.rarity];
      const gymLo = Math.max(1, gymCup.maxOvr - GYM_PICK_RANGE), gymHi = Math.min(99, gymCup.maxOvr + GYM_PICK_RANGE);
      const matchOk = (m, k) => m === 'all' || (m === 'near' ? ovrOf(k) >= gymLo && ovrOf(k) <= gymHi : m === 'adv' ? scoreOf(k) > 0 : scoreOf(k) < 0);
      // cartas já no time (a atual desta posição e espécies das outras posições) nem aparecem
      const inTeam = (k) => slots.some((x, p) => x && x.id === k.id && (p !== swapPos || x.rarity === k.rarity));
      const AVAIL = COLLECTION.filter((k) => !inTeam(k));
      const MPOOL = AVAIL.filter((k) => matchOk(pickMatch, k));
      const POOL = pickType ? MPOOL.filter((k) => typesOf(k).includes(pickType)) : MPOOL;
      const shown = POOL.filter((k) => pickTier === 0 || tierOf(k) === pickTier)
        .sort((a, b) => (pickMatch === 'adv' ? scoreOf(b) - scoreOf(a) : pickMatch === 'dis' ? scoreOf(a) - scoreOf(b) : 0) || ovrOf(b) - ovrOf(a) || a.id - b.id);
      // time acima do limite: o maior OVR que o substituto pode ter para a média caber
      // (média arredondada: soma de até 6 × limite + 2 ainda arredonda para o limite)
      const swapLimit = this.limitOf(gymming ? gymCup : defending ? DEFENSE_CUP : CUPS[lobbyRun.cup]);
      const swapOver = teamOvr > swapLimit;
      const subMax = 6 * swapLimit + 2 - (team.reduce((n, k) => n + ovrOf(k), 0) - (current ? ovrOf(current) : 0));
      swapVals = {
        picking: true,
        pickerTitle: current ? 'Trocar' : 'Escolher',
        overLimit: swapOver,
        teamOvr, teamOvrLabel: 'OVR ' + teamOvr + ' · máx. ' + swapLimit,
        subMaxLabel: subMax >= 1 ? 'substituto até OVR ' + subMax : 'só esta troca não basta',
        subMaxAria: 'O OVR do time é ' + teamOvr + ' e o limite é ' + swapLimit + (subMax >= 1 ? '. O substituto precisa ter OVR até ' + subMax : '. Trocar só esta carta não basta para caber no limite'),
        closePicker: () => this.setState({ swapPos: null }),
        matchAria: gymming ? 'Filtrar por OVR perto do limite' : 'Filtrar por vantagem contra o adversário',
        matchChips: (gymming ? [['near', 'OVR ' + gymLo + ' a ' + gymHi, GYM_COLOR], ['all', 'Todas', '#A4A9B6']]
          : secret ? [] : [['adv', 'Vantagem', '#7EE2A8'], ['dis', 'Desvantagem', '#FF6B6B'], ['all', 'Todas', '#A4A9B6']]).map(([m, name, color]) => {
          const on = m === pickMatch;
          const count = AVAIL.filter((k) => matchOk(m, k) && (!pickType || typesOf(k).includes(pickType)) && (pickTier === 0 || tierOf(k) === pickTier)).length;
          return {
            label: name + ' · ' + count, color, clip: m === 'all' || m === 'near' ? 'none' : m === 'adv' ? 'polygon(50% 0, 100% 100%, 0 100%)' : 'polygon(0 0, 100% 0, 50% 100%)',
            active: on ? 'true' : 'false', bg: on ? '#2E3340' : 'transparent', border: on ? color : '#2E3340',
            pick: () => { if (gymming) { this.setState({ gymAll: m === 'all' }); return; } this.setState({ swapMatch: m }); saveMatchFilter(m); }
          };
        }),
        tierChips: [0, 8, 7, 6, 5, 4, 3, 2, 1].map((n) => ({ n, count: n === 0 ? POOL.length : POOL.filter((k) => tierOf(k) === n).length })) // "Todas" e depois do mais forte ao mais fraco
          .filter((c) => c.n === 0 || c.n === pickTier || c.count > 0)
          .map((c) => {
            const on = c.n === pickTier;
            return {
              label: (c.n === 0 ? 'Todas' : TIERS[c.n].name) + ' · ' + c.count,
              color: c.n === 0 ? '#A4A9B6' : TIERS[c.n].color, clip: c.n === 0 ? 'none' : SHAPES[c.n].clip,
              active: on ? 'true' : 'false', bg: on ? '#2E3340' : 'transparent', border: on ? (c.n === 0 ? '#A4A9B6' : TIERS[c.n].color) : '#2E3340',
              pick: () => { this.setState({ swapTier: c.n }); savePickFilter({ tier: c.n }); }
            };
          }),
        typeChips: [''].concat(curTypes, TYPE_KEYS.filter((t) => !curTypes.includes(t)))
          .map((t) => ({ t, count: MPOOL.filter((k) => (pickTier === 0 || tierOf(k) === pickTier) && (!t || typesOf(k).includes(t))).length, has: !t || AVAIL.some((k) => typesOf(k).includes(t)) }))
          .filter((c) => c.has)
          .map((c) => {
            const on = c.t === pickType;
            const name = c.t ? TYPE_INFO[c.t][0] : 'Todos os tipos';
            return {
              name, label: c.t ? '' : 'Todos', hasIcon: !!c.t, icon: c.t ? TYPE_ICONS[c.t] : '',
              filter: c.count ? 'none' : 'grayscale(1) opacity(0.5)',
              aria: name + ', ' + c.count + (c.count === 1 ? ' carta' : ' cartas') + (curTypes.includes(c.t) ? ', tipo da carta atual' : ''),
              active: on ? 'true' : 'false', bg: on ? '#2E3340' : 'transparent',
              border: on ? (c.t ? TYPE_INFO[c.t][1] : '#A4A9B6') : curTypes.includes(c.t) ? '#3A3F4C' : '#2E3340',
              pick: () => { this.setState({ swapType: c.t }); savePickFilter({ type: c.t }); }
            };
          }),
        collection: shown.map((k) => {
          const d = BY_ID[k.id];
          const bad = scoreOf(k) <= BAD_MATCHUP;
          return Object.assign(cardVals(d, k.rarity, { label: '' }), {
            bad,
            opacity: 1,
            aria: shinyName(d) + ' ' + RARITIES[k.rarity].name + ', OVR ' + d[4][k.rarity][4],
            pick: () => {
              const next = slots.slice(); next[swapPos] = { id: k.id, rarity: k.rarity };
              this.setLobbyTeam(next, { swapPos: null });
            }
          });
        })
      };
    }

    const cups = CUPS.map((cup, i) => {
      const open = unlocked(i);
      const running = active.some((r) => r.cup === i);
      const problems = this.problemsFor(cup);
      let status, statusFg;
      if (!open) { status = 'Vença a ' + CUPS[i - 1].name; statusFg = '#6B7180'; }
      else if (running) { status = 'Em andamento'; statusFg = '#F2F3F5'; }
      else if (problems.length) { status = 'Time acima do limite'; statusFg = '#FF8A9A'; }
      else if (won[i]) { status = 'Campeão ✓'; statusFg = '#7EE2A8'; }
      else { status = 'Disponível'; statusFg = '#7EE2A8'; }

      return {
        name: cup.name, color: TIERS[cup.tier].color, clip: SHAPES[cup.tier].clip,
        rule: (cup.maxOvr >= 99 ? 'Sem limite de OVR' : won[i] ? 'Sem limite de OVR (já vencida)' : 'OVR do time até ' + cup.maxOvr),
        // à direita: a inscrição; copa já vencida mostra o valor riscado (passa a ser grátis)
        hasEntry: !!cup.entry, freeEntry: !cup.entry, entryAmt: fmtGold(cup.entry || 0),
        entryDeco: won[i] ? 'line-through' : 'none', entryFg: won[i] ? '#6B7180' : '#F2F3F5',
        status, statusFg,
        opacity: open ? 1 : 0.5,
        aria: cup.name + ', inscrição ' + (!cup.entry ? 'grátis' : won[i] ? 'grátis (era ' + fmtGold(cup.entry) + ')' : fmtGold(cup.entry)) + ', ' + status,
        open: () => this.setState({ sheet: i })
      };
    });

    let sheetVals = {};
    if (sheet !== null) {
      const cup = CUPS[sheet];
      const open = unlocked(sheet);
      const running = active.some((r) => r.cup === sheet);
      const problems = this.problemsFor(cup);
      const entryCost = won[sheet] ? 0 : cup.entry; // copa já vencida: inscrição grátis
      const broke = gold < entryCost;
      const canStart = open && !running && full && !broke; // OVR acima do limite só impede a batalha, não a inscrição
      sheetVals = {
        name: cup.name, color: TIERS[cup.tier].color, clip: SHAPES[cup.tier].clip,
        capName: cup.maxOvr >= 99 ? 'Sem limite' : 'até ' + cup.maxOvr,
        capColor: TIERS[cup.tier].color,
        capClip: SHAPES[cup.tier].clip,
        winPrize: fmtGold(cup.win),
        titleLabel: won[sheet] ? 'Título' : '1º título (×2)',
        titlePrize: fmtGold(cup.title * (won[sheet] ? 1 : 2)),
        foeCount: PHASES.length,
        foes: trainersFor(sheet, (this.state.next || [])[sheet]).map((f, p) => ({ phase: PHASES[p], name: f.name, ovr: f.ovr, icon: TYPE_ICONS[f.type], mug: mugshotOf(f.cls) })),
        hasProblems: open && problems.length > 0,
        problems: 'O OVR do seu time é ' + this.teamOvrOf(team) + ' e esta copa aceita até ' + cup.maxOvr + '. Você pode se inscrever, mas precisa baixar a média para batalhar.',
        cta: !full ? 'Complete o time em Meu Time' : !open ? 'Vença a ' + CUPS[sheet - 1].name + ' para liberar' : running ? 'Já em andamento' : broke ? 'Moedas insuficientes para a inscrição' : entryCost ? 'Pagar ' + fmtGold(entryCost) + ' e entrar' : 'Começar torneio',
        ctaBg: canStart ? TIERS[cup.tier].color : '#262A35', ctaFg: canStart ? '#12141A' : '#6B7180',
        entry: entryCost ? fmtGold(entryCost) : 'Grátis',
        start: () => {
          if (!canStart) return;
          // a campanha usa a seed que gerou a lista mostrada; a próxima campanha desta copa já ganha outra
          const next = (this.state.next || []).slice();
          const seed = next[sheet] || 0;
          next[sheet] = newRunSeed();
          this.commit({ gold: gold - entryCost, active: active.concat([{ cup: sheet, phase: 0, seed }]), next, sheet: null });
        }
      };
    }

    let resultVals = {};
    if (result) {
      const cup = CUPS[result.cupIndex];
      const o = result.out;
      // HP final de cada carta, refazendo os eventos
      const left = [result.mine, result.theirs].map((team) => team.map((k) => BY_ID[k.id][4][k.rarity][0]));
      o.events.forEach((e) => { left[1 - e.side][e.di] = e.hp; });
      // Destaques do seu time: MVP (mais nocautes), atacante (mais dano causado) e tanque (mais dano aguentado) — um selo por Pokémon
      const withBadges = (vals, events) => {
        const st = vals.map(() => ({ kos: 0, dmg: 0, took: 0 }));
        (events || []).forEach((e) => {
          if (e.miss) return;
          const real = Math.min(e.dmg, e.before == null ? e.dmg : e.before);
          if (e.side === 0 && st[e.ai]) {
            st[e.ai].dmg += real;
            if (e.ko) st[e.ai].kos++;
          } else if (e.side === 1 && st[e.di]) {
            st[e.di].took += real;
          }
        });
        const pick = (score) => { let b = -1; st.forEach((x, i) => { if (score(x) > 0 && (b < 0 || score(x) > score(st[b]))) b = i; }); return b; };
        const mvp = pick((x) => x.kos * 10000 + x.dmg);
        const dano = pick((x) => x.dmg);
        const tank = pick((x) => x.took);
        const tags = {};
        if (mvp >= 0 && st[mvp].kos > 0) tags[mvp] = ['MVP', '#FFD45C', '#12141A', st[mvp].kos + (st[mvp].kos === 1 ? ' nocaute' : ' nocautes')];
        if (dano >= 0 && !tags[dano]) tags[dano] = ['ATACANTE', '#7EE2A8', '#12141A', 'Mais dano causado: ' + st[dano].dmg];
        if (tank >= 0 && !tags[tank]) tags[tank] = ['TANQUE', '#8AB4FF', '#12141A', 'Mais dano aguentado: ' + st[tank].took];
        return vals.map((v, i) => {
          const t = tags[i];
          return Object.assign(v, t
            ? { hasBadge: true, badge: t[0], badgeBg: t[1], badgeFg: t[2], badgeTip: t[3], aria: v.aria + '. ' + (t[0] === 'MVP' ? 'MVP, ' : '') + t[3] }
            : { hasBadge: false, badge: '', badgeBg: 'transparent', badgeFg: '#12141A', badgeTip: '' });
        });
      };
      const finalTeam = (team, side) => team.map((k, i) => {
        const d = BY_ID[k.id];
        const c = d[4][k.rarity];
        const ko = left[side][i] <= 0;
        const winner = (side === 0) === o.won;
        const face = ko ? 3 : 0; // sem a cara de feliz (4)
        const ix = spriteCell(k.id);
        const pct = Math.round((left[side][i] / c[0]) * 100);
        return {
          ko, pct, color: pct > 50 ? '#4ADE80' : pct > 20 ? '#FACC15' : '#F87171',
          border: ko ? '#3A3F4C' : TIERS[c[5]].color, filter: ko ? 'grayscale(1)' : 'none',
          bx: -(ix % COLS) * 48, by: -Math.floor(ix / COLS) * 48 - face * 960,
          sprCls: side === 0 ? shinyCls(k.id) : '',
          aria: (side === 0 ? shinyName(d) : d[1]) + (ko ? ', nocauteado' : ', de pé com ' + left[side][i] + ' de HP')
        };
      });
      resultVals = {
        phase: result.phaseLabel, foe: result.foe,
        title: o.won ? (result.champion ? 'Campeão!' : 'Vitória!') : 'Derrota',
        color: o.won ? '#7EE2A8' : '#FF8A9A',
        score: result.gym ? (o.won ? 'Ginásio defendido!' : 'O desafiante venceu o seu ginásio.') + ' Próximo desafio: OVR até ' + result.nextCap + '.' + (result.gymXp ? ' Shiny: ' + result.gymXp : '') : result.defense ? (o.won ? 'Título defendido! O próximo desafiante já espera.' : 'O título foi embora. Vença a Copa Diamante para recuperar.') : o.won ? '' : 'A campanha acabou; tente de novo quando quiser.',
        prize: fmtGold(result.prize),
        hasBonus: !!(result.bonus && result.bonus.coins),
        bonusLabel: result.bonus && result.bonus.coins ? 'Bônus +' + fmtGold(result.bonus.coins) : '',
        champion: result.champion, cupColor: TIERS[cup.tier].color,
        essence: result.champEssence || 0,
        worldLabel: result.nowWorld && !result.wasWorld ? 'Você é o Campeão Mundial!' : result.wasWorld && !result.nowWorld ? 'Perdeu o status de Campeão Mundial' : '',
        worldColor: result.nowWorld ? '#B9F2FF' : '#FF8A9A',
        championLabel: result.firstTitle ? 'Primeiro título: prêmio em dobro' : 'Título da ' + cup.name,
        mine: withBadges(finalTeam(result.mine, 0), o.events),
        theirs: finalTeam(result.theirs, 1),
        mineLeft: o.left + '/6 de pé', theirsLeft: o.foeLeft + '/6 de pé'
      };
    }

    return {
      goldLabel: fmtGold(gold), goldAria: 'Moedas: ' + fmtGold(gold),
      energyLabel: String(energy.v), energyAria: 'Energia: ' + energy.v + ' de ' + ENERGY_MAX,
      energySub: energy.v >= ENERGY_MAX ? '' : '+1 de energia em ' + mmss(energy.next),
      teamOvr, teamColor: TIERS[teamTier].color, teamClip: SHAPES[teamTier].clip, teamPad: SHAPES[teamTier].pad,
      teamMini: savedTeam().map((k) => {
        if (!k) return { cls: '', name: 'Posição vazia', tierColor: 'transparent', border: '1px dashed #3A3F4C', bx: 0, by: 0 };
        const i = k.id - 1;
        return { cls: 'spr-sm' + shinyCls(k.id), name: shinyName(BY_ID[k.id]), tierColor: TIERS[BY_ID[k.id][4][k.rarity][5]].color, border: '0', bx: -(i % COLS) * 40, by: -Math.floor(i / COLS) * 40 };
      }),
      worldChampion: isWorldChampion(), championEssence: CHAMPION_ESSENCE,
      defense: (() => {
        const champ = isWorldChampion();
        const ok = champ && full && energy.v > 0;
        return {
          win: fmtGold(DEFENSE_CUP.win), opacity: champ ? 1 : 0.5, border: champ ? '#B9F2FF' : '#2E3340',
          disabled: !ok, bg: ok ? '#B9F2FF' : '#262A35', fg: ok ? '#12141A' : '#A4A9B6',
          label: !champ ? 'Só para o Campeão Mundial' : !full ? 'Complete o time em Meu Time' : energy.v <= 0 ? 'Sem energia' : 'Batalhar',
          open: () => { if (ok) this.setState({ lobby: DEFENSE }); }
        };
      })(),
      gym: (() => {
        const open = gymUnlocked();
        const ok = open && energy.v > 0; // time incompleto ou de tipos misturados ainda abre: dá para montar na antessala
        return {
          color: GYM_COLOR, win: fmtGold(GYM_WIN), essence: GYM_ESSENCE, opacity: open ? 1 : 0.5, border: open ? GYM_COLOR : '#2E3340',
          rule: open ? 'Desafio atual: 6 do mesmo tipo, OVR até ' + this.state.gymCap : '6 do mesmo tipo e OVR máximo sorteado',
          disabled: !ok, bg: ok ? GYM_COLOR : '#262A35', fg: ok ? '#12141A' : '#A4A9B6',
          label: !open ? 'Vença a Copa Diamante' : energy.v <= 0 ? 'Sem energia' : 'Batalhar',
          open: () => { if (ok) this.setState({ lobby: GYM }); }
        };
      })(),
      incomplete: !full, teamCount: team.length,
      active: activeVals, noActive: activeVals.length === 0,
      cups,
      lobbyOpen: !!lobbyVals, lobby: lobbyVals || {}, closeLobby: () => this.setState({ lobby: null, swapPos: null }),
      swapOpen: !!swapVals, swap: swapVals || {},
      sheetOpen: sheet !== null, sheet: sheetVals,
      closeSheet: () => this.setState({ sheet: null }),
      resultOpen: !!result, result: resultVals,
      closeResult: () => this.setState({ result: null }),
      ...(() => {
        const cs = loadSave().consolation;
        const open = !!(cs && cs.seen === false) && !this.state.battle && !this.state.result;
        if (!open) return { consolationOpen: false, consolation: {} };
        const hms = (ms) => { const t = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(t / 3600) + 'h ' + String(Math.floor(t / 60) % 60).padStart(2, '0') + 'min ' + String(t % 60).padStart(2, '0') + 's'; };
        const full = energy.v >= ENERGY_MAX;
        return {
          consolationOpen: true,
          consolation: {
            gold: fmtGold(cs.gold), essence: fmtGold(cs.essence),
            packNote: 'dá para ' + cs.packs + ' pacotes ' + cs.pack,
            nextLabel: full ? 'Cheia' : mmss(energy.next),
            fullLabel: full ? 'Cheia' : hms(energy.next + (ENERGY_MAX - energy.v - 1) * ENERGY_MS),
            energyNow: String(energy.v),
          },
          closeConsolation: () => { writeSave({ consolation: Object.assign({}, cs, { seen: true }) }); this.setState({ tick: Date.now() }); },
        };
      })(),
      shinyGoal: SHINY_GOAL,
      shinyModal: (() => {
        const type = lobbyVals && gymming ? this.state.shinyType : null;
        if (!type || gymXp(type) < SHINY_GOAL) return null;
        const pick = this.state.shinyPick;
        const list = shinyChoices(type, (d) => rarityOf(d) >= 0);
        const close = () => this.setState({ shinyType: null, shinyPick: null });
        return {
          type: TYPE_INFO[type][0], icon: TYPE_ICONS[type], color: TYPE_COLORS[type], close, empty: !list.length, ready: pick != null,
          list: list.map((d) => ({ id: d[0], name: d[1], on: pick === d[0], bx: -((d[0] - 1) % COLS) * 80, by: -Math.floor((d[0] - 1) / COLS) * 80, pick: () => this.setState({ shinyPick: d[0] }) })),
          note: pick != null ? 'O contador de ' + TYPE_INFO[type][0] + ' volta a 0.' : 'Escolha 1 Pokémon para ganhar a versão shiny.',
          confirm: () => {
            if (pick == null || !claimShiny(type, pick)) return;
            // mostra o shiny novo aberto na Pokédex
            try { sessionStorage.setItem('put.openDex', JSON.stringify({ id: pick, rarity: rarityOf(DATA.find((d) => d[0] === pick)) })); } catch (e) { /* abre a Pokédex sem a carta */ }
            window.location.hash = '#pokedex';
          }
        };
      })(),
      battleOpen: !!this.state.battle, battle: this.battleVals(), toggleFast4: () => this.setMult(4)
    };
  }
}
installAchToasts(Component);


Component.prototype.render = function () {
  const v = this.renderVals() || {};
  return (<><style>{CSS + SHINY_CSS}</style><div style={S("width: 390px; height: 844px; position: relative; overflow: hidden; background: #12141A; color: #F2F3F5; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column")}>{v.achOn ? (<><div role="status" className={String(v.achCls ?? "ach-toast")} style={S("position: absolute; z-index: 200; top: 14px; left: 16px; right: 16px; display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 14px; background: #1C1F27; border: 1px solid #FACC15; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5); pointer-events: none")}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M8 4h8v5a4 4 0 0 1-8 0z"></path><path d="M8 6H5a2 2 0 0 0 0 4h3"></path><path d="M16 6h3a2 2 0 0 1 0 4h-3"></path><path d="M12 13v4"></path><path d="M8 20h8"></path><path d="M9 17h6v3H9z"></path></svg><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px")}><span style={S("font-size: 11px; font-weight: 700; letter-spacing: 0.5px; color: #FACC15")}>{"CONQUISTA DESBLOQUEADA"}<span role="img" aria-label={String(v.achRewardAria ?? "")} style={S("display: inline-flex; align-items: center; gap: 4px; margin-left: 8px; color: #B57EDC")}>{v.achReward}<span aria-hidden="true" style={S("width: 9px; height: 9px; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span></span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; color: #F2F3F5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achName}</span><span style={S("font-size: 12px; color: #A4A9B6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achDesc}</span></span></div></>) : null}<header style={S("padding: 20px 20px 12px; display: flex; align-items: center; justify-content: space-between")}><div style={S("display: flex; flex-direction: column; gap: 2px")}><h1 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 700; letter-spacing: -0.5px")}>{"Batalhar"}</h1>{v.energySub ? (<><span style={S("font-size: 13px; color: #A4A9B6")}>{v.energySub}</span></>) : null}</div></header><main className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding: 0 16px 16px; display: flex; flex-direction: column; gap: 18px")}><a href="#time" aria-label={"Seu time, OVR " + String(v.teamOvr ?? "") + ". Editar em Meu Time"} style={S("border-radius: 14px; background: #1C1F27; padding: 10px 12px; display: flex; align-items: center; gap: 10px; text-decoration: none; color: #F2F3F5")}><span style={S("position: relative; width: 38px; height: 38px; flex-shrink: 0; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(v.teamColor ?? "") + "; clip-path: " + String(v.teamClip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(v.teamPad ?? "") + "px; color: #12141A; font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 700; line-height: 1")}>{v.teamOvr}</span></span><span style={S("flex: 1; min-width: 0; display: flex; gap: 2px")}>{(v.teamMini || []).map((m, __i4) => (<React.Fragment key={__i4}><span className={String(m.cls ?? "")} title={String(m.name ?? "")} style={S("width: 40px; height: 40px; flex-shrink: 0; box-sizing: border-box; border-radius: 6px; border: " + String(m.border ?? "") + "; background-position: " + String(m.bx ?? "") + "px " + String(m.by ?? "") + "px; background-size: 520px 4000px; box-shadow: inset 0 -3px 0 " + String(m.tierColor ?? ""))}></span></React.Fragment>))}</span><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A4A9B6" strokeWidth="2" strokeLinecap="round"><path d="M9 6l6 6-6 6"></path></svg></a>{v.worldChampion ? (<><div role="status" style={S("border-radius: 14px; border: 1px solid #B9F2FF; background: linear-gradient(100deg, rgba(185, 242, 255, 0.18), rgba(185, 242, 255, 0.05)); padding: 10px 12px; display: flex; align-items: center; gap: 10px")}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B9F2FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5z"></path><path d="M5 21h14"></path></svg><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; color: #B9F2FF")}>{"Campeão Mundial"}</span><span style={S("font-size: 12px; color: #C3C8D4")}>{"Copa Diamante e defesa do título, até perder"}</span></span><span aria-label={"Mais " + v.championEssence + " de essência por vitória na Copa Diamante e na defesa do título"} style={S("flex-shrink: 0; display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 700; color: #B57EDC")}>{"+"}{v.championEssence}<span aria-hidden="true" style={S("width: 11px; height: 11px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span><span style={S("font-weight: 400; color: #C3C8D4")}>{"por vitória"}</span></span></div></>) : null}{v.incomplete ? (<><div role="alert" style={S("border-radius: 12px; border: 1px solid #5A2A33; background: #241A1E; padding: 10px 12px; display: flex; align-items: center; gap: 10px")}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF8A9A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M12 3l10 18H2z"></path><path d="M12 10v5M12 18v.5"></path></svg><span style={S("flex: 1; font-size: 13px; line-height: 18px; color: #F2F3F5")}>{"Seu time tem "}<strong>{v.teamCount}{"/6"}</strong>{" Pokémon. Para batalhar, complete as 6 posições."}</span><a href="#time" style={S("flex-shrink: 0; font-size: 13px; font-weight: 600; color: #FF8A9A")}>{"Meu Time"}</a></div></>) : null}<section aria-label="Em andamento" style={S("display: flex; flex-direction: column; gap: 8px")}><span style={S("font-size: 14px; font-weight: 600")}>{"Em andamento"}</span>{v.noActive ? (<><span style={S("border-radius: 14px; border: 1px dashed #2E3340; padding: 16px; font-size: 13px; color: #A4A9B6; text-align: center")}>{"Nenhum torneio em andamento. Escolha um abaixo."}</span></>) : null}{(v.active || []).map((a, __i3) => (<React.Fragment key={__i3}><div style={S("border-radius: 14px; background: #1C1F27; border: 1px solid " + String(a.color ?? "") + "; padding: 12px; display: flex; flex-direction: column; gap: 12px")}><div style={S("display: flex; align-items: center; gap: 10px")}><span aria-hidden="true" style={S("width: 22px; height: 22px; flex-shrink: 0; background: " + String(a.color ?? "") + "; clip-path: " + String(a.clip ?? ""))}></span><span style={S("flex: 1; display: flex; flex-direction: column")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 700")}>{a.name}</span><span style={S("font-size: 12px; color: #A4A9B6")}>{a.phaseLabel}</span></span><button type="button" onClick={a.quit} style={S("height: 28px; padding: 0 10px; border-radius: 14px; border: 1px solid #2E3340; background: transparent; color: #A4A9B6; font-size: 12px; cursor: pointer")}>{"Desistir"}</button></div><div role="img" aria-label={String(a.ladderAria ?? "")} style={S("display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 4px")}>{(a.steps || []).map((s, __i6) => (<React.Fragment key={__i6}><span style={S("display: flex; flex-direction: column; gap: 4px")}><span style={S("height: 4px; border-radius: 2px; background: " + String(s.bar ?? ""))}></span><span style={S("font-size: 11px; text-align: center; color: " + String(s.fg ?? "") + "; font-weight: " + String(s.weight ?? ""))}>{s.label}</span></span></React.Fragment>))}</div><div style={S("display: flex; align-items: center; gap: 10px; border-radius: 10px; background: #262A35; padding: 8px 10px")}><span style={S("width: 36px; height: 36px; flex-shrink: 0; border-radius: 18px; background: #12141A; display: flex; align-items: center; justify-content: center")}>{a.foeMug ? <img src={a.foeMug} width="36" height="36" alt="" style={S("display: block; border-radius: 50%")} /> : <img src={String(a.foeIcon ?? "")} width="26" height="26" alt="" />}</span>{a.foeSprite ? <img src={a.foeSprite} width="88" height="88" alt="" draggable="false" style={S("display: block; flex-shrink: 0; margin: -8px -8px -8px -6px; image-rendering: pixelated")} /> : null}<span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"Próximo adversário"}</span><span style={S("display: flex; align-items: center; flex-wrap: wrap; gap: 3px 6px; min-width: 0")}><span style={S("min-width: 0; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{a.foeName}</span><span role="img" aria-label={String(a.foeTypesAria ?? "")} style={S("display: flex; align-items: center; gap: 2px; flex-shrink: 0")}>{(a.foeTypes || []).map((ft, __i9) => (<React.Fragment key={__i9}><img src={String(ft.icon ?? "")} width="14" height="14" alt="" title={String(ft.title ?? "")} style={S("display: block")} /></React.Fragment>))}</span></span></span><span style={S("display: flex; flex-direction: column; align-items: flex-end")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"OVR"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 700")}>{a.foeOvr}</span></span></div><button type="button" onClick={a.fight} aria-disabled={String(a.fightDisabled ?? "")} style={S("height: 48px; border-radius: 12px; border: 0; background: " + String(a.fightBg ?? "") + "; color: " + String(a.fightFg ?? "") + "; font-size: 15px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px")}>{a.fightLabel}<span style={S("display: flex; align-items: center; gap: 2px; font-size: 13px")}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round"></path></svg>{"1"}</span></button></div></React.Fragment>))}</section><section aria-label="Novo torneio" style={S("display: flex; flex-direction: column; gap: 8px")}><span style={S("font-size: 14px; font-weight: 600")}>{"Novo torneio"}</span>{(v.cups || []).map((c, __i3) => (<React.Fragment key={__i3}><button type="button" onClick={c.open} aria-label={String(c.aria ?? "")} style={S("border-radius: 14px; border: 1px solid #2E3340; background: #1C1F27; padding: 10px 12px; display: flex; align-items: center; gap: 12px; color: #F2F3F5; text-align: left; cursor: pointer; opacity: " + String(c.opacity ?? ""))}><span aria-hidden="true" style={S("width: 26px; height: 26px; flex-shrink: 0; background: " + String(c.color ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 15px; font-weight: 600")}>{c.name}</span><span style={S("font-size: 12px; color: #A4A9B6; display: flex; align-items: center; flex-wrap: wrap; gap: 4px")}>{c.rule}</span></span><span style={S("display: flex; flex-direction: column; align-items: flex-end; gap: 3px")}>{c.hasEntry ? (<><span style={S("display: flex; align-items: center; gap: 4px; font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700; color: " + String(c.entryFg ?? ""))}><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg><span style={S("text-decoration: " + String(c.entryDeco ?? "") + "; text-decoration-thickness: 2px")}>{c.entryAmt}</span></span></>) : null}{c.freeEntry ? (<><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700")}>{"Grátis"}</span></>) : null}<span style={S("font-size: 11px; font-weight: 600; color: " + String(c.statusFg ?? ""))}>{c.status}</span></span></button></React.Fragment>))}<div role="group" aria-label="Líder de Ginásio" style={S("border-radius: 14px; border: 1px solid " + v.gym.border + "; background: #1C1F27; padding: 12px; display: flex; flex-direction: column; gap: 10px; opacity: " + v.gym.opacity)}><div style={S("display: flex; align-items: center; gap: 12px")}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={v.gym.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M12 3l7 3v5c0 4.6-2.9 8-7 10-4.1-2-7-5.4-7-10V6z"></path><path d="M12 8l1.2 2.5 2.8.4-2 1.9.5 2.7-2.5-1.3-2.5 1.3.5-2.7-2-1.9 2.8-.4z"></path></svg><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 15px; font-weight: 600")}>{"Líder de Ginásio"}</span><span style={S("font-size: 12px; color: #A4A9B6")}>{v.gym.rule}</span></span><span style={S("display: flex; flex-direction: column; align-items: flex-end; gap: 3px")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700")}>{"Grátis"}</span><span aria-label={v.gym.win + " moedas e " + v.gym.essence + " de essência por vitória"} style={S("display: flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600; color: #C3C8D4")}><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{"+"}{v.gym.win}<span style={S("display: inline-flex; align-items: center; gap: 3px; color: #B57EDC")}>{"+"}{v.gym.essence}<span aria-hidden="true" style={S("width: 9px; height: 9px; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span>{" por vitória"}</span></span></div><button type="button" onClick={v.gym.open} disabled={v.gym.disabled} style={S("height: 44px; border-radius: 12px; border: 0; background: " + v.gym.bg + "; color: " + v.gym.fg + "; font-size: 14px; font-weight: 700; cursor: " + (v.gym.disabled ? "default" : "pointer") + "; display: flex; align-items: center; justify-content: center; gap: 8px")}>{v.gym.label}{v.gym.disabled ? null : (<span style={S("display: flex; align-items: center; gap: 2px; font-size: 13px")}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round"></path></svg>{"1"}</span>)}</button></div><div role="group" aria-label="Campeão Mundial: defesa do título" style={S("border-radius: 14px; border: 1px solid " + v.defense.border + "; background: #1C1F27; padding: 12px; display: flex; flex-direction: column; gap: 10px; opacity: " + v.defense.opacity)}><div style={S("display: flex; align-items: center; gap: 12px")}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#B9F2FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5z"></path><path d="M5 21h14"></path></svg><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 15px; font-weight: 600")}>{"Campeão Mundial"}</span><span style={S("font-size: 12px; color: #A4A9B6")}>{"Receber desafiante e defender título"}</span></span><span style={S("display: flex; flex-direction: column; align-items: flex-end; gap: 3px")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700")}>{"Grátis"}</span><span aria-label={v.defense.win + " moedas por vitória"} style={S("display: flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600; color: #C3C8D4")}><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{"+"}{v.defense.win}{" por vitória"}</span></span></div><button type="button" onClick={v.defense.open} disabled={v.defense.disabled} style={S("height: 44px; border-radius: 12px; border: 0; background: " + v.defense.bg + "; color: " + v.defense.fg + "; font-size: 14px; font-weight: 700; cursor: " + (v.defense.disabled ? "default" : "pointer") + "; display: flex; align-items: center; justify-content: center; gap: 8px")}>{v.defense.label}{v.defense.disabled ? null : (<span style={S("display: flex; align-items: center; gap: 2px; font-size: 13px")}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round"></path></svg>{"1"}</span>)}</button></div></section></main><nav aria-label="Navegação principal" style={S("height: 72px; flex-shrink: 0; border-top: 1px solid #262A35; background: #15171E; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr))")}><a href="#time" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"></rect><rect x="14" y="4" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>{"Meu Time"}</a><a href="#batalhar" aria-current="page" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #FFD45C; font-weight: 600")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path></svg>{"Batalhar"}</a><a href="#pacote" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"></rect><path d="M9 7V5a3 3 0 0 1 6 0v2"></path></svg>{"Loja"}</a><a href="#pokedex" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6"></path><path d="M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg>{"Pokédex"}</a><a href="#perfil" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>{"Perfil"}</a></nav>{v.lobbyOpen ? (<><div className="sheet-bg" style={S("position: absolute; z-index: 20; inset: 0; background: rgba(5, 6, 9, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><button type="button" onClick={v.closeLobby} aria-label="Fechar" style={S("flex: 1; min-height: 40px; border: 0; background: transparent; cursor: pointer")}></button><section aria-label="Antes da batalha" style={S("background: #1C1F27; border-radius: 20px 20px 0 0; padding: 10px 16px 9px; display: flex; flex-direction: column; gap: 8px; border-top: 3px solid " + (v.lobby.color || "#FFD45C"))}><div style={S("display: flex; align-items: center; gap: 10px")}><span aria-hidden="true" style={S("width: 26px; height: 26px; flex-shrink: 0; background: " + String(v.lobby.color ?? "") + "; clip-path: " + String(v.lobby.clip ?? ""))}></span><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column")}><h2 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 18px; line-height: 22px; font-weight: 700")}>{"Antes da batalha"}</h2><span style={S("font-size: 12px; line-height: 16px; color: #A4A9B6")}>{v.lobby.phase}</span></span><button type="button" onClick={v.closeLobby} aria-label="Fechar" style={S("width: 36px; height: 36px; flex-shrink: 0; border-radius: 18px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; cursor: pointer; font-size: 18px")}>{"×"}</button></div><div style={S("display: flex; align-items: center; gap: 10px; border-radius: 12px; background: #262A35; padding: 6px 12px")}>{v.lobby.foeSprite && !v.lobby.foeMug && !v.lobby.secret ? null : <span style={S("width: 40px; height: 40px; flex-shrink: 0; border-radius: 20px; background: #12141A; display: flex; align-items: center; justify-content: center")}>{v.lobby.secret ? <span aria-hidden="true" style={S("font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #B9F2FF")}>{"?"}</span> : v.lobby.foeMug ? <img src={v.lobby.foeMug} width="40" height="40" alt="" style={S("display: block; border-radius: 50%")} /> : <img src={String(v.lobby.foeIcon ?? "")} width="28" height="28" alt="" />}</span>}{v.lobby.foeSprite ? <img src={v.lobby.foeSprite} width="88" height="88" alt="" draggable="false" style={S("display: block; flex-shrink: 0; margin: -10px -8px -10px -10px; image-rendering: pixelated")} /> : null}<span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px")}><span aria-label={"Você vai enfrentar " + v.lobby.foeName} style={S("font-size: 15px; line-height: 20px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.lobby.foeName}</span>{v.lobby.secret ? <span style={S("font-size: 11px; color: #C3C8D4")}>{v.lobby.secretNote}</span> : <span role="img" aria-label={String(v.lobby.foeTypesAria ?? "")} style={S("display: flex; flex-wrap: wrap; align-items: center; gap: 4px")}>{(v.lobby.foeTypes || []).map((ft, __i7) => (<React.Fragment key={__i7}><span style={S("display: flex; align-items: center; gap: 2px; font-size: 11px; color: #C3C8D4")}><img src={String(ft.icon ?? "")} width="16" height="16" alt="" style={S("display: block")} />{ft.countLabel}</span></React.Fragment>))}</span>}</span><span style={S("display: flex; flex-direction: column; align-items: flex-end")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"OVR"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; line-height: 24px; font-weight: 700")}>{v.lobby.foeOvr}</span></span></div><div style={S("display: flex; align-items: center; gap: 8px")}><span style={S("flex: 1; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 6px; flex-wrap: wrap")}><span>{"Time · OVR "}<span style={S("color: " + String(v.lobby.teamOvrColor ?? ""))}>{v.lobby.teamOvr}</span></span>{v.lobby.overLimit ? (<><span style={S("height: 20px; padding: 0 8px; border-radius: 10px; background: rgba(255, 138, 154, 0.14); color: #FF8A9A; font-size: 11px; font-weight: 700; display: flex; align-items: center")}>{v.lobby.limitLabel}</span></>) : null}<button type="button" onClick={v.lobby.clear} disabled={v.lobby.clearDisabled} aria-label="Limpar time" style={S("height: 28px; padding: 0 8px; border-radius: 14px; border: 1px solid #2E3340; background: transparent; color: " + (v.lobby.clearDisabled ? "#6B7180" : "#F2F3F5") + "; font-size: 12px; font-weight: 600; white-space: nowrap; cursor: " + (v.lobby.clearDisabled ? "default" : "pointer"))}>{"Limpar"}</button></span><span aria-label={String(v.lobby.rewardAria ?? "")} style={S("flex-shrink: 0; display: flex; align-items: center; gap: 4px; font-size: 11px; color: #C3C8D4")}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{"+"}{v.lobby.winLabel}<span style={S("color: #7EE2A8; font-weight: 600")}>{v.lobby.bonusLabel}</span>{v.lobby.essence ? (<><span style={S("display: inline-flex; align-items: center; gap: 4px; margin-left: 4px; color: #B57EDC; font-weight: 600")}>{"+"}{v.lobby.essence}<span aria-hidden="true" style={S("width: 10px; height: 10px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span></>) : null}</span></div>{v.lobby.gymRule ? <span role="status" style={S("display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: " + (v.lobby.gymOk ? "#7EE2A8" : "#FF8A9A"))}>{v.lobby.gymIcons.map((g) => (<span key={g.src} role="img" aria-label={g.aria} title={g.aria} style={S("position: relative; width: 28px; height: 28px; flex-shrink: 0; display: flex; align-items: center; justify-content: center")}><svg aria-hidden="true" width="28" height="28" viewBox="0 0 36 36" style={S("position: absolute; inset: 0; transform: rotate(-90deg)")}><circle cx="18" cy="18" r="16" fill="none" stroke="#2E3340" strokeWidth="3"></circle>{g.xp > 0 ? <circle cx="18" cy="18" r="16" fill="none" stroke={g.ready ? "#FFD45C" : g.color} strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray={g.xp + " 100"}></circle> : null}</svg><img src={g.src} width="17" height="17" alt="" /></span>))}<span style={S("display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 8px")}>{v.lobby.gymRule}{v.lobby.gymIcons.length ? <span style={S("font-size: 11px; font-weight: 500; color: #A4A9B6")}>{"Shiny: " + v.lobby.gymIcons.map((g) => g.xp + "/" + v.shinyGoal).join(" · ")}</span> : null}</span><span style={S("margin-left: auto; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px")}>{v.lobby.gymIcons.filter((g) => g.ready).map((g) => (<button key={g.src} type="button" onClick={g.claim} style={S("height: 28px; padding: 0 12px; border-radius: 14px; border: 0; background: #FFD45C; color: #12141A; font-size: 12px; font-weight: 700; cursor: pointer")}>{g.label}</button>))}</span></span> : null}<div role="list" aria-label="Seu time" style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{(v.lobby.mine || []).map((m, __i5) => m.empty ? (<button key={__i5} type="button" role="listitem" data-lslot={String(m.idx)} onClick={m.open} aria-label={m.aria} style={S("position: relative; height: 188px; box-sizing: border-box; border-radius: 6px; background: transparent; padding: 0; color: #A4A9B6; border: 2px dashed " + m.border + "; cursor: pointer")}><span style={S("position: absolute; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700")}>{m.label}</span><span style={S("position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; pointer-events: none")}><span aria-hidden="true" style={S("font-size: 30px; line-height: 1")}>{"+"}</span><span style={S("font-size: 12px")}>{"Escolher carta"}</span></span></button>) : (<React.Fragment key={__i5}><button type="button" role="listitem" data-lslot={String(m.idx ?? "")} onPointerDown={m.pointerDown} onClick={m.open} aria-label={String(m.aria ?? "")} style={S("position: relative; height: 188px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; border: 2px solid " + String(m.tierColor ?? "") + "; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; z-index: " + String(m.z ?? "") + "; transform: " + String(m.transform ?? "") + "; box-shadow: " + String(m.shadow ?? "") + "; pointer-events: " + String(m.pe ?? "") + "; transition: " + String(m.transition ?? ""))}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(m.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(m.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={m.fxR} tier={m.fxTier} owned={m.fxOwned} /><span className={String(m.shineCls ?? "")} aria-hidden="true"></span><span className={String(m.glowCls ?? "")} aria-hidden="true"></span>{m.bad ? (<><span aria-hidden="true" style={S("position: absolute; z-index: 5; left: 0; right: 0; top: 104px; display: flex; justify-content: center; pointer-events: none")}><span style={S("display: inline-block; padding: 4px 8px; border-radius: 6px; background: #DC2626; color: #F2F3F5; font-family: 'Space Grotesk', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.5px; white-space: nowrap; box-shadow: 0 2px 6px rgba(0,0,0,.5); transform: rotate(-8deg)")}>{"DESVANTAGEM"}</span></span></>) : null}<span className={String(m.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(m.tierColor ?? "") + "; clip-path: " + String(m.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(m.padB ?? "") + "px; color: " + String(m.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{m.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #F2F3F5; text-shadow: 0 0 2px #12141A, 0 1px 2px #12141A, 0 0 3px #12141A")}>{m.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 8px 4px 4px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className={"spr" + (m.sprCls || "")} aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(m.bx ?? "") + "px " + String(m.by ?? "") + "px; filter: " + String(m.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{m.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(m.type1Icon ?? "")} width="14" height="14" alt={String(m.type1Name ?? "")} title={String(m.type1Name ?? "")} style={S("display: block; filter: " + String(m.iconFilter ?? ""))} />{m.hasType2 ? (<><img src={String(m.type2Icon ?? "")} width="14" height="14" alt={String(m.type2Name ?? "")} title={String(m.type2Name ?? "")} style={S("display: block; filter: " + String(m.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(m.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{m.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(m.tierColor ?? "") + "; clip-path: " + String(m.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{m.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{m.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{m.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{m.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{m.spe}</span></span></span></span></button></React.Fragment>))}</div><button type="button" onClick={v.lobby.confirm} aria-disabled={String(v.lobby.disabled ?? "")} style={S("height: 44px; flex-shrink: 0; border-radius: 12px; border: 0; background: " + String(v.lobby.bg ?? "") + "; color: " + String(v.lobby.fg ?? "") + "; font-size: 15px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px")}>{v.lobby.label}<span style={S("display: flex; align-items: center; gap: 2px; font-size: 13px")}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round"></path></svg>{"1"}</span></button></section></div></>) : null}{v.swapOpen ? (<><div className="sheet-bg" style={S("position: absolute; z-index: 30; inset: 0; background: rgba(5, 6, 9, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><button type="button" onClick={v.swap.closePicker} aria-label="Fechar" style={S("flex: 1; min-height: 80px; border: 0; background: transparent; cursor: pointer")}></button><section aria-label="Escolher carta" style={S("height: 640px; background: #1C1F27; border-radius: 20px 20px 0 0; padding: 18px 16px 0; display: flex; flex-direction: column; gap: 12px; border-top: 3px solid " + (v.lobby && v.lobby.color || "#FFD45C"))}><div style={S("display: flex; align-items: center; justify-content: space-between")}><div style={S("display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-width: 0")}><h2 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{v.swap.pickerTitle}</h2>{v.swap.overLimit ? (<><span role="note" aria-label={String(v.swap.subMaxAria ?? "")} style={S("display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600")}><span style={S("color: #FF8A9A")}>{v.swap.teamOvrLabel}</span><span style={S("height: 20px; padding: 0 8px; border-radius: 10px; background: rgba(126, 226, 168, 0.14); color: #7EE2A8; font-size: 11px; font-weight: 700; display: flex; align-items: center")}>{v.swap.subMaxLabel}</span></span></>) : null}</div><button type="button" onClick={v.swap.closePicker} aria-label="Fechar" style={S("width: 36px; height: 36px; border-radius: 18px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; cursor: pointer; font-size: 18px")}>{"×"}</button></div>{(v.swap.matchChips || []).length ? (<div role="group" aria-label={v.swap.matchAria} className="scroll" style={S("display: flex; gap: 6px; flex-shrink: 0; overflow-x: auto; white-space: nowrap; margin: 0 -16px; padding: 0 16px")}>{(v.swap.matchChips || []).map((chip, __i5) => (<React.Fragment key={__i5}><button type="button" onClick={chip.pick} aria-pressed={String(chip.active ?? "")} style={S("flex-shrink: 0; height: 32px; padding: 0 12px; border-radius: 16px; border: 1px solid " + String(chip.border ?? "") + "; background: " + String(chip.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; cursor: pointer")}><span aria-hidden="true" style={S("width: 10px; height: 10px; flex-shrink: 0; border-radius: " + (chip.clip === "none" ? "5px" : "0") + "; background: " + String(chip.color ?? "") + "; clip-path: " + String(chip.clip ?? ""))}></span>{chip.label}</button></React.Fragment>))}</div>) : null}<div role="group" aria-label="Filtrar por classe" className="scroll" style={S("display: flex; gap: 6px; flex-shrink: 0; overflow-x: auto; white-space: nowrap; margin: 0 -16px; padding: 0 16px")}>{(v.swap.tierChips || []).map((chip, __i5) => (<React.Fragment key={__i5}><button type="button" onClick={chip.pick} aria-pressed={String(chip.active ?? "")} style={S("flex-shrink: 0; height: 32px; padding: 0 12px; border-radius: 16px; border: 1px solid " + String(chip.border ?? "") + "; background: " + String(chip.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; cursor: pointer")}><span aria-hidden="true" style={S("width: 11px; height: 11px; flex-shrink: 0; background: " + String(chip.color ?? "") + "; clip-path: " + String(chip.clip ?? ""))}></span>{chip.label}{" "}</button></React.Fragment>))}</div><div role="group" aria-label="Filtrar por tipo" style={S("display: flex; flex-wrap: wrap; gap: 6px; flex-shrink: 0")}>{(v.swap.typeChips || []).map((tc, __i5) => (<React.Fragment key={__i5}><button type="button" onClick={tc.pick} aria-pressed={String(tc.active ?? "")} aria-label={String(tc.aria ?? "")} title={String(tc.name ?? "")} style={S("flex-shrink: 0; height: 32px; min-width: 36px; padding: 0 8px; box-sizing: border-box; border-radius: 16px; border: 1px solid " + String(tc.border ?? "") + "; background: " + String(tc.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer")}>{tc.hasIcon ? (<><img src={String(tc.icon ?? "")} width="18" height="18" alt="" style={S("display: block; filter: " + String(tc.filter ?? ""))} /></>) : null}{tc.label}</button></React.Fragment>))}</div><div className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding-bottom: 16px")}><div style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{(v.swap.collection || []).map((c, __i6) => (<React.Fragment key={__i6}><button type="button" onClick={c.pick} aria-label={String(c.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; width: 100%; border: 2px solid " + String(c.tierColor ?? "") + "; cursor: pointer; opacity: " + String(c.opacity ?? ""))}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={c.fxR} tier={c.fxTier} owned={c.fxOwned} /><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span>{c.bad ? (<><span aria-hidden="true" style={S("position: absolute; z-index: 5; left: 0; right: 0; top: 112px; display: flex; justify-content: center; pointer-events: none")}><span style={S("display: inline-block; padding: 4px 8px; border-radius: 6px; background: #DC2626; color: #F2F3F5; font-family: 'Space Grotesk', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.5px; white-space: nowrap; box-shadow: 0 2px 6px rgba(0,0,0,.5); transform: rotate(-8deg)")}>{"DESVANTAGEM"}</span></span></>) : null}<span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 2px; right: 4px; font-family: 'Space Grotesk', sans-serif; font-size: 9px; line-height: 1; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className={"spr" + (c.sprCls || "")} aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span></button></React.Fragment>))}</div></div></section></div></>) : null}{v.sheetOpen ? (<><div className="sheet-bg" style={S("position: absolute; z-index: 20; inset: 0; background: rgba(5, 6, 9, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><button type="button" onClick={v.closeSheet} aria-label="Fechar" style={S("flex: 1; min-height: 60px; border: 0; background: transparent; cursor: pointer")}></button><section aria-label={String(v.sheet.name ?? "")} style={S("max-height: 720px; background: #1C1F27; border-radius: 20px 20px 0 0; padding: 18px 16px 16px; display: flex; flex-direction: column; gap: 14px; border-top: 3px solid " + (v.sheet.color || "#FFD45C"))}><div style={S("display: flex; align-items: center; gap: 10px")}><span aria-hidden="true" style={S("width: 26px; height: 26px; flex-shrink: 0; background: " + String(v.sheet.color ?? "") + "; clip-path: " + String(v.sheet.clip ?? ""))}></span><h2 style={S("flex: 1; margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{v.sheet.name}</h2><button type="button" onClick={v.closeSheet} aria-label="Fechar" style={S("width: 36px; height: 36px; border-radius: 18px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; cursor: pointer; font-size: 18px")}>{"×"}</button></div><div style={S("display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px")}><span style={S("border-radius: 10px; background: #262A35; padding: 8px; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"Inscrição"}</span><span style={S("display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 600")}><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{v.sheet.entry}</span></span><span style={S("border-radius: 10px; background: #262A35; padding: 8px; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"OVR do time"}</span><span style={S("display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; min-width: 0")}><span aria-hidden="true" style={S("width: 10px; height: 10px; flex-shrink: 0; background: " + String(v.sheet.capColor ?? "") + "; clip-path: " + String(v.sheet.capClip ?? ""))}></span>{v.sheet.capName}</span></span><span style={S("border-radius: 10px; background: #262A35; padding: 8px; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"Por vitória"}</span><span style={S("display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 600")}><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{v.sheet.winPrize}</span></span><span style={S("border-radius: 10px; background: #262A35; padding: 8px; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{v.sheet.titleLabel}</span><span style={S("display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 600")}><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{v.sheet.titlePrize}</span></span></div><span style={S("font-size: 13px; font-weight: 600")}>{"Adversários · "}{v.sheet.foeCount}{" batalhas"}</span><div className="scroll" style={S("flex: 1; min-height: 0; max-height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px")}>{(v.sheet.foes || []).map((f, __i5) => (<React.Fragment key={__i5}><div style={S("display: flex; align-items: center; gap: 10px; border-radius: 10px; background: #262A35; padding: 6px 10px")}><span style={S("width: 32px; height: 32px; flex-shrink: 0; border-radius: 16px; background: #12141A; display: flex; align-items: center; justify-content: center")}>{f.mug ? <img src={f.mug} width="32" height="32" alt="" style={S("display: block; border-radius: 50%")} /> : <img src={String(f.icon ?? "")} width="22" height="22" alt="" />}</span><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column")}><span style={S("font-size: 11px; color: #A4A9B6")}>{f.phase}</span><span style={S("font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{f.name}</span></span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700")}>{f.ovr}</span></div></React.Fragment>))}</div>{v.sheet.hasProblems ? (<><div style={S("border-radius: 10px; border: 1px solid #5A2A33; padding: 10px 12px; display: flex; flex-direction: column; gap: 4px")}><span style={S("font-size: 13px; font-weight: 600; color: #FF8A9A")}>{"Seu time passa do limite"}</span><span style={S("font-size: 12px; line-height: 17px; color: #C3C8D4")}>{v.sheet.problems}</span></div></>) : null}<button type="button" onClick={v.sheet.start} style={S("height: 52px; border-radius: 14px; border: 0; background: " + String(v.sheet.ctaBg ?? "") + "; color: " + String(v.sheet.ctaFg ?? "") + "; font-size: 16px; font-weight: 700; cursor: pointer")}>{v.sheet.cta}</button></section></div></>) : null}{v.battleOpen ? (<><section aria-label="Batalha" className={String(v.battle.fastCls ?? "")} style={S("--bs: " + String(v.battle.bs ?? "") + "; position: absolute; z-index: 30; inset: 0; background: #12141A; display: flex; flex-direction: column; padding: 16px 12px 14px; gap: 10px")}><div style={S("display: flex; align-items: center; gap: 6px")}><span aria-hidden="true" style={S("width: 88px; height: 80px; flex-shrink: 0; display: flex; align-items: flex-end; justify-content: center; overflow: hidden")}><img src={v.battle.mySprite} width="88" height="88" alt="" draggable="false" style={S("display: block; flex-shrink: 0; image-rendering: pixelated; transform: scaleX(-1)")} /></span><div style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; text-align: center")}><span style={S("font-size: 12px; line-height: 16px; color: #A4A9B6; text-wrap: balance")}>{v.battle.title}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 700")}>{v.battle.turn}</span></div><span aria-hidden="true" style={S("width: 88px; height: 80px; flex-shrink: 0; display: flex; align-items: flex-end; justify-content: center; overflow: hidden")}>{v.battle.foeSprite ? <img src={v.battle.foeSprite} width="88" height="88" alt="" draggable="false" style={S("display: block; flex-shrink: 0; image-rendering: pixelated")} /> : null}</span></div><div style={S("display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px")}><span style={S("display: flex; flex-direction: column; gap: 5px; min-width: 0")}><span style={S("font-size: 13px; font-weight: 700")}>{"Você"}</span><span role="img" aria-label={String(v.battle.mineBalls.aria ?? "")} style={S("display: flex; gap: 4px; justify-content: flex-start")}>{(v.battle.mineBalls.list || []).map((pb, __i6) => (<React.Fragment key={__i6}><img src={String(pb.src ?? "")} width="18" height="18" alt="" style={S("display: block; filter: " + String(pb.filter ?? "") + "; opacity: " + String(pb.opacity ?? "") + "; transition: opacity .3s, filter .3s")} /></React.Fragment>))}</span></span><span style={S("display: flex; flex-direction: column; align-items: flex-end; gap: 5px; min-width: 0")}><span style={S("max-width: 100%; font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.battle.foe}</span><span role="img" aria-label={String(v.battle.theirsBalls.aria ?? "")} style={S("display: flex; gap: 4px; justify-content: flex-end")}>{(v.battle.theirsBalls.list || []).map((pb, __i6) => (<React.Fragment key={__i6}><img src={String(pb.src ?? "")} width="18" height="18" alt="" style={S("display: block; filter: " + String(pb.filter ?? "") + "; opacity: " + String(pb.opacity ?? "") + "; transition: opacity .3s, filter .3s")} /></React.Fragment>))}</span></span></div><div style={S("flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px")}><div className="deck" aria-label="Seu time" style={S("position: relative; min-height: 0; overflow: hidden")}><div className="deck-track" style={S("position: absolute; left: 2px; right: 2px; top: 26%; display: flex; flex-direction: column; gap: 14px; transform: translateY(-" + String(v.battle.mineOffset ?? "") + "px)")}>{(v.battle.mine || []).map((f, __i6) => (<React.Fragment key={__i6}><div style={S("position: relative; flex-shrink: 0")}><div className={String(f.anim ?? "")} role="img" aria-label={String(f.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; height: 226px; border: 2px solid " + String(f.border ?? "") + "; box-shadow: " + String(f.glow ?? "") + "; opacity: " + String(f.opacity ?? "") + "; filter: " + String(f.dim ?? "") + "; transition: opacity .6s, box-shadow .6s, filter .6s")}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(f.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(f.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={f.fxR} tier={f.fxTier} owned={f.fxOwned} /><span className={String(f.shineCls ?? "")} aria-hidden="true"></span><span className={String(f.glowCls ?? "")} aria-hidden="true"></span><span className={String(f.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(f.tierColor ?? "") + "; clip-path: " + String(f.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(f.padB ?? "") + "px; color: " + String(f.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{f.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{f.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className={"spr" + (f.sprCls || "")} aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(f.bx ?? "") + "px " + String(f.by ?? "") + "px; filter: " + String(f.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{f.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(f.type1Icon ?? "")} width="14" height="14" alt={String(f.type1Name ?? "")} title={String(f.type1Name ?? "")} style={S("display: block; filter: " + String(f.iconFilter ?? ""))} />{f.hasType2 ? (<><img src={String(f.type2Icon ?? "")} width="14" height="14" alt={String(f.type2Name ?? "")} title={String(f.type2Name ?? "")} style={S("display: block; filter: " + String(f.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(f.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{f.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(f.tierColor ?? "") + "; clip-path: " + String(f.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{f.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.spe}</span></span></span></span><span style={S("position: absolute; z-index: 3; left: 8px; right: 8px; bottom: 7px; display: flex; flex-direction: column; gap: 3px")}><span style={S("height: 6px; border-radius: 3px; background: #2E3340; overflow: hidden; position: relative; display: block")}><span className={String(f.trail ?? "")} style={S("position: absolute; left: 0; top: 0; bottom: 0; width: " + String(f.hpFrom ?? "") + "%; background: #F2F3F5; opacity: 0.55; border-radius: 3px")}></span><span className={String(f.hpAnim ?? "")} style={S("position: absolute; left: 0; top: 0; bottom: 0; width: " + String(f.hpPct ?? "") + "%; background: " + String(f.hpColor ?? "") + "; border-radius: 3px")}></span></span><span style={S("display: flex; justify-content: space-between; font-size: 10px; color: #A4A9B6; font-variant-numeric: tabular-nums")}><span>{"HP"}</span><span>{f.hpLabel}</span></span></span>{f.showPop ? (<><span className={String(f.popAnim ?? "")} aria-hidden="true" style={S("position: absolute; z-index: 5; top: 44px; right: 8px; font-family: 'Space Grotesk', sans-serif; font-size: " + String(f.popSize ?? "") + "px; font-weight: 700; color: " + String(f.popColor ?? "") + "; text-shadow: 0 2px 4px #000")}>{f.pop}</span></>) : null}{f.hasStamps ? (<><span aria-live="polite" style={S("position: absolute; z-index: 5; left: 0; right: 0; top: 140px; display: flex; flex-direction: column; align-items: center; gap: 5px; pointer-events: none")}>{(f.stamps || []).map((sp, __i8) => (<React.Fragment key={__i8}><span className={String(f.stampAnim ?? "")} style={S("display: block")}><span style={S("display: inline-block; padding: 4px 10px; border-radius: 6px; background: " + String(sp.bg ?? "") + "; color: " + String(sp.fg ?? "") + "; font-family: 'Space Grotesk', sans-serif; font-size: " + String(sp.size ?? "") + "px; font-weight: 700; letter-spacing: 1px; white-space: nowrap; box-shadow: 0 2px 6px rgba(0,0,0,.5); transform: " + String(sp.rot ?? ""))}>{sp.text}</span></span></React.Fragment>))}</span></>) : null}</div></div></React.Fragment>))}</div></div><div className="deck" aria-label="Time do oponente" style={S("position: relative; min-height: 0; overflow: hidden")}><div className="deck-track" style={S("position: absolute; left: 2px; right: 2px; top: 26%; display: flex; flex-direction: column; gap: 14px; transform: translateY(-" + String(v.battle.theirsOffset ?? "") + "px)")}>{(v.battle.theirs || []).map((f, __i6) => (<React.Fragment key={__i6}><div style={S("position: relative; flex-shrink: 0")}><div className={String(f.anim ?? "")} role="img" aria-label={String(f.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; height: 226px; border: 2px solid " + String(f.border ?? "") + "; box-shadow: " + String(f.glow ?? "") + "; opacity: " + String(f.opacity ?? "") + "; filter: " + String(f.dim ?? "") + "; transition: opacity .6s, box-shadow .6s, filter .6s")}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(f.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(f.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={f.fxR} tier={f.fxTier} owned={f.fxOwned} /><span className={String(f.shineCls ?? "")} aria-hidden="true"></span><span className={String(f.glowCls ?? "")} aria-hidden="true"></span><span className={String(f.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(f.tierColor ?? "") + "; clip-path: " + String(f.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(f.padB ?? "") + "px; color: " + String(f.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{f.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{f.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className={"spr" + (f.sprCls || "")} aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(f.bx ?? "") + "px " + String(f.by ?? "") + "px; filter: " + String(f.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{f.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(f.type1Icon ?? "")} width="14" height="14" alt={String(f.type1Name ?? "")} title={String(f.type1Name ?? "")} style={S("display: block; filter: " + String(f.iconFilter ?? ""))} />{f.hasType2 ? (<><img src={String(f.type2Icon ?? "")} width="14" height="14" alt={String(f.type2Name ?? "")} title={String(f.type2Name ?? "")} style={S("display: block; filter: " + String(f.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(f.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{f.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(f.tierColor ?? "") + "; clip-path: " + String(f.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{f.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.spe}</span></span></span></span><span style={S("position: absolute; z-index: 3; left: 8px; right: 8px; bottom: 7px; display: flex; flex-direction: column; gap: 3px")}><span style={S("height: 6px; border-radius: 3px; background: #2E3340; overflow: hidden; position: relative; display: block")}><span className={String(f.trail ?? "")} style={S("position: absolute; left: 0; top: 0; bottom: 0; width: " + String(f.hpFrom ?? "") + "%; background: #F2F3F5; opacity: 0.55; border-radius: 3px")}></span><span className={String(f.hpAnim ?? "")} style={S("position: absolute; left: 0; top: 0; bottom: 0; width: " + String(f.hpPct ?? "") + "%; background: " + String(f.hpColor ?? "") + "; border-radius: 3px")}></span></span><span style={S("display: flex; justify-content: space-between; font-size: 10px; color: #A4A9B6; font-variant-numeric: tabular-nums")}><span>{"HP"}</span><span>{f.hpLabel}</span></span></span>{f.showPop ? (<><span className={String(f.popAnim ?? "")} aria-hidden="true" style={S("position: absolute; z-index: 5; top: 44px; right: 8px; font-family: 'Space Grotesk', sans-serif; font-size: " + String(f.popSize ?? "") + "px; font-weight: 700; color: " + String(f.popColor ?? "") + "; text-shadow: 0 2px 4px #000")}>{f.pop}</span></>) : null}{f.hasStamps ? (<><span aria-live="polite" style={S("position: absolute; z-index: 5; left: 0; right: 0; top: 140px; display: flex; flex-direction: column; align-items: center; gap: 5px; pointer-events: none")}>{(f.stamps || []).map((sp, __i8) => (<React.Fragment key={__i8}><span className={String(f.stampAnim ?? "")} style={S("display: block")}><span style={S("display: inline-block; padding: 4px 10px; border-radius: 6px; background: " + String(sp.bg ?? "") + "; color: " + String(sp.fg ?? "") + "; font-family: 'Space Grotesk', sans-serif; font-size: " + String(sp.size ?? "") + "px; font-weight: 700; letter-spacing: 1px; white-space: nowrap; box-shadow: 0 2px 6px rgba(0,0,0,.5); transform: " + String(sp.rot ?? ""))}>{sp.text}</span></span></React.Fragment>))}</span></>) : null}</div></div></React.Fragment>))}</div></div></div></section></>) : null}{v.shinyModal ? (<div className="sheet-bg" style={S("position: absolute; z-index: 40; inset: 0; background: rgba(5, 6, 9, 0.8); display: flex; flex-direction: column; justify-content: flex-end")}><button type="button" onClick={v.shinyModal.close} aria-label="Fechar" style={S("flex: 1; min-height: 60px; border: 0; background: transparent; cursor: pointer")}></button><section role="dialog" aria-label="Resgatar shiny" style={S("max-height: 660px; min-height: 0; background: #1C1F27; border-radius: 20px 20px 0 0; padding: 18px 16px 16px; display: flex; flex-direction: column; gap: 12px; border-top: 3px solid " + (v.shinyModal.color || "#FFD45C"))}><div style={S("display: flex; align-items: center; gap: 10px")}><img src={v.shinyModal.icon} width="28" height="28" alt="" /><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column")}><h2 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{"Resgatar shiny"}</h2><span style={S("font-size: 12px; color: #A4A9B6")}>{"Seus Pokémon do tipo " + v.shinyModal.type}</span></span><button type="button" onClick={v.shinyModal.close} aria-label="Fechar" style={S("width: 36px; height: 36px; flex-shrink: 0; border-radius: 18px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; cursor: pointer; font-size: 18px")}>{"×"}</button></div>{v.shinyModal.empty ? <span style={S("padding: 24px 0; text-align: center; font-size: 13px; color: #A4A9B6")}>{"Todos os seus Pokémon deste tipo já são shiny."}</span> : <div role="radiogroup" aria-label="Pokémon" className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{v.shinyModal.list.map((p) => (<button key={p.id} type="button" role="radio" aria-checked={p.on} onClick={p.pick} style={S("padding: 10px 4px; border-radius: 12px; border: 2px solid " + (p.on ? "#FFD45C" : "#2E3340") + "; background: #262A35; color: #F2F3F5; display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; cursor: pointer")}><span className="spr shiny" aria-hidden="true" style={S("width: 80px; height: 80px; border-radius: 6px; background-position: " + p.bx + "px " + p.by + "px")}></span>{p.name}</button>))}</div>}<span style={S("font-size: 12px; text-align: center; color: #A4A9B6")}>{v.shinyModal.note}</span><button type="button" onClick={v.shinyModal.confirm} disabled={!v.shinyModal.ready} style={S("height: 48px; flex-shrink: 0; border-radius: 12px; border: 0; background: " + (v.shinyModal.ready ? "#FFD45C" : "#262A35") + "; color: " + (v.shinyModal.ready ? "#12141A" : "#6B7180") + "; font-size: 15px; font-weight: 700; cursor: " + (v.shinyModal.ready ? "pointer" : "default"))}>{"Confirmar"}</button></section></div>) : null}{v.resultOpen ? (<><div className="sheet-bg" style={S("position: absolute; z-index: 20; inset: 0; background: rgba(5, 6, 9, 0.8); display: flex; flex-direction: column; justify-content: flex-end")}><section aria-label="Resultado da batalha" style={S("max-height: 760px; background: #1C1F27; border-radius: 20px 20px 0 0; padding: 20px 16px 16px; display: flex; flex-direction: column; gap: 14px; border-top: 3px solid " + (v.result.color || "#FFD45C"))}><div style={S("display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center")}><span style={S("font-size: 12px; color: #A4A9B6")}>{v.result.phase}{" · contra "}{v.result.foe}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 30px; font-weight: 700; color: " + String(v.result.color ?? ""))}>{v.result.title}</span><span style={S("font-size: 13px; color: #C3C8D4")}>{v.result.score}</span></div><div style={S("display: flex; justify-content: center; gap: 10px; flex-wrap: wrap")}><span style={S("height: 34px; padding: 0 14px 0 8px; border-radius: 17px; background: #262A35; display: flex; align-items: center; gap: 6px; font-family: 'Space Grotesk', sans-serif; font-size: 16px; font-weight: 700")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{"+"}{v.result.prize}</span>{v.result.hasBonus ? (<><span style={S("height: 34px; padding: 0 14px; border-radius: 17px; border: 1px solid #2E4A3A; color: #7EE2A8; display: flex; align-items: center; font-size: 13px; font-weight: 600")}>{v.result.bonusLabel}</span></>) : null}{v.result.essence ? (<><span aria-label={"Mais " + v.result.essence + " de essência"} style={S("height: 34px; padding: 0 14px; border-radius: 17px; background: #262A35; color: #B57EDC; display: flex; align-items: center; gap: 6px; font-family: 'Space Grotesk', sans-serif; font-size: 16px; font-weight: 700")}>{"+"}{v.result.essence}<span aria-hidden="true" style={S("width: 12px; height: 12px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span></>) : null}{v.result.worldLabel ? (<><span style={S("height: 34px; padding: 0 14px; border-radius: 17px; border: 1px solid " + v.result.worldColor + "; color: " + v.result.worldColor + "; display: flex; align-items: center; font-size: 13px; font-weight: 700")}>{v.result.worldLabel}</span></>) : null}{v.result.champion ? (<><span style={S("height: 34px; padding: 0 14px; border-radius: 17px; background: " + String(v.result.cupColor ?? "") + "; color: #12141A; display: flex; align-items: center; font-size: 13px; font-weight: 700")}>{v.result.championLabel}</span></>) : null}</div><div style={S("border-radius: 12px; background: #262A35; padding: 12px; display: flex; flex-direction: column; gap: 14px")}><div style={S("display: flex; flex-direction: column; gap: 6px")}><span style={S("display: flex; justify-content: space-between; font-size: 12px")}><span style={S("font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{"Você"}</span><span style={S("color: #A4A9B6; flex-shrink: 0")}>{v.result.mineLeft}</span></span><div style={S("display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px")}>{(v.result.mine || []).map((m, __i7) => (<React.Fragment key={__i7}><span role="img" aria-label={String(m.aria ?? "")} style={S("display: flex; flex-direction: column; align-items: center; gap: 4px")}><span style={S("position: relative; width: 48px; height: 48px; box-sizing: border-box; border-radius: 8px; border: 2px solid " + String(m.border ?? "") + "; overflow: hidden")}><span className={"spr-sm" + (m.sprCls || "")} aria-hidden="true" style={S("position: absolute; inset: 0; background-position: " + String(m.bx ?? "") + "px " + String(m.by ?? "") + "px; filter: " + String(m.filter ?? ""))}></span>{m.ko ? (<><span style={S("position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(18,20,26,0.45)")}><span style={S("padding: 1px 5px; border-radius: 4px; background: #F87171; color: #12141A; font-size: 10px; font-weight: 700; transform: rotate(-8deg)")}>{"KO"}</span></span></>) : null}</span><span style={S("width: 44px; height: 4px; border-radius: 2px; background: #2E3340; overflow: hidden")}><span style={S("display: block; height: 4px; width: " + String(m.pct ?? "") + "%; background: " + String(m.color ?? ""))}></span></span><span style={S("height: 16px; display: flex; align-items: center")}>{m.hasBadge ? (<><span title={String(m.badgeTip ?? "")} style={S("height: 16px; padding: 0 4px; border-radius: 8px; background: " + String(m.badgeBg ?? "") + "; color: " + String(m.badgeFg ?? "") + "; font-size: 8px; font-weight: 800; letter-spacing: 0; line-height: 16px; white-space: nowrap")}>{m.badge}</span></>) : null}</span></span></React.Fragment>))}</div></div><div style={S("display: flex; flex-direction: column; gap: 6px")}><span style={S("display: flex; justify-content: space-between; font-size: 12px")}><span style={S("font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.result.foe}</span><span style={S("color: #A4A9B6; flex-shrink: 0")}>{v.result.theirsLeft}</span></span><div style={S("display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px")}>{(v.result.theirs || []).map((m, __i7) => (<React.Fragment key={__i7}><span role="img" aria-label={String(m.aria ?? "")} style={S("display: flex; flex-direction: column; align-items: center; gap: 4px")}><span style={S("position: relative; width: 48px; height: 48px; box-sizing: border-box; border-radius: 8px; border: 2px solid " + String(m.border ?? "") + "; overflow: hidden")}><span className={"spr-sm" + (m.sprCls || "")} aria-hidden="true" style={S("position: absolute; inset: 0; background-position: " + String(m.bx ?? "") + "px " + String(m.by ?? "") + "px; filter: " + String(m.filter ?? ""))}></span>{m.ko ? (<><span style={S("position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(18,20,26,0.45)")}><span style={S("padding: 1px 5px; border-radius: 4px; background: #F87171; color: #12141A; font-size: 10px; font-weight: 700; transform: rotate(-8deg)")}>{"KO"}</span></span></>) : null}</span><span style={S("width: 44px; height: 4px; border-radius: 2px; background: #2E3340; overflow: hidden")}><span style={S("display: block; height: 4px; width: " + String(m.pct ?? "") + "%; background: " + String(m.color ?? ""))}></span></span></span></React.Fragment>))}</div></div></div><button type="button" onClick={v.closeResult} style={S("height: 52px; border-radius: 14px; border: 0; background: #F2F3F5; color: #12141A; font-size: 16px; font-weight: 700; cursor: pointer")}>{"Continuar"}</button></section></div></>) : null}{v.consolationOpen ? (<><div className="sheet-bg" style={S("position: absolute; z-index: 30; inset: 0; background: rgba(5, 6, 9, 0.8); display: flex; flex-direction: column; justify-content: flex-end")}><section role="dialog" aria-modal="true" aria-label="Energia esgotada" style={S("background: #1C1F27; border-radius: 20px 20px 0 0; padding: 20px 16px 16px; display: flex; flex-direction: column; gap: 14px; border-top: 3px solid " + "#4ADE80")}><div style={S("display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center")}><span aria-hidden="true" style={S("width: 52px; height: 52px; border-radius: 26px; background: rgba(74, 222, 128, 0.12); display: flex; align-items: center; justify-content: center")}><svg width="28" height="28" viewBox="0 0 24 24"><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="none" stroke="#4ADE80" strokeWidth="1.6" strokeLinejoin="round"></path></svg></span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700")}>{"Sua energia acabou"}</span><span style={S("font-size: 13px; line-height: 19px; color: #C3C8D4; max-width: 300px")}>{"Infelizmente sua energia chegou a zero. Mas tem um prêmio de consolação para você:"}</span></div><div style={S("display: flex; justify-content: center; gap: 10px; flex-wrap: wrap")}><span aria-label={"Gold: " + String(v.consolation.gold ?? "")} style={S("height: 40px; padding: 0 16px 0 10px; border-radius: 20px; background: #262A35; display: flex; align-items: center; gap: 8px; font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 700")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{"+"}{v.consolation.gold}</span><span aria-label={"Essência: " + String(v.consolation.essence ?? "")} style={S("height: 40px; padding: 0 16px 0 10px; border-radius: 20px; background: #262A35; display: flex; align-items: center; gap: 8px; font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 700")}><span aria-hidden="true" style={S("width: 14px; height: 14px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span>{"+"}{v.consolation.essence}</span></div><span style={S("margin-top: -6px; font-size: 12px; color: #A4A9B6; text-align: center")}>{"O gold "}{v.consolation.packNote}{" · 1 vez por dia"}</span><div style={S("display: flex; flex-direction: column; gap: 8px")}><div style={S("display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 12px; background: #262A35")}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round"></path></svg><span style={S("flex: 1; font-size: 13px; color: #C3C8D4")}>{"+1 de energia em"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums")}>{v.consolation.nextLabel}</span></div><div style={S("display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 12px; background: #262A35")}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round"></path></svg><span style={S("flex: 1; font-size: 13px; color: #C3C8D4")}>{"Energia cheia (120) em"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums")}>{v.consolation.fullLabel}</span></div></div><button type="button" onClick={v.closeConsolation} style={S("height: 52px; border-radius: 14px; border: 0; background: #F2F3F5; color: #12141A; font-size: 16px; font-weight: 700; cursor: pointer")}>{"Pegar prêmio"}</button></section></div></>) : null}</div></>);
};

export default Component;
