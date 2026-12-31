// Gerado a partir de Conquistas.dc.html (protótipo). Lógica original preservada.
/* eslint-disable */
import React from 'react';
import { DCLogic, S } from '../dc.js';
import { DATA } from '../species-data.js';
import { rivalOf } from '../league.js';
import { mugshotOf } from '../mugshots.js';
import { trainerSpriteOf } from '../trainer-sprites.js';
import { AVATARS, avatarOf, avatarSrc } from '../avatars.js';
import { LEVEL_POINTS, levelPct, luckLabel, tierGlow, tierGrad, TIER_TEXT_CSS, trainerLevel } from '../luck.js';
import { isLite, setLite } from '../lite.js';
import { awake } from '../awake.js';
import { SHINY_CSS, shinyCls, shinyCount, shinyName } from '../shiny.js';
import { achList, ACH_LEVELS, pointsOf, BADGES, GYMS, beatTop } from '../achievements.js';
import { TIERS, SHAPES, buildCollection, fmtGold, TYPE_NAMES, TYPE_ICONS } from '../cards.js';
import { onSaveChange, savedStats, savedCups, savedGold, loadSave, writeSave, clearSave } from '../save.js';
import { installAchToasts } from '../ach-toast.js';
import { AchToast } from '../AchToast.jsx';
import { swipeTabs } from '../swipe-tabs.js';

const CSS = "\n.card-shine{position:absolute;inset:0;border-radius:4px;pointer-events:none;z-index:5;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 47%,rgba(255,229,138,.25) 52%,transparent 64%);background-size:250% 100%;background-repeat:no-repeat;mix-blend-mode:screen;animation:card-shine 2.8s ease-in-out infinite}@keyframes card-shine{from{background-position:130% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion: reduce){.card-shine{animation:none;background-position:50% 0;opacity:.5}}\nbody{margin:0;background:#0B0D12}\na{color:#A4A9B6}a:hover{color:#F2F3F5}\nbutton{font-family:inherit}\n.spr{background-image:url(assets/sprites.png?v=254);background-size:1040px 8000px;background-repeat:no-repeat;image-rendering:pixelated}\n.scroll::-webkit-scrollbar{display:none}\n.bar-fill{animation:barfill 1s cubic-bezier(.2,.8,.2,1) both}\n@keyframes barfill{from{width:0}}\n.frame-rare,.frame-leg{position:absolute;box-sizing:border-box;border-radius:7px;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.frame-rare::before,.frame-leg::before{content:'';position:absolute;left:50%;top:50%;width:440px;height:440px;margin:-220px 0 0 -220px;animation:frame-spin linear infinite}\n/* rara: contorno prateado com dois feixes brancos largos dando a volta */\n.frame-rare{inset:-3px;padding:4px}\n.frame-rare::before{background:conic-gradient(#8C96AA 0deg,#8C96AA 95deg,#fff 150deg,#DDE6FF 175deg,#8C96AA 215deg,#8C96AA 275deg,#fff 330deg,#DDE6FF 355deg,#8C96AA 360deg);animation-duration:1.4s}\n/* lendária: arco-íris dourado girando + glow pulsando por fora */\n.frame-leg{inset:-4px;padding:4px}\n.frame-leg::before{background:conic-gradient(#FFD45C,#FF8A3D,#FFF3B0,#B57EDC,#7EE2FF,#FFF3B0,#FFD45C);animation-duration:1.8s}\n.glow-leg{position:absolute;inset:-4px;border-radius:8px;pointer-events:none;animation:leg-glow 1.2s ease-in-out infinite alternate}\n@keyframes frame-spin{to{transform:rotate(360deg)}}\n@keyframes leg-glow{from{box-shadow:0 0 8px 2px rgba(255,212,92,.45)}to{box-shadow:0 0 26px 8px rgba(255,212,92,.9)}}\n.ach-toast{animation:ach-in .55s cubic-bezier(.2,1.35,.4,1) both}@keyframes ach-in{from{transform:translateY(-140%) scale(.92);opacity:0}to{transform:none;opacity:1}}.ach-toast>svg{animation:ach-cup .6s .3s cubic-bezier(.2,1.4,.4,1) both}@keyframes ach-cup{0%{transform:scale(0) rotate(-35deg)}70%{transform:scale(1.25) rotate(10deg)}100%{transform:none}}.ach-toast.ach-out{animation:ach-out .35s ease-in both}@keyframes ach-out{from{transform:none;opacity:1}to{transform:translateY(-140%) scale(.95);opacity:0}}@media (prefers-reduced-motion: reduce){.ach-toast,.ach-toast>svg,.ach-toast.ach-out{animation:none}}\n";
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
let COLLECTION = buildCollection();

// Favoritos: os 6 Pokémon com mais batalhas (stats.used, somado em batalhar.jsx)
function favoritesOf(used) {
  return DATA.map((d) => [d, (used || {})[d[0]] || 0]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 6);
}

// A lista de conquistas é longa: abre só com as que cabem na tela e completa aos poucos, para a troca de aba não travar.
const ACH_FIRST = 12, ACH_STEP = 24;
const TABS = [['perfil', 'Perfil'], ['conquistas', 'Conquistas'], ['stats', 'Estatísticas']];
const ptsLabel = (n) => n + (n === 1 ? ' ponto' : ' pontos');

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { tab: 'perfil', rev: 0, confirmReset: false, groupBy: 'cat', avatarOpen: false, drawn: ACH_FIRST }; // groupBy: 'cat' (categoria), 'lvl' (dificuldade) ou 'todo' (só as pendentes)
    this.panelRef = (el) => { this.panel = el; };
    this.swipe = swipeTabs({ count: TABS.length, index: () => TABS.findIndex(([id]) => id === this.state.tab), go: (i, done) => this.goTab(TABS[i][0], done), el: () => this.panel });
  }

  goTab(tab, done) {
    if (tab === this.state.tab) return;
    this.setState({ tab, confirmReset: false, drawn: ACH_FIRST }, done);
  }

  // desenha o resto das conquistas em partes: a primeira espera a animação da aba terminar
  componentDidUpdate() {
    const { tab, drawn } = this.state;
    if (tab !== 'conquistas' || drawn >= this.achTotal || this.growing) return;
    this.growing = setTimeout(() => { this.growing = null; this.setState((s) => ({ drawn: s.drawn + ACH_STEP })); }, drawn === ACH_FIRST ? 220 : 30);
  }

  componentDidMount() {
    this.stopAwake = awake.subscribe(() => this.setState({ rev: this.state.rev + 1 })); // aparelho recusou ou voltou a aceitar
    this.stopSync = onSaveChange(() => this.setState({ rev: this.state.rev + 1 }));
  }

  componentWillUnmount() { clearTimeout(this.growing); if (this.stopSync) this.stopSync(); if (this.stopAwake) this.stopAwake(); }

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
    // por dificuldade: Fácil … Expert, nessa ordem, com os pontos que cada uma vale
    const groups = byLvl ? ACH_LEVELS.map((l) => ({ name: l.name + ' · ' + ptsLabel(l.points) + ' de conquista', items: [], done: 0, total: 0 })) : [];
    list.forEach(([group, name, desc, cur, goal, ty, lvl, who]) => {
      let g = byLvl ? groups[lvl || 0] : groups.find((x) => x.name === group);
      if (!g) { g = { name: group, items: [], done: 0, total: 0 }; groups.push(g); }
      const done = cur >= goal;
      g.total++;
      if (done) g.done++;
      if (done && onlyTodo) return;
      g.items.push({
        name, desc, descParts: descParts(desc, who), pct: Math.min(100, Math.round((cur / goal) * 100)),
        points: ptsLabel(ACH_LEVELS[lvl || 0].points),
        reward: '+' + ACH_LEVELS[lvl || 0].essence, rewardAria: ACH_LEVELS[lvl || 0].essence + ' de essência',
        progress: done ? 'Concluída' : fmtN(Math.min(cur, goal)) + '/' + fmtN(goal),
        medal: done ? '#FFD45C' : '#2E3340', medalFg: done ? '#12141A' : '#6B7180', mark: done ? '✓' : '★',
        fg: done ? '#F2F3F5' : '#C3C8D4', border: done ? 'rgba(255,212,92,.45)' : '#262A35',
        barColor: done ? '#FFD45C' : '#7EB6FF',
        hasIcon: !!ty, noIcon: !ty, icon: ty ? TYPE_ICONS[ty] : '', iconFilter: done ? 'none' : 'grayscale(1) brightness(0.7)'
      });
    });
    this.achTotal = list.length;
    let room = this.state.drawn;
    groups.forEach((g) => { g.count = g.done + '/' + g.total; g.hasItems = g.items.length > 0; g.items = g.items.slice(0, room); room -= g.items.length; });
    const shownGroups = groups.filter((g) => (g.hasItems ? g.items.length : !onlyTodo)); // some o grupo que ainda não chegou a vez
    const doneList = list.filter((a) => a[3] >= a[4]);
    const doneCount = doneList.length;
    const points = pointsOf(doneList.map((a) => a[6])), totalPoints = pointsOf(list.map((a) => a[6]));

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

    // Nível de treinador (1 bronze … 8 diamante) pelos pontos de conquista, e a sorte que ele dá nos pacotes (src/luck.js)
    const trainerLvl = trainerLevel(points);
    const luck = trainerLvl;

    return {
      goldLabel: fmtGold(gold), goldAria: 'Moedas: ' + fmtGold(gold),
      // 100% só com todas feitas (209 de 210 arredondaria para cima)
      countPct: doneCount === list.length ? 100 : Math.min(99, Math.round((doneCount / list.length) * 100)),
      doneCount, totalCount: list.length, donePct: Math.round(levelPct(points)), points, totalPoints,
      trainer: (() => {
        const lvl = trainerLvl;
        const t = TIERS[lvl];
        const need = lvl === 8 ? 0 : LEVEL_POINTS[lvl + 1] - points;
        return {
          name: 'Treinador ' + t.name, color: t.color, glow: tierGlow(t.color),
          // gradiente na cor do nível com um brilho branco passando, como o "Nova" do pacote
          grad: tierGrad(t.color),
          goal: lvl < 8 ? '/' + LEVEL_POINTS[lvl + 1] : ' pontos', // meta do próximo nível, ao lado dos pontos
          next: lvl < 8 ? (need === 1 ? 'Falta ' : 'Faltam ') + ptsLabel(need) + ' para ' + TIERS[lvl + 1].name : 'Nível máximo',
          aria: 'Treinador nível ' + t.name + ': ' + points + ' de ' + totalPoints + ' pontos, ' + doneCount + ' de ' + list.length + ' conquistas'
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
      stats, groups: shownGroups, pie,
      tab: this.state.tab,
      awakeOn: awake.isOn(),
      awakeNote: { refused: 'Seu aparelho recusou o pedido. Veja se a economia de bateria está ligada.', unsupported: 'Este navegador não permite manter a tela ligada.' }[awake.status()] || '',
      toggleAwake: () => { awake.set(!awake.isOn()); this.setState({ rev: this.state.rev + 1 }); },
      lite: isLite(),
      toggleLite: () => { setLite(!isLite()); this.setState({ rev: this.state.rev + 1 }); },
      panelRef: this.panelRef, swipe: this.swipe,
      tabs: TABS.map(([id, label]) => {
        const on = this.state.tab === id;
        return { id, label, on, pick: () => this.goTab(id) };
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
        return { label, active: on, bg: on ? '#FFD45C' : 'transparent', fg: on ? '#12141A' : '#A4A9B6', pick: () => { if (!on) this.setState({ groupBy: id, drawn: ACH_FIRST }); } };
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
  return (<><style>{CSS + TIER_TEXT_CSS + SHINY_CSS}</style><div style={S("width: 390px; height: 844px; position: relative; overflow: hidden; background: #12141A; color: #F2F3F5; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column")}><AchToast v={v} /><header style={S("padding: 20px 20px 12px; display: flex; align-items: center; justify-content: space-between")}><div style={S("display: flex; flex-direction: column; gap: 2px")}><h1 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 700; letter-spacing: -0.5px")}>{"Perfil"}</h1><span style={S("font-size: 13px; color: #A4A9B6")}>{"Seu treinador, conquistas e estatísticas"}</span></div></header><div role="tablist" aria-label="Seções do perfil" style={S("flex-shrink: 0; margin: 0 16px 14px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 12px; background: #1C1F27")}>{v.tabs.map((t) => (<button key={t.id} type="button" role="tab" id={"aba-" + t.id} aria-selected={t.on} aria-controls="painel-perfil" onClick={t.pick} style={S("height: 40px; padding: 0; border: 0; border-radius: 9px; background: " + (t.on ? "#FFD45C" : "transparent") + "; color: " + (t.on ? "#12141A" : "#A4A9B6") + "; font-size: 13px; font-weight: 600; cursor: pointer")}>{t.label}</button>))}</div><main key={v.tab} ref={v.panelRef} {...v.swipe} id="painel-perfil" role="tabpanel" aria-labelledby={"aba-" + v.tab} className="scroll" style={S("touch-action: pan-y; flex: 1; min-height: 0; overflow-y: auto; padding: 0 16px 20px; display: flex; flex-direction: column; gap: 20px")}>{v.tab === "perfil" ? (<><section aria-label="Resumo" style={S("border-radius: 16px; background: #1C1F27; padding: 14px; display: flex; flex-direction: column; gap: 12px")}><div style={S("display: flex; align-items: center; gap: 12px")}><button type="button" onClick={v.avatar.open} aria-label={"Trocar sprite do treinador. Atual: " + v.avatar.name} style={S("position: relative; width: 88px; height: 88px; flex-shrink: 0; padding: 0; border: 1px solid #2E3340; border-radius: 14px; background: #262A35; cursor: pointer; overflow: hidden")}><img src={v.avatar.src} width="88" height="88" alt="" draggable="false" style={S("display: block; margin: -1px; image-rendering: pixelated")} /><span aria-hidden="true" style={S("position: absolute; right: 4px; bottom: 4px; width: 22px; height: 22px; border-radius: 11px; background: #FFD45C; color: #12141A; display: flex; align-items: center; justify-content: center")}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19z"></path></svg></span></button><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"Nível de treinador"}</span><span className="tier-text" style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; line-height: 1.1; background-image: " + String(v.trainer.grad ?? "") + "; filter: drop-shadow(0 0 6px " + String(v.trainer.glow ?? "") + ")")}>{v.trainer.name}</span>{v.worldChampion ? (<><span style={S("align-self: flex-start; margin: 3px 0; padding: 2px 8px; border-radius: 9px; background: #B9F2FF; color: #12141A; font-size: 11px; font-weight: 700")}>{"Campeão Mundial"}</span></>) : null}<span style={S("font-size: 12px; color: #A4A9B6")}>{v.doneCount}{" de "}{v.totalCount}{" conquistas · "}{v.countPct}{"%"}</span></span></div><div style={S("display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: -4px")}><span style={S("font-size: 13px; font-weight: 600")}>{v.trainer.next}</span><span style={S("flex-shrink: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; line-height: 1")}>{v.points}<span style={S("font-size: 13px; color: #A4A9B6")}>{v.trainer.goal}</span></span></div><span role="progressbar" aria-label={String(v.trainer.aria ?? "")} aria-valuenow={String(v.donePct ?? "")} aria-valuemin="0" aria-valuemax="100" style={S("height: 8px; border-radius: 4px; background: #2E3340; overflow: hidden")}><span className="bar-fill" style={S("display: block; height: 8px; border-radius: 4px; width: " + String(v.donePct ?? "") + "%; background: " + String(v.trainer.color ?? ""))}></span></span><div style={S("display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 6px; padding-top: 2px")}>{(v.cups || []).map((c, __i4) => (<React.Fragment key={__i4}><span role="img" aria-label={String(c.aria ?? "")} style={S("display: flex; flex-direction: column; align-items: center; gap: 4px")}><span aria-hidden="true" style={S("width: 30px; height: 30px; background: " + String(c.color ?? "") + "; clip-path: " + String(c.clip ?? "") + "; opacity: " + String(c.opacity ?? ""))}></span><span style={S("font-size: 9px; color: " + String(c.fg ?? ""))}>{c.short}</span></span></React.Fragment>))}</div><div style={S("display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px; border-radius: 12px; background: #262A35")}><span style={S("display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 13px; font-weight: 600")}>{"Sorte nos pacotes"}</span><span style={S("font-size: 11px; color: #A4A9B6")}>{"Muda a chance da melhor classe de cada pacote"}</span></span><span style={S("display: flex; flex-direction: column; align-items: flex-end; gap: 2px; flex-shrink: 0")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; line-height: 1; color: " + v.luck.color)}>{v.luck.label}</span><span style={S("font-size: 11px; color: #A4A9B6")}>{v.luck.next}</span></span></div>{(v.badges || []).map((g) => (<div key={g.region} role="group" aria-label={"Insígnias de " + g.region} style={S("display: flex; flex-direction: column; gap: 6px; padding-top: 2px")}><span style={S("display: flex; justify-content: space-between; font-size: 11px; color: #A4A9B6")}>{"Insígnias de " + g.region}<span>{g.count}</span></span><div style={S("display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 6px")}>{g.list.map((b) => (<span key={b.src} title={b.label} style={S("justify-self: center; width: 32px; height: 32px; border-radius: 16px; background: " + b.bg + "; display: flex; align-items: center; justify-content: center")}><img src={b.src} width="22" height="22" alt={b.label} draggable="false" style={S("display: block; filter: " + b.filter + "; opacity: " + b.opacity)} /></span>))}</div></div>))}</section><section aria-label="Favoritos" style={S("display: flex; flex-direction: column; gap: 10px")}><h2 style={S("margin: 0; display: flex; justify-content: space-between; align-items: baseline; font-size: 15px; font-weight: 700")}>{"Favoritos"}<span style={S("font-size: 12px; font-weight: 500; color: #A4A9B6")}>{"Mais usados em batalha"}</span></h2>{v.favorites.length ? (<div style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{v.favorites.map((f) => (<div key={f.id} style={S("min-width: 0; padding: 10px 6px; border-radius: 12px; background: #1C1F27; display: flex; flex-direction: column; align-items: center; gap: 2px")}><span aria-hidden="true" style={S("width: 80px; height: 80px; margin-bottom: 4px; border: 2px solid " + f.color + "; border-radius: 10px; overflow: hidden")}><span className={f.cls} style={S("display: block; width: 80px; height: 80px; background-position: " + f.bx + "px " + f.by + "px")}></span></span><span style={S("max-width: 100%; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{f.name}</span><span style={S("font-size: 11px; color: #A4A9B6")}>{f.uses}</span></div>))}</div>) : (<p style={S("margin: 0; padding: 18px 14px; border-radius: 12px; background: #1C1F27; font-size: 13px; line-height: 18px; color: #C3C8D4; text-align: center")}>{"Batalhe para ver aqui os 6 Pokémon que você mais usa."}</p>)}</section><section aria-label="Rival" style={S("display: flex; flex-direction: column; gap: 10px")}><h2 style={S("margin: 0; display: flex; justify-content: space-between; align-items: baseline; font-size: 15px; font-weight: 700")}>{"Rival"}<span style={S("font-size: 12px; font-weight: 500; color: #A4A9B6")}>{"Quem mais venceu você"}</span></h2>{v.rival ? (<div style={S("min-height: 88px; box-sizing: border-box; padding: 8px 14px 8px 8px; border-radius: 12px; background: #1C1F27; display: flex; align-items: center; gap: 12px")}>{v.rival.src ? <img src={v.rival.src} width={v.rival.pixel ? 80 : 64} height={v.rival.pixel ? 80 : 64} alt="" draggable="false" style={S("display: block; flex-shrink: 0; " + (v.rival.pixel ? "image-rendering: pixelated" : "margin: 0 8px; border-radius: 50%; object-fit: cover"))} /> : null}<span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px")}><span style={S("font-size: 16px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.rival.name}</span><span style={S("font-size: 13px; color: #FF8A9A")}>{v.rival.note}</span></span></div>) : (<p style={S("margin: 0; padding: 18px 14px; border-radius: 12px; background: #1C1F27; font-size: 13px; line-height: 18px; color: #C3C8D4; text-align: center")}>{"Nenhum rival ainda. O treinador que mais vencer você aparece aqui."}</p>)}</section><section aria-label="Opções" style={S("display: flex; flex-direction: column; gap: 12px; padding-top: 16px; border-top: 1px solid #262A35")}><button type="button" role="switch" aria-checked={v.awakeOn} aria-label="Manter tela ligada" onClick={v.toggleAwake} style={S("min-height: 64px; padding: 12px 14px; border: 0; border-radius: 12px; background: #1C1F27; color: #F2F3F5; display: flex; align-items: center; gap: 12px; text-align: left; cursor: pointer")}><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 14px; font-weight: 600")}>{"Manter tela ligada"}</span><span style={S("font-size: 12px; line-height: 16px; color: #A4A9B6")}>{"A tela não apaga com o jogo aberto. Depois de 5 minutos sem tocar, volta ao normal."}</span>{v.awakeNote ? <span role="status" style={S("font-size: 12px; line-height: 16px; color: #FF8A9A")}>{v.awakeNote}</span> : null}</span><span aria-hidden="true" style={S("position: relative; width: 46px; height: 28px; flex-shrink: 0; border-radius: 14px; transition: background .2s; background: " + (v.awakeOn ? "#FFD45C" : "#3A3F4C"))}><span style={S("position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 11px; transition: transform .2s; background: " + (v.awakeOn ? "#12141A" : "#F2F3F5") + "; transform: translateX(" + (v.awakeOn ? 18 : 0) + "px)")}></span></span></button><button type="button" role="switch" aria-checked={v.lite} aria-label="Modo leve" onClick={v.toggleLite} style={S("min-height: 64px; padding: 12px 14px; border: 0; border-radius: 12px; background: #1C1F27; color: #F2F3F5; display: flex; align-items: center; gap: 12px; text-align: left; cursor: pointer")}><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 14px; font-weight: 600")}>{"Modo leve"}</span><span style={S("font-size: 12px; line-height: 16px; color: #A4A9B6")}>{"Desliga brilhos e raios das cartas. Ajuda se o jogo travar ou gastar muita bateria."}</span></span><span aria-hidden="true" style={S("position: relative; width: 46px; height: 28px; flex-shrink: 0; border-radius: 14px; transition: background .2s; background: " + (v.lite ? "#FFD45C" : "#3A3F4C"))}><span style={S("position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 11px; transition: transform .2s; background: " + (v.lite ? "#12141A" : "#F2F3F5") + "; transform: translateX(" + (v.lite ? 18 : 0) + "px)")}></span></span></button><button type="button" onClick={v.askReset} style={S("height: 48px; border-radius: 12px; border: 1px solid #5A2A33; background: transparent; color: #FF8A9A; font-size: 15px; font-weight: 600; cursor: pointer")}>{"Resetar progresso"}</button></section></>) : null}{v.tab === "stats" ? (<><section aria-label="Estatísticas" style={S("display: flex; flex-direction: column; gap: 10px")}><div style={S("border-radius: 14px; background: #1C1F27; padding: 14px; display: flex; align-items: center; gap: 18px")}><span role="img" aria-label={String(v.pie.aria ?? "")} style={S("position: relative; width: 112px; height: 112px; flex-shrink: 0; border-radius: 50%; background: " + String(v.pie.bg ?? ""))}><span style={S("position: absolute; inset: 18px; border-radius: 50%; background: #1C1F27; display: flex; flex-direction: column; align-items: center; justify-content: center")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; line-height: 1")}>{v.pie.center}</span><span style={S("font-size: 10px; color: #A4A9B6; margin-top: 2px")}>{v.pie.centerSub}</span></span></span><div style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px")}><span style={S("display: flex; flex-direction: column")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"Total de batalhas"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700; line-height: 1.1")}>{v.pie.total}</span></span><span style={S("display: flex; align-items: center; gap: 8px; font-size: 13px")}><span aria-hidden="true" style={S("width: 10px; height: 10px; border-radius: 2px; background: #4ADE80")}></span>{"Vitórias"}<span style={S("margin-left: auto; font-weight: 700")}>{v.pie.wins}</span></span><span style={S("display: flex; align-items: center; gap: 8px; font-size: 13px")}><span aria-hidden="true" style={S("width: 10px; height: 10px; border-radius: 2px; background: #F87171")}></span>{"Derrotas"}<span style={S("margin-left: auto; font-weight: 700")}>{v.pie.losses}</span></span></div></div><div style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{(v.stats || []).map((s, __i4) => (<React.Fragment key={__i4}><div style={S("border-radius: 12px; background: #1C1F27; padding: 10px; display: flex; flex-direction: column; gap: 2px; min-width: 0" + (s.wide ? "; grid-column: span 2" : ""))}><span style={S("font-size: 11px; color: #A4A9B6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{s.label}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; line-height: 1.15")}>{s.value}</span><span style={S("font-size: 10px; color: #C3C8D4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{s.sub}</span></div></React.Fragment>))}</div></section></>) : null}{v.tab === "conquistas" ? (<><div role="group" aria-label="Agrupar conquistas" style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 12px; background: #1C1F27")}>{(v.groupTabs || []).map((t, __i3) => (<React.Fragment key={__i3}><button type="button" onClick={t.pick} aria-pressed={String(t.active ?? "")} style={S("height: 36px; border: 0; border-radius: 9px; background: " + String(t.bg ?? "") + "; color: " + String(t.fg ?? "") + "; font-size: 13px; font-weight: 600; cursor: pointer")}>{t.label}</button></React.Fragment>))}</div>{v.allDone ? (<p style={S("margin: 24px 0; text-align: center; font-size: 14px; color: #A4A9B6")}>Você já fez todas as conquistas!</p>) : null}{(v.groups || []).map((g, __i2) => (<React.Fragment key={__i2}><section aria-label={String(g.name ?? "")} style={S("display: flex; flex-direction: column; gap: 8px")}><h2 style={S("margin: 0; display: flex; justify-content: space-between; align-items: baseline; font-size: 15px; font-weight: 700")}>{g.name}<span style={S("font-size: 12px; font-weight: 500; color: #A4A9B6")}>{g.count}</span></h2>{(g.items || []).map((a, __i4) => (<React.Fragment key={__i4}><div style={S("content-visibility: auto; contain-intrinsic-size: auto 72px; border-radius: 12px; background: #1C1F27; border: 1px solid " + String(a.border ?? "") + "; padding: 10px 12px; display: flex; align-items: center; gap: 12px")}><span aria-hidden="true" style={S("position: relative; width: 38px; height: 38px; flex-shrink: 0; display: flex; align-items: center; justify-content: center")}><span style={S("position: absolute; inset: 0; background: " + String(a.medal ?? "") + "; clip-path: polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)")}></span>{a.hasIcon ? (<><img src={String(a.icon ?? "")} width="22" height="22" alt="" style={S("position: relative; filter: " + String(a.iconFilter ?? ""))} /></>) : null}{a.noIcon ? (<><span style={S("position: relative; color: " + String(a.medalFg ?? "") + "; font-size: 16px; font-weight: 700")}>{a.mark}</span></>) : null}</span><div style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px")}><span style={S("display: flex; justify-content: space-between; gap: 8px; font-size: 13px; font-weight: 600")}><span style={S("white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: " + String(a.fg ?? ""))}>{a.name}</span><span style={S("flex-shrink: 0; font-size: 11px; font-weight: 500; color: #A4A9B6")}>{a.progress}</span></span><span style={S("display: flex; justify-content: space-between; align-items: flex-start; gap: 8px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{(a.descParts || []).map((d, __i5) => (d.label ? (<span key={__i5} style={S("white-space: nowrap")}>{d.label}<span role="img" aria-label={"(" + d.cup + ")"} title={d.cup} style={S("display: inline-block; width: 10px; height: 10px; margin-left: 3px; vertical-align: -1px; background: " + d.color + "; clip-path: " + d.clip)}></span>{d.tail}</span>) : (<React.Fragment key={__i5}>{d.text}</React.Fragment>)))}</span><span style={S("flex-shrink: 0; margin-left: auto; font-size: 11px; font-weight: 600; color: #FFD45C")}>{a.points}</span><span aria-label={String(a.rewardAria ?? "")} style={S("flex-shrink: 0; display: flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600; color: #B57EDC")}><span aria-hidden="true" style={S("width: 9px; height: 9px; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span>{a.reward}</span></span><span role="progressbar" aria-label={String(a.name ?? "")} aria-valuenow={String(a.pct ?? "")} aria-valuemin="0" aria-valuemax="100" style={S("height: 4px; border-radius: 2px; background: #2E3340; overflow: hidden")}><span className="bar-fill" style={S("display: block; height: 4px; border-radius: 2px; width: " + String(a.pct ?? "") + "%; background: " + String(a.barColor ?? ""))}></span></span></div></div></React.Fragment>))}</section></React.Fragment>))}</>) : null}</main><nav aria-label="Navegação principal" style={S("height: 72px; flex-shrink: 0; border-top: 1px solid #262A35; background: #15171E; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr))")}><a href="#time" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"></rect><rect x="14" y="4" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>{"Meu Time"}</a><a href="#batalhar" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path></svg>{"Batalhar"}</a><a href="#pacote" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"></rect><path d="M9 7V5a3 3 0 0 1 6 0v2"></path></svg>{"Loja"}</a><a href="#pokedex" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6"></path><path d="M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg>{"Pokédex"}</a><a href="#perfil" aria-current="page" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #FFD45C; font-weight: 600")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>{"Perfil"}</a></nav>{v.resetAsking ? (<div onClick={v.cancelReset} onKeyDown={(e) => { if (e.key === "Escape") v.cancelReset(); }} className="sheet-bg" style={S("position: absolute; z-index: 60; inset: 0; background: rgba(8, 9, 12, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><section role="alertdialog" aria-modal="true" aria-labelledby="reset-titulo" aria-describedby="reset-texto" onClick={(e) => e.stopPropagation()} style={S("background: #1C1F27; border-radius: 20px 20px 0 0; padding: 28px 24px 28px; display: flex; flex-direction: column; gap: 16px")}><h2 id="reset-titulo" style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{"Apagar todo o progresso?"}</h2><p id="reset-texto" style={S("margin: 0; font-size: 14px; line-height: 20px; color: #C3C8D4")}>{"Moedas, cartas, shinies, essência, time, torneios, energia, estatísticas e conquistas voltam ao início. Não dá para desfazer."}</p><div style={S("display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 8px")}><button type="button" autoFocus onClick={v.cancelReset} style={S("height: 48px; border-radius: 12px; border: 1px solid #3A3F4C; background: transparent; color: #F2F3F5; font-size: 15px; font-weight: 600; cursor: pointer")}>{"Cancelar"}</button><button type="button" onClick={v.doReset} style={S("height: 48px; border-radius: 12px; border: 0; background: #FF6B6B; color: #12141A; font-size: 15px; font-weight: 700; cursor: pointer")}>{"Apagar tudo"}</button></div></section></div>) : null}{v.avatar.isOpen ? (<div onClick={v.avatar.close} className="sheet-bg" style={S("position: absolute; z-index: 60; inset: 0; background: rgba(8, 9, 12, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><section role="dialog" aria-modal="true" aria-label="Escolher sprite do treinador" onClick={(e) => e.stopPropagation()} style={S("height: 86%; background: #1C1F27; border-radius: 20px 20px 0 0; padding: 16px 16px 0; display: flex; flex-direction: column; gap: 12px; border-top: 3px solid " + (v.trainer.color || "#FFD45C"))}><div style={S("display: flex; align-items: center; justify-content: space-between")}><h2 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{"Escolha seu treinador"}</h2><button type="button" onClick={v.avatar.close} aria-label="Fechar" style={S("width: 44px; height: 44px; margin: -8px -8px -8px 0; border: 0; background: transparent; color: #C3C8D4; font-size: 24px; cursor: pointer")}>{"×"}</button></div><div className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding-bottom: 20px")}><div style={S("display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px")}>{v.avatar.items.map((a) => (<button key={a.id} type="button" onClick={a.pick} aria-pressed={a.on} aria-label={a.name} style={S("min-width: 0; height: 92px; padding: 0; border-radius: 12px; border: 2px solid " + (a.on ? "#FFD45C" : "transparent") + "; background: #262A35; display: flex; align-items: center; justify-content: center; overflow: hidden; cursor: pointer")}><img src={a.src} width="88" height="88" loading="lazy" alt="" draggable="false" style={S("display: block; flex-shrink: 0; image-rendering: pixelated")} /></button>))}</div></div></section></div>) : null}</div></>);
};

export default Component;
