// Gerado a partir de Pacote.dc.html (protótipo). Lógica original preservada.
/* eslint-disable */
import React from 'react';
import { DCLogic, S } from '../dc.js';
import { DATA } from '../species-data.js';
import { PACKS as PACK_LIST, swipeReveals } from '../packs.js';
import { markPacks, bestOption, preselect, gotCards } from '../opening.js';
import { CUPS } from '../league.js';
import { luckLabel, luckyOdds, tierGlow, tierGrad, TIER_TEXT_CSS, trainerLevel } from '../luck.js';
import { CardFx } from '../cardfx.jsx';
import { fmtGold, TIERS, RARITIES, cardVals, SHAPES, BALLS } from '../cards.js';
import { rarityOf, loadSave, savedGold, onSaveChange, writeSave, bumpStats, essenceFor, addCards, savedEssence } from '../save.js';
import { achDefs, installAchToasts } from '../ach-toast.js';
import { pointsOf } from '../achievements.js';
import { AchToast } from '../AchToast.jsx';
import { swipeTabs } from '../swipe-tabs.js';

const CSS = "\n.card-shine{position:absolute;inset:0;border-radius:4px;pointer-events:none;z-index:5;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 47%,rgba(255,229,138,.25) 52%,transparent 64%);background-size:250% 100%;background-repeat:no-repeat;mix-blend-mode:screen;animation:card-shine 2.8s ease-in-out infinite}@keyframes card-shine{from{background-position:130% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion: reduce){.card-shine{animation:none;background-position:50% 0;opacity:.5}}\nbody{margin:0;background:#0B0D12}\na{color:#A4A9B6}a:hover{color:#F2F3F5}\nbutton{font-family:inherit}\n.spr{background-image:url(assets/sprites.png?v=254);background-size:1040px 8000px;background-repeat:no-repeat;image-rendering:pixelated}\n.glow{animation:glow 1.2s ease-in-out infinite alternate}\n@keyframes glow{from{filter:brightness(1)}to{filter:brightness(1.35)}}\n/* abrir: o pacote treme, a tira de cima rasga, o pacote estoura num clarão */\n.pack-open{animation:shake .7s ease-in-out,burst .4s ease-in .8s forwards}\n@keyframes shake{0%,100%{transform:none}15%{transform:rotate(-4deg)}30%{transform:rotate(4deg)}45%{transform:rotate(-3deg) scale(1.02)}60%{transform:rotate(3deg) scale(1.04)}80%{transform:rotate(-1deg) scale(1.06)}}\n@keyframes burst{to{transform:scale(1.3);opacity:0;filter:brightness(2.2)}}\n.tear{animation:tear .45s ease-in .55s forwards}\n@keyframes tear{to{transform:translate(80px,-110px) rotate(30deg);opacity:0}}\n/* cartas: distribuídas uma a uma, viram ao revelar */\n.deal{animation:deal .5s cubic-bezier(.2,.8,.3,1.15) both}\n@keyframes deal{from{transform:translateY(-140px) scale(.55) rotate(-10deg);opacity:0}}\n/* virada 3D: verso e frente numa mesma peça que gira 180° */\n.flipper{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.3,.7,.3,1.2)}\n.face{position:absolute;inset:0;box-sizing:border-box;border-radius:6px;backface-visibility:hidden;-webkit-backface-visibility:hidden}\n.rare-hit{animation:rarehit .9s ease-out .4s}\n@keyframes rarehit{0%{box-shadow:0 0 0 0 rgba(130,190,255,.95)}100%{box-shadow:0 0 0 16px rgba(130,190,255,0)}}\n/* lendária: a carta salta, brilha em dourado e fica com o halo */\n.walkout{animation:walkout 1.5s ease-out .45s}\n@keyframes walkout{0%{transform:scale(1);box-shadow:0 0 0 0 rgba(255,212,92,1)}15%{transform:scale(1.14)}35%{box-shadow:0 0 70px 24px rgba(255,212,92,.85)}60%{transform:scale(1.02)}100%{transform:none;box-shadow:0 0 24px rgba(255,212,92,.6)}}\n.tease{animation:tease .9s ease-in-out infinite alternate}\n@keyframes tease{from{box-shadow:0 0 6px rgba(255,212,92,.25)}to{box-shadow:0 0 22px rgba(255,212,92,.85)}}\n.shine{animation:shine 1.1s ease-in-out .55s both}\n@keyframes shine{from{transform:translateX(-130%)}to{transform:translateX(130%)}}\n.pop-in{animation:popin .4s ease-out both}\n@keyframes popin{from{transform:scale(.7);opacity:0}}\n.shiny-new{font-size:12px;font-weight:800;letter-spacing:.3px;background:linear-gradient(100deg,#7EE2A8 0%,#7EE2A8 35%,#FFFFFF 50%,#FFE58A 55%,#7EE2A8 70%,#7EE2A8 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shiny-new 1.8s linear infinite;filter:drop-shadow(0 0 4px rgba(126,226,168,.55))}\n@keyframes shiny-new{from{background-position:120% 0}to{background-position:-130% 0}}\n.frame-rare,.frame-leg{position:absolute;box-sizing:border-box;border-radius:7px;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.frame-rare::before,.frame-leg::before{content:'';position:absolute;left:50%;top:50%;width:440px;height:440px;margin:-220px 0 0 -220px;animation:frame-spin linear infinite}\n/* rara: contorno prateado com dois feixes brancos largos dando a volta */\n.frame-rare{inset:-3px;padding:4px}\n.frame-rare::before{background:conic-gradient(#8C96AA 0deg,#8C96AA 95deg,#fff 150deg,#DDE6FF 175deg,#8C96AA 215deg,#8C96AA 275deg,#fff 330deg,#DDE6FF 355deg,#8C96AA 360deg);animation-duration:1.4s}\n/* lendária: arco-íris dourado girando + glow pulsando por fora */\n.frame-leg{inset:-4px;padding:4px}\n.frame-leg::before{background:conic-gradient(#FFD45C,#FF8A3D,#FFF3B0,#B57EDC,#7EE2FF,#FFF3B0,#FFD45C);animation-duration:1.8s}\n.glow-leg{position:absolute;inset:-4px;border-radius:8px;pointer-events:none;animation:leg-glow 1.2s ease-in-out infinite alternate}\n@keyframes frame-spin{to{transform:rotate(360deg)}}\n@keyframes leg-glow{from{box-shadow:0 0 8px 2px rgba(255,212,92,.45)}to{box-shadow:0 0 26px 8px rgba(255,212,92,.9)}}\n.ach-toast{animation:ach-in .55s cubic-bezier(.2,1.35,.4,1) both}@keyframes ach-in{from{transform:translateY(-140%) scale(.92);opacity:0}to{transform:none;opacity:1}}.ach-toast>svg{animation:ach-cup .6s .3s cubic-bezier(.2,1.4,.4,1) both}@keyframes ach-cup{0%{transform:scale(0) rotate(-35deg)}70%{transform:scale(1.25) rotate(10deg)}100%{transform:none}}.ach-toast.ach-out{animation:ach-out .35s ease-in both}@keyframes ach-out{from{transform:none;opacity:1}to{transform:translateY(-140%) scale(.95);opacity:0}}@media (prefers-reduced-motion: reduce){.ach-toast,.ach-toast>svg,.ach-toast.ach-out{animation:none}}\n";
// Pacotes (src/packs.js) com a cor da copa de cada um
const PACKS = PACK_LIST.map((p) => Object.assign({ priceLabel: fmtGold(p.price), color: TIERS[p.cup].color }, p));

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
const speciesOf = (c) => DATA.find((d) => d[0] === c.id);
const essOf = (c) => essenceFor(speciesOf(c), c.rarity);
const marked = (packs) => markPacks(packs, (id) => rarityOf(DATA.find((d) => d[0] === id)));
// nível de treinador atual: define a sorte nos pacotes
function currentTrainerLevel() {
  const list = achDefs();
  return trainerLevel(pointsOf(list.filter((a) => a[2] >= a[3]).map((a) => a[4])));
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
    this.state = { pack: Math.max(0, PACKS.findIndex((p) => p.id === prefs.pack)), rarOpen: !!prefs.rarOpen, stage: 'closed', packs: [], double: !!prefs.double, gold: savedGold() };
    this.timers = [];
    this.tabsRef = (el) => { this.tabs = el; };
    this.mainRef = (el) => { this.main = el; };
    this.packRef = (el) => { this.packEl = el; };
    // deslizar troca de pacote, só com ele fechado (na abertura, deslizar revela as cartas: swipeHandlers)
    this.packSwipe = swipeTabs({ count: PACKS.length, index: () => this.state.pack, go: (i, done) => this.goPack(i, done), el: () => this.packEl, enabled: () => this.state.stage === 'closed' });
    // roda do mouse também anda na fila de pacotes
    this.tabsWheel = (e) => { if (!e.deltaX) e.currentTarget.scrollLeft += e.deltaY; };
  }

  goPack(i, done) {
    if (this.state.stage !== 'closed') return;
    this.setState({ pack: i }, done);
    saveLojaPrefs({ pack: PACKS[i].id });
    this.centerTab(i, true);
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
    this.stopSync = onSaveChange(() => { this.setState({ gold: savedGold() }); this.syncOpening(); });
    this.openGift();
  }

  componentWillUnmount() { this.clearTimers(); if (this.stopSync) this.stopSync(); }

  clearTimers() { this.timers.forEach(clearTimeout); this.timers = []; }

  later(ms, fn) { this.timers.push(setTimeout(fn, ms)); }

  // animações sempre ligadas, mesmo com "reduzir movimento" no sistema (pedido do projeto)
  reducedMotion() { return false; }

  // Abertura guardada no save: retoma a que ficou no meio, ou fecha a que outra aba já terminou.
  syncOpening() {
    const o = loadSave().opening, going = ['opening', 'reveal', 'choice'].includes(this.state.stage);
    if (going && o && o.at === this.at) return;
    if (!o) { if (going) this.reset(); return; }
    const pack = PACKS.findIndex((p) => p.id === o.pack);
    if (pack < 0 || !Array.isArray(o.packs) || !o.packs.length) return;
    this.clearTimers();
    this.at = o.at;
    const packs = marked(o.packs);
    this.setState({ pack, packs, gift: !!o.gift, stage: o.stage === 'choice' ? 'choice' : 'reveal' }, () => this.centerTab(pack, false));
  }

  // grava onde a abertura está (só o que foi sorteado e feito; as repetidas são recalculadas ao voltar)
  saveOpening(packs, stage) {
    const o = loadSave().opening;
    if (!o || o.at !== this.at) return;
    const bare = (c) => ({ id: c.id, cls: c.cls, rarity: c.rarity });
    writeSave({ opening: Object.assign({}, o, { stage, packs: packs.map((p) => Object.assign({}, p, { drawn: p.drawn.map(bare), options: p.options.map(bare) })) }) });
  }

  reset() { this.clearTimers(); this.at = null; this.setState({ stage: 'closed', packs: [], gift: false, gold: savedGold() }, () => this.openGift()); }

  // prêmio de torneio: o pacote grátis da copa abre sozinho ao entrar na Loja (depois do que estiver no meio)
  openGift() {
    const s = loadSave(), gifts = Array.isArray(s.gifts) ? s.gifts : [];
    if (s.opening || !gifts.length) return;
    const pack = PACKS.findIndex((p) => p.id === gifts[0]);
    if (pack < 0) { writeSave({ gifts: gifts.slice(1) }); return; }
    this.setState({ pack }, () => this.centerTab(pack, false));
    this.start(PACKS[pack], 1, 0, { gifts: gifts.slice(1) });
  }

  scrollStart() { if (this.main) this.main.scrollTop = 0; }

  reveal(r, k) {
    const { packs, stage } = this.state;
    if (stage !== 'reveal' || !packs[r] || packs[r].revealed[k]) return;
    const next = packs.map((p, i) => (i === r ? Object.assign({}, p, { revealed: p.revealed.map((x, j) => x || j === k) }) : p));
    this.saveOpening(next, 'reveal');
    // no pacote duplo, numa tela baixa, o botão das escolhas aparece abaixo das cartas: desce até ele
    this.setState({ packs: next }, () => {
      const m = this.main;
      if (m && next.every((p) => p.revealed.every(Boolean))) m.scrollTo({ top: m.scrollHeight, behavior: 'smooth' });
    });
  }

  tiersOf(p) { return p.drawn.map((c) => speciesOf(c)[4][c.rarity][5]); }

  // deslizar para o lado revela as cartas da fileira uma atrás da outra, no sentido do gesto; a melhor classe do pacote espera o toque
  swipeReveal(dir, r) {
    const p = this.state.packs[r];
    if (!p) return;
    const ks = swipeReveals(PACKS[this.state.pack], this.tiersOf(p), p.revealed);
    (dir < 0 ? ks.reverse() : ks).forEach((k, i) => this.later(i * 130, () => this.reveal(r, k)));
  }

  swipeHandlers(r) {
    return {
      onPointerDown: (e) => { this.swipe = e.isPrimary ? { x: e.clientX, y: e.clientY, done: false } : null; },
      onPointerMove: (e) => {
        const s = this.swipe;
        if (!s || s.done || !e.isPrimary || (e.pointerType === 'mouse' && !e.buttons)) return;
        const dx = e.clientX - s.x, dy = e.clientY - s.y;
        if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        s.done = true;
        this.swipeReveal(dx, r);
      },
      // o clique que o navegador solta no fim do gesto não vira a carta onde ele terminou
      onClickCapture: (e) => { if (e.detail && this.swipe && this.swipe.done) { e.stopPropagation(); e.preventDefault(); this.swipe = null; } }
    };
  }

  open() {
    const pack = PACKS[this.state.pack], count = this.state.double ? 2 : 1, price = pack.price * count;
    if (this.state.stage !== 'closed') return;
    if (loadSave().opening) { this.syncOpening(); return; } // outra aba deixou uma abertura no meio
    if (savedGold() < price) return;
    this.start(pack, count, price, null);
  }

  // sorteia, grava e anima. gift = o que muda no save quando o pacote é um prêmio
  start(pack, count, price, gift) {
    const lucky = Object.assign({}, pack, { odds: luckyOdds(pack.odds, currentTrainerLevel()) }); // sorte do nível de treinador
    const ovr = (c) => speciesOf(c)[4][c.rarity][4];
    // sem garantia de classe mínima: cada carta segue só as chances de classe do pacote
    const packs = marked(Array.from({ length: count }, () => {
      const drawn = [0, 1, 2].map(() => draw(lucky, pack.rarity, [], 0)).sort((a, b) => ovr(a) - ovr(b)); // da pior para a melhor
      const options = [];
      for (let i = 0; i < 3; i++) options.push(draw(lucky, pack.choice, options.map((o) => o.id), 0));
      return { drawn, options, revealed: [false, false, false], picked: null };
    }));
    // Abertura animada: ~1,3 s de pacote tremendo e estourando, depois as cartas
    const gold = savedGold() - price;
    this.at = Date.now() + '-' + Math.random();
    this.setState({ stage: 'opening', packs, gold, gift: !!gift });
    writeSave(Object.assign({ gold, opening: { at: this.at, pack: pack.id, gift: !!gift, stage: 'reveal', packs: [] } }, gift));
    this.saveOpening(packs, 'reveal');
    bumpStats((s) => { for (let i = 0; i < PACKS.length; i++) s.packs[i] = s.packs[i] || 0; s.packs[pack.id] += count; s.goldSpent += price; });
    this.later(this.reducedMotion() ? 0 : 1250, () => this.setState({ stage: 'reveal' }));
  }

  toChoice() {
    const packs = preselect(this.state.packs, essOf);
    this.saveOpening(packs, 'choice');
    this.setState({ stage: 'choice', packs }, () => this.scrollStart());
  }

  // escolher num pacote pode tornar repetida a mesma carta nas opções do outro: marca de novo
  pick(i, k) {
    const packs = marked(this.state.packs.map((p, j) => (j === i ? Object.assign({}, p, { picked: k }) : p)));
    this.saveOpening(packs, 'choice');
    this.setState({ packs });
  }

  // todas as cartas entram na coleção salva (aparecem na Pokédex e em Meu Time) e as repetidas viram essência
  finish(packs) {
    const o = loadSave().opening;
    if (!o || o.at !== this.at) { this.reset(); return; } // já terminada em outra aba: não credita de novo
    const got = gotCards(packs);
    addCards(got);
    writeSave({ opening: null, essence: savedEssence() + got.filter((c) => c.dup).reduce((n, c) => n + essOf(c), 0) });
    bumpStats((s) => got.forEach((c) => { s.pulled[c.rarity]++; }));
    this.setState({ stage: 'summary', packs }, () => this.scrollStart());
  }

  view(c, extra) {
    const d = DATA.find((x) => x[0] === c.id);
    const card = d[4][c.rarity];
    const r = RARITIES[c.rarity];
    return Object.assign(cardVals(d, c.rarity, { plain: true }), {
      shadow: r.glow, dupOpacity: c.dup ? 0.5 : 1,
      aria: d[1] + ', ' + r.name + ', OVR ' + card[4] + ', ' + TIERS[card[5]].name
        + (c.dup ? ', já possui' : c.from !== null && c.from !== undefined ? ', sua carta sobe de ' + RARITIES[c.from].name.toLowerCase() + ' para ' + r.name.toLowerCase() : ', nova'),
      dupBadge: !!c.dup, newBadge: !c.dup,
      newText: c.from !== null && c.from !== undefined ? '✦ Aprimorada ✦' : '✦ Nova ✦',
      essGain: c.dup ? fmtGold(essenceFor(d, c.rarity)) : '' // repetida vira essência
    }, extra || {});
  }

  renderVals() {
    const { stage, packs } = this.state;
    const base = PACKS[this.state.pack], luck = currentTrainerLevel();
    const two = packs.length > 1, count = this.state.double ? 2 : 1, price = base.price * count;
    const pack = Object.assign({}, base, { odds: luckyOdds(base.odds, luck) }); // a tela mostra as chances já com a sorte
    const packTabs = PACKS.map((p, i) => ({
      name: p.name, price: p.priceLabel, color: p.color,
      active: i === this.state.pack ? 'true' : 'false',
      disabled: stage !== 'closed',
      opacity: stage !== 'closed' && i !== this.state.pack ? 0.4 : 1,
      bg: i === this.state.pack ? '#262A35' : '#1C1F27',
      border: i === this.state.pack ? p.color : '#2E3340',
      pick: () => this.goPack(i),
      ...(() => { const [o, t] = packTotal(p); return { owned: o + '/' + t, ownedAria: o + ' de ' + t + ' cartas obtidas', ownedColor: o >= t ? '#7EE2A8' : '#A4A9B6' }; })()
    }));
    const cardsOf = (p, r) => p.drawn.map((c, k) => {
      const shown = p.revealed[k];
      const v = this.view(c, {
        revealed: shown, hidden: !shown, delay: (k * 140) + 'ms',
        shiny: shown && c.rarity >= 1,
        flip: () => this.reveal(r, k)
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
    const rows = stage === 'reveal' ? packs.map(cardsOf) : [];
    const allRevealed = packs.length > 0 && packs.every((p) => p.revealed.every(Boolean));
    const choices = stage !== 'choice' ? [] : packs.map((p, i) => p.options.map((c, k) => this.view(c, {
      delay: (k * 140) + 'ms',
      selectedAttr: p.picked === k ? 'true' : 'false',
      lift: p.picked === k ? 'translateY(-8px)' : 'none',
      shadow: p.picked === k ? '0 0 0 3px ' + pack.color : RARITIES[c.rarity].glow,
      pick: () => this.pick(i, k)
    })));
    // 4ª carta: todas as opções já possui? (a de maior essência fica para o botão grande)
    const opts = stage === 'choice' ? packs[0].options : [];
    const allDup = !two && opts.length > 0 && opts.every((c) => c.dup);
    const ready = allDup || (stage === 'choice' && packs.every((p) => p.picked !== null));
    const got = stage === 'summary' ? gotCards(packs) : [], dups = got.filter((c) => c.dup);
    const final = got.map((c, k) => this.view(c, { delay: (k * 30) + 'ms' }));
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
      noCoins: stage === 'closed' && this.state.gold < price,
      isClosed: stage === 'closed' || stage === 'opening', opening: stage === 'opening',
      packAnim: stage === 'opening' ? 'pack-open' : 'glow',
      openOpacity: stage === 'opening' ? 0 : 1,
      summaryTitle: (() => {
        const n = got.filter((c) => !c.dup && c.from === null).length, up = got.filter((c) => !c.dup && c.from !== null).length;
        const parts = [];
        if (n) parts.push(n === 1 ? '1 carta nova' : n + ' cartas novas');
        if (up) parts.push(up === 1 ? '1 carta subiu' : up + ' cartas subiram');
        return parts.length ? parts.join(' · ') : 'Nenhuma carta nova';
      })(),
      summarySub: two && dups.length ? '+' + fmtGold(dups.reduce((n, c) => n + essOf(c), 0)) + ' de essência das repetidas' : '',
      isReveal: stage === 'reveal', isChoice: stage === 'choice', isSummary: stage === 'summary',
      open: () => this.open(),
      openLabel: count > 1 ? 'Abrir 2' : 'Abrir', openPrice: fmtGold(price), cardCount: (packs.length || count) * 4 + ' cartas',
      double: this.state.double,
      toggleDouble: () => { if (stage !== 'closed') return; const d = !this.state.double; this.setState({ double: d }); saveLojaPrefs({ double: d }); },
      giftLabel: this.state.gift ? 'Prêmio da ' + CUPS[base.cup - 1].name : '',
      againLabel: this.state.gift ? 'Voltar à Loja' : 'Abrir outro',
      two, hideTabs: two && (stage === 'reveal' || stage === 'choice'), // os dois pacotes empilhados precisam do espaço
      mainRef: this.mainRef, packRef: this.packRef, packSwipe: this.packSwipe,
      choiceTitle: two ? 'Escolha 1 de cada pacote' : 'Escolha 1 de 3',
      choiceSub: two ? 'As outras são descartadas' : 'As outras 2 são descartadas',
      rows, choices,
      revealHint: (() => {
        if (allRevealed) return two ? 'Agora as cartas de escolha' : 'Agora a carta de escolha';
        if (packs.some((p) => swipeReveals(base, this.tiersOf(p), p.revealed).length)) return 'Toque para virar ou deslize para revelar as 3';
        return packs.reduce((n, p) => n + p.revealed.filter((x) => !x).length, 0) > 1 ? 'As melhores do pacote! Toque para virar' : 'A melhor do pacote! Toque para virar';
      })(),
      swipe: (r) => this.swipeHandlers(r),
      allRevealed,
      toChoice: () => this.toChoice(),
      toChoiceLabel: two ? 'Escolher as 2 últimas cartas' : 'Escolher a 4ª carta',
      confirmLabel: allDup && packs[0].picked === null ? 'Pegar carta com maior essência'
        : ready ? 'Ficar com ' + packs.map((p) => speciesOf(p.options[p.picked])[1]).join(' e ')
          : two ? 'Escolha uma carta de cada pacote' : 'Toque numa carta para escolher',
      confirmBg: ready ? pack.color : '#262A35',
      confirmFg: ready ? '#12141A' : '#A4A9B6',
      // se as 3 opções já são suas, o botão pega a que rende mais essência
      confirm: () => {
        if (ready) this.finish(packs.map((p) => (p.picked === null ? Object.assign({}, p, { picked: bestOption(p.options, essOf) }) : p)));
      },
      final,
      canAgain: this.state.gift || this.state.gold >= base.price, // sem moedas para outro pacote igual: some o botão
      again: () => this.reset()
    };
  }
}
installAchToasts(Component);


Component.prototype.render = function () {
  const v = this.renderVals() || {};
  return (<><style>{CSS + TIER_TEXT_CSS}</style><div style={S("width: 390px; height: 844px; position: relative; overflow: hidden; background: #12141A; color: #F2F3F5; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column")}><AchToast v={v} /><nav aria-label="Tipo de pacote" ref={v.tabsRef} onWheel={v.tabsWheel} className="scroll" style={S("flex-shrink: 0; padding: 16px 16px 0; display: " + (v.hideTabs ? "none" : "flex") + "; gap: 8px; overflow-x: auto; overflow-y: hidden; scrollbar-width: none")}>{(v.packTabs || []).map((p, __i2) => (<React.Fragment key={__i2}><button type="button" onClick={p.pick} aria-pressed={String(p.active ?? "")} style={S("height: 60px; width: 98px; flex-shrink: 0; border-radius: 12px; border: 1px solid " + String(p.border ?? "") + "; background: " + String(p.bg ?? "") + "; color: #F2F3F5; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; cursor: pointer; padding: 0 4px; opacity: " + String(p.opacity ?? ""))}><span style={S("font-size: 12px; font-weight: 600; color: " + String(p.color ?? "") + "; white-space: nowrap; line-height: 1")}>{p.name}</span><span style={S("font-size: 11px; color: #C3C8D4; display: flex; align-items: center; gap: 3px; line-height: 1")}><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{p.price}</span><span aria-label={String(p.ownedAria ?? "")} style={S("font-size: 10px; color: " + String(p.ownedColor ?? "") + "; line-height: 1; font-variant-numeric: tabular-nums; white-space: nowrap")}>{p.owned}</span></button></React.Fragment>))}</nav><main className="scroll" ref={v.mainRef} {...v.packSwipe} style={S("touch-action: pan-y; flex: 1; min-height: 0; overflow-x: hidden; overflow-y: auto; padding: 16px 12px; display: flex; flex-direction: column; align-items: center; gap: 16px")}>{v.giftLabel && !v.isSummary ? <span style={S("flex-shrink: 0; height: 34px; padding: 0 14px; border-radius: 17px; background: " + v.packColor + "; color: #12141A; display: flex; align-items: center; font-size: 13px; font-weight: 700")}>{v.giftLabel}</span> : null}{v.isClosed ? (<><div style={S("flex: 1; display: flex; flex-direction: column; align-items: center; gap: 14px; width: 100%")}><div ref={v.packRef} aria-hidden="true" style={S("position: relative; width: 210px; height: 290px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; transform: scale(0.86); margin: -20px 0")}><div style={S("position: absolute; width: 176px; height: 268px; background: " + String(v.pack.color ?? "") + "; opacity: 0.22; clip-path: polygon(0.00% 0.00%, 3.12% 2.24%, 6.25% 0.00%, 9.38% 2.24%, 12.50% 0.00%, 15.62% 2.24%, 18.75% 0.00%, 21.88% 2.24%, 25.00% 0.00%, 28.12% 2.24%, 31.25% 0.00%, 34.38% 2.24%, 37.50% 0.00%, 40.62% 2.24%, 43.75% 0.00%, 46.88% 2.24%, 50.00% 0.00%, 53.12% 2.24%, 56.25% 0.00%, 59.38% 2.24%, 62.50% 0.00%, 65.62% 2.24%, 68.75% 0.00%, 71.88% 2.24%, 75.00% 0.00%, 78.12% 2.24%, 81.25% 0.00%, 84.38% 2.24%, 87.50% 0.00%, 90.62% 2.24%, 93.75% 0.00%, 96.88% 2.24%, 100.00% 0.00%, 100.00% 100.00%, 96.88% 97.76%, 93.75% 100.00%, 90.62% 97.76%, 87.50% 100.00%, 84.38% 97.76%, 81.25% 100.00%, 78.12% 97.76%, 75.00% 100.00%, 71.88% 97.76%, 68.75% 100.00%, 65.62% 97.76%, 62.50% 100.00%, 59.38% 97.76%, 56.25% 100.00%, 53.12% 97.76%, 50.00% 100.00%, 46.88% 97.76%, 43.75% 100.00%, 40.62% 97.76%, 37.50% 100.00%, 34.38% 97.76%, 31.25% 100.00%, 28.12% 97.76%, 25.00% 100.00%, 21.88% 97.76%, 18.75% 100.00%, 15.62% 97.76%, 12.50% 100.00%, 9.38% 97.76%, 6.25% 100.00%, 3.12% 97.76%, 0.00% 100.00%); transform: translate(-22px, 8px) rotate(-9deg)")}></div><div style={S("position: absolute; width: 176px; height: 268px; background: " + String(v.pack.color ?? "") + "; opacity: 0.4; clip-path: polygon(0.00% 0.00%, 3.12% 2.24%, 6.25% 0.00%, 9.38% 2.24%, 12.50% 0.00%, 15.62% 2.24%, 18.75% 0.00%, 21.88% 2.24%, 25.00% 0.00%, 28.12% 2.24%, 31.25% 0.00%, 34.38% 2.24%, 37.50% 0.00%, 40.62% 2.24%, 43.75% 0.00%, 46.88% 2.24%, 50.00% 0.00%, 53.12% 2.24%, 56.25% 0.00%, 59.38% 2.24%, 62.50% 0.00%, 65.62% 2.24%, 68.75% 0.00%, 71.88% 2.24%, 75.00% 0.00%, 78.12% 2.24%, 81.25% 0.00%, 84.38% 2.24%, 87.50% 0.00%, 90.62% 2.24%, 93.75% 0.00%, 96.88% 2.24%, 100.00% 0.00%, 100.00% 100.00%, 96.88% 97.76%, 93.75% 100.00%, 90.62% 97.76%, 87.50% 100.00%, 84.38% 97.76%, 81.25% 100.00%, 78.12% 97.76%, 75.00% 100.00%, 71.88% 97.76%, 68.75% 100.00%, 65.62% 97.76%, 62.50% 100.00%, 59.38% 97.76%, 56.25% 100.00%, 53.12% 97.76%, 50.00% 100.00%, 46.88% 97.76%, 43.75% 100.00%, 40.62% 97.76%, 37.50% 100.00%, 34.38% 97.76%, 31.25% 100.00%, 28.12% 97.76%, 25.00% 100.00%, 21.88% 97.76%, 18.75% 100.00%, 15.62% 97.76%, 12.50% 100.00%, 9.38% 97.76%, 6.25% 100.00%, 3.12% 97.76%, 0.00% 100.00%); transform: translate(18px, 4px) rotate(7deg)")}></div><div className={String(v.packAnim ?? "")} style={S("position: absolute; width: 176px; height: 268px; background: " + String(v.pack.color ?? "") + "; clip-path: polygon(0.00% 0.00%, 3.12% 2.24%, 6.25% 0.00%, 9.38% 2.24%, 12.50% 0.00%, 15.62% 2.24%, 18.75% 0.00%, 21.88% 2.24%, 25.00% 0.00%, 28.12% 2.24%, 31.25% 0.00%, 34.38% 2.24%, 37.50% 0.00%, 40.62% 2.24%, 43.75% 0.00%, 46.88% 2.24%, 50.00% 0.00%, 53.12% 2.24%, 56.25% 0.00%, 59.38% 2.24%, 62.50% 0.00%, 65.62% 2.24%, 68.75% 0.00%, 71.88% 2.24%, 75.00% 0.00%, 78.12% 2.24%, 81.25% 0.00%, 84.38% 2.24%, 87.50% 0.00%, 90.62% 2.24%, 93.75% 0.00%, 96.88% 2.24%, 100.00% 0.00%, 100.00% 100.00%, 96.88% 97.76%, 93.75% 100.00%, 90.62% 97.76%, 87.50% 100.00%, 84.38% 97.76%, 81.25% 100.00%, 78.12% 97.76%, 75.00% 100.00%, 71.88% 97.76%, 68.75% 100.00%, 65.62% 97.76%, 62.50% 100.00%, 59.38% 97.76%, 56.25% 100.00%, 53.12% 97.76%, 50.00% 100.00%, 46.88% 97.76%, 43.75% 100.00%, 40.62% 97.76%, 37.50% 100.00%, 34.38% 97.76%, 31.25% 100.00%, 28.12% 97.76%, 25.00% 100.00%, 21.88% 97.76%, 18.75% 100.00%, 15.62% 97.76%, 12.50% 100.00%, 9.38% 97.76%, 6.25% 100.00%, 3.12% 97.76%, 0.00% 100.00%); overflow: hidden")}><div style={S("position: absolute; inset: 0; background: linear-gradient(155deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 38%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.38) 100%)")}></div><div style={S("position: absolute; left: 0; right: 0; top: 0; height: 26px; background: repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0 2px, rgba(0,0,0,0) 2px 6px)")}></div><div style={S("position: absolute; left: 0; right: 0; bottom: 0; height: 26px; background: repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0 2px, rgba(0,0,0,0) 2px 6px)")}></div><div style={S("position: absolute; left: 10px; right: 10px; top: 38px; border-top: 2px dashed rgba(18,20,26,0.35)")}></div><div style={S("position: absolute; inset: 52px 0 40px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; color: #12141A")}><svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#12141A" strokeWidth="1.5"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 2px; opacity: 0.75")}>{"PACOTE"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700; line-height: 1; text-align: center; padding: 0 8px")}>{v.pack.short}</span><span style={S("font-size: 12px; font-weight: 600; opacity: 0.75")}>{v.cardCount}</span></div></div>{v.opening ? (<><div className="tear" style={S("position: absolute; top: 11px; left: 17px; width: 176px; height: 38px; background: " + String(v.pack.color ?? "") + "; filter: brightness(1.15); clip-path: polygon(0% 0%, 6% 6%, 12% 0%, 18% 6%, 25% 0%, 31% 6%, 37% 0%, 43% 6%, 50% 0%, 56% 6%, 62% 0%, 68% 6%, 75% 0%, 81% 6%, 87% 0%, 93% 6%, 100% 0%, 100% 100%, 92% 88%, 84% 100%, 76% 90%, 68% 100%, 60% 88%, 52% 100%, 44% 90%, 36% 100%, 28% 88%, 20% 100%, 12% 90%, 4% 100%, 0% 92%)")}></div></>) : null}</div><div style={S("width: 100%; box-sizing: border-box; border-radius: 14px; background: #1C1F27; padding: 12px 14px; display: flex; flex-direction: column; gap: 10px")}><div style={S("display: flex; align-items: center; justify-content: space-between")}><span style={S("font-size: 13px; font-weight: 600")}>{"Chance de cada classe"}</span><span title={v.luckAria} aria-label={v.luckAria} role="img" className="tier-text" style={S("font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700; background-image: " + v.luckGrad + "; filter: drop-shadow(0 0 6px " + v.luckGlow + ")")}>{v.luckLabel}</span></div><div role="img" aria-label={String(v.pack.chartAria ?? "")} style={S("display: flex; gap: 2px; height: 14px")}>{(v.pack.segments || []).map((g, __i6) => (<React.Fragment key={__i6}><span title={String(g.tip ?? "")} style={S("flex: " + String(g.pct ?? "") + " 1 0; min-width: 4px; background: " + String(g.color ?? "") + "; border-radius: " + String(g.radius ?? ""))}></span></React.Fragment>))}</div><div style={S("display: grid; grid-auto-flow: column; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(" + Math.ceil((v.pack.segments || []).length / 2) + ", auto); gap: 6px 24px")}>{(v.pack.segments || []).map((g, __i6) => (<React.Fragment key={__i6}><span style={S("display: flex; align-items: center; gap: 6px; font-size: 13px")}><span aria-hidden="true" style={S("width: 11px; height: 11px; flex-shrink: 0; background: " + String(g.color ?? "") + "; clip-path: " + String(g.clip ?? ""))}></span><span style={S("color: " + String(g.color ?? "") + "; font-weight: 600")}>{g.name}</span><span style={S("margin-left: auto; color: #F2F3F5; font-variant-numeric: tabular-nums")}>{g.pctLabel}{"%"}</span></span></React.Fragment>))}</div></div><div style={S("margin-top: auto; width: 100%; flex-shrink: 0; display: flex; gap: 8px")}><button type="button" role="switch" aria-label="Pacote duplo: abre 2 de uma vez" aria-checked={v.double} onClick={v.toggleDouble} style={S("opacity: " + String(v.openOpacity ?? "") + "; box-sizing: border-box; flex-shrink: 0; height: 52px; border-radius: 14px; border: 1px solid " + (v.double ? v.pack.color : "#2E3340") + "; background: #1C1F27; color: #F2F3F5; padding: 0 12px; display: flex; align-items: center; gap: 10px; cursor: pointer; text-align: left")}><span style={S("font-size: 13px; font-weight: 600; line-height: 16px")}>{"Pacote"}<br />{"duplo"}</span><span aria-hidden="true" style={S("width: 44px; height: 26px; flex-shrink: 0; border-radius: 13px; box-sizing: border-box; padding: 3px; background: " + (v.double ? v.pack.color : "#3A4050") + "; transition: background .2s")}><span style={S("display: block; width: 20px; height: 20px; border-radius: 50%; background: #F2F3F5; transition: transform .2s; transform: translateX(" + (v.double ? 18 : 0) + "px)")} /></span></button><button type="button" onClick={v.open} disabled={v.noCoins} aria-label={v.noCoins ? "Moedas insuficientes para o " + v.pack.name : v.openLabel + " " + String(v.pack.name ?? "") + " por " + v.openPrice + " moedas"} style={S("opacity: " + String(v.openOpacity ?? "") + "; height: 52px; flex: 1; min-width: 0; padding: 0 6px; white-space: nowrap; border-radius: 14px; border: 0; background: " + (v.noCoins ? "#262A35" : v.pack.color) + "; color: " + (v.noCoins ? "#A4A9B6" : "#12141A") + "; font-size: " + (v.noCoins ? 13 : 16) + "px; font-weight: 700; cursor: " + (v.noCoins ? "default" : "pointer") + "; display: flex; align-items: center; justify-content: center; gap: 6px")}>{v.noCoins ? "Moedas insuficientes" : v.openLabel}<span aria-hidden="true" style={S("opacity: 0.5")}>{"·"}</span><span style={S("display: flex; align-items: center; gap: 5px")}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{v.openPrice}</span></button></div></div></>) : null}{v.isReveal ? (<><div {...(v.two ? {} : v.swipe(0))} style={S("touch-action: pan-y; user-select: none; -webkit-user-select: none; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: " + (v.two ? 10 : 20) + "px; width: 100%")}><span style={S("font-size: 14px; color: #C3C8D4")}>{v.revealHint}</span>{v.rows.map((cards, __r) => (<div key={__r} {...(v.two ? v.swipe(__r) : {})} style={S("display: grid; grid-template-columns: repeat(3, 118px); gap: 6px")}>{cards.map((c, __i5) => (<React.Fragment key={__i5}><div className="deal" style={S("animation-delay: " + String(c.delay ?? ""))}><button type="button" onClick={c.flip} aria-label={String(c.aria ?? "")} className={String(c.hit ?? "")} style={S("position: relative; display: block; width: 118px; height: 200px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: #F2F3F5; cursor: pointer; perspective: 800px; box-shadow: " + String(c.shadow ?? ""))}><span className="flipper" style={S("transform: rotateY(" + String(c.rot ?? "") + "deg)")}><span className="face" style={S("border: 2px solid " + String(c.backBorder ?? "") + "; background: " + String(c.backBg ?? "") + "; display: flex; align-items: center; justify-content: center")}><svg aria-hidden="true" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={String(c.backIcon ?? "")} strokeWidth="1.4"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg></span><span className="face" aria-hidden={String(c.frontHidden ?? "")} style={S("transform: rotateY(180deg); border: 2px solid " + String(c.tierColor ?? "") + "; background: #1C1F27")}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={c.fxR} tier={c.fxTier} owned={c.fxOwned} /><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span><span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span>{c.shiny ? (<><span aria-hidden="true" style={S("position: absolute; z-index: 4; inset: 0; border-radius: 4px; overflow: hidden; pointer-events: none")}><span className="shine" style={S("position: absolute; inset: 0; background: linear-gradient(110deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 70%)")}></span></span></>) : null}</span></span></button><span style={S("display: block; height: 38px; margin-top: 6px")}>{c.dupBadge ? (<><span className="pop-in" style={S("display: block")}><span style={S("display: block; height: 22px; color: #8A90A0; font-size: 12px; font-weight: 600; line-height: 22px; text-align: center")}>{"Já possui"}</span><span style={S("display: flex; align-items: center; justify-content: center; gap: 4px; height: 16px; color: #C9A3E8; font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; line-height: 16px")}>{"+"}{c.essGain}{" "}<span aria-hidden="true" style={S("width: 9px; height: 9px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span></span></>) : null}{c.newBadge ? (<><span className="pop-in" style={S("display: block; height: 22px; line-height: 22px; text-align: center")}><span className="shiny-new">{c.newText}</span></span></>) : null}</span></div></React.Fragment>))}</div>))}<div style={S("width: 100%; height: 52px; flex-shrink: 0")}>{v.allRevealed ? (<><button type="button" className="pop-in" onClick={v.toChoice} style={S("height: 52px; width: 100%; border-radius: 14px; border: 0; background: " + String(v.packColor ?? "") + "; color: #12141A; font-size: 16px; font-weight: 700; cursor: pointer")}>{v.toChoiceLabel}</button></>) : null}</div></div></>) : null}{v.isChoice ? (<><div style={S("flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: " + (v.two ? 10 : 20) + "px; width: 100%")}><div style={S("display: flex; flex-direction: column; align-items: center; gap: 4px")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{v.choiceTitle}</span><span style={S("font-size: 13px; color: #C3C8D4")}>{v.choiceSub}</span></div>{v.choices.map((cards, __r) => (<div key={__r} role="group" aria-label={v.two ? "Opções do pacote " + (__r + 1) : "Opções"} style={S("display: grid; grid-template-columns: repeat(3, 118px); gap: 6px")}>{cards.map((c, __i5) => (<React.Fragment key={__i5}><div className="deal" style={S("animation-delay: " + String(c.delay ?? ""))}><button type="button" onClick={c.pick} aria-pressed={String(c.selectedAttr ?? "")} aria-label={String(c.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; width: 118px; display: block; cursor: pointer; border: 2px solid " + String(c.tierColor ?? "") + "; box-shadow: " + String(c.shadow ?? "") + "; transform: " + String(c.lift ?? "") + "; transition: transform 160ms ease-out, box-shadow 160ms ease-out")}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={c.fxR} tier={c.fxTier} owned={c.fxOwned} /><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span><span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span></button>{c.dupBadge ? (<><span style={S("display: block; margin-top: 6px; height: 38px")}><span style={S("display: block; height: 22px; color: #8A90A0; font-size: 12px; font-weight: 600; line-height: 22px; text-align: center")}>{"Já possui"}</span><span style={S("display: flex; align-items: center; justify-content: center; gap: 4px; height: 16px; color: #C9A3E8; font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; line-height: 16px")}>{"+"}{c.essGain}{" "}<span aria-hidden="true" style={S("width: 9px; height: 9px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span></span></>) : null}{c.newBadge ? (<><span style={S("display: block; margin-top: 6px; height: 38px; line-height: 22px; text-align: center")}><span className="shiny-new">{c.newText}</span></span></>) : null}</div></React.Fragment>))}</div>))}<button type="button" onClick={v.confirm} style={S((v.two ? "position: sticky; bottom: 0; z-index: 8; box-shadow: 0 0 0 10px #12141A; " : "") + "flex-shrink: 0; height: 52px; width: 100%; border-radius: 14px; border: 0; background: " + String(v.confirmBg ?? "") + "; color: " + String(v.confirmFg ?? "") + "; font-size: 16px; font-weight: 700; cursor: pointer")}>{v.confirmLabel}</button></div></>) : null}{v.isSummary ? (<><div style={S("flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; width: 100%")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{v.summaryTitle}</span>{v.summarySub ? <span style={S("margin-top: -10px; font-size: 13px; color: #C3C8D4; text-align: center")}>{v.summarySub}</span> : null}<div style={S("display: grid; grid-template-columns: repeat(" + (v.two ? 4 : 2) + ", 118px); gap: 10px; zoom: " + (v.two ? 0.72 : 1))}>{(v.final || []).map((c, __i5) => (<React.Fragment key={__i5}><div className="pop-in" style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; width: 118px; border: 2px solid " + String(c.tierColor ?? "") + "; box-shadow: " + String(c.shadow ?? "") + "; animation-duration: .2s; animation-delay: " + String(c.delay ?? "") + "; opacity: " + String(c.dupOpacity ?? ""))}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={c.fxR} tier={c.fxTier} owned={c.fxOwned} /><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span><span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span></div></React.Fragment>))}</div><div style={S("display: flex; gap: 10px; width: 100%")}><a href="#pokedex" style={S("flex: 1; height: 52px; border-radius: 14px; border: 1px solid #2E3340; color: #F2F3F5; font-size: 15px; font-weight: 600; text-decoration: none; display: flex; align-items: center; justify-content: center")}>{"Ver na Pokédex"}</a>{v.canAgain ? (<><button type="button" onClick={v.again} style={S("flex: 1; height: 52px; border-radius: 14px; border: 0; background: " + String(v.packColor ?? "") + "; color: #12141A; font-size: 15px; font-weight: 700; cursor: pointer")}>{v.againLabel}</button></>) : null}</div></div></>) : null}</main><nav aria-label="Navegação principal" style={S("height: 72px; flex-shrink: 0; border-top: 1px solid #262A35; background: #15171E; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr))")}><a href="#time" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"></rect><rect x="14" y="4" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>{"Meu Time"}</a><a href="#batalhar" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path></svg>{"Batalhar"}</a><a href="#pacote" aria-current="page" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #FFD45C; font-weight: 600")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"></rect><path d="M9 7V5a3 3 0 0 1 6 0v2"></path></svg>{"Loja"}</a><a href="#pokedex" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6"></path><path d="M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg>{"Pokédex"}</a><a href="#perfil" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>{"Perfil"}</a></nav></div></>);
};

export default Component;
