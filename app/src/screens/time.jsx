// Gerado a partir de Time.dc.html (protótipo). Lógica original preservada.
/* eslint-disable */
import React from 'react';
import { DCLogic, S } from '../dc.js';
import { SHINY_CSS, shinyName, shinyCls } from '../shiny.js';
import { CardFx } from '../cardfx.jsx';
import { PagedGrid } from '../PagedGrid.jsx';
import { buildCollection, savedTeam, BY_ID, cardVals, RARITIES, ovrOf, SHAPES, TYPE_ICONS, TIERS, defaultTeam, fmtGold } from '../cards.js';
import { savedGold, onSaveChange, writeSave, loadPickFilter, savePickFilter } from '../save.js';
import { TYPE_KEYS, eff, TYPE_INFO } from '../types.js';
import { installAchToasts } from '../ach-toast.js';
import { AchToast } from '../AchToast.jsx';

const CSS = "\n.card-shine{position:absolute;inset:0;border-radius:4px;pointer-events:none;z-index:5;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 47%,rgba(255,229,138,.25) 52%,transparent 64%);background-size:250% 100%;background-repeat:no-repeat;mix-blend-mode:screen;animation:card-shine 2.8s ease-in-out infinite}@keyframes card-shine{from{background-position:130% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion: reduce){.card-shine{animation:none;background-position:50% 0;opacity:.5}}\nbody{margin:0;background:#0B0D12}\na{color:#A4A9B6}a:hover{color:#F2F3F5}\nbutton{font-family:inherit}\n.spr{background-image:url(assets/sprites.png?v=254);background-size:1040px 8000px;background-repeat:no-repeat;image-rendering:pixelated}\n.spr-sm{background-image:url(assets/sprites.png?v=254);background-size:624px 4800px;background-repeat:no-repeat;image-rendering:pixelated}\n.scroll::-webkit-scrollbar{display:none}\n.frame-rare,.frame-leg{position:absolute;box-sizing:border-box;border-radius:7px;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.frame-rare::before,.frame-leg::before{content:'';position:absolute;left:50%;top:50%;width:440px;height:440px;margin:-220px 0 0 -220px;animation:frame-spin linear infinite}\n/* rara: contorno prateado com dois feixes brancos largos dando a volta */\n.frame-rare{inset:-3px;padding:4px}\n.frame-rare::before{background:conic-gradient(#8C96AA 0deg,#8C96AA 95deg,#fff 150deg,#DDE6FF 175deg,#8C96AA 215deg,#8C96AA 275deg,#fff 330deg,#DDE6FF 355deg,#8C96AA 360deg);animation-duration:1.4s}\n/* lendária: arco-íris dourado girando + glow pulsando por fora */\n.frame-leg{inset:-4px;padding:4px}\n.frame-leg::before{background:conic-gradient(#FFD45C,#FF8A3D,#FFF3B0,#B57EDC,#7EE2FF,#FFF3B0,#FFD45C);animation-duration:1.8s}\n.glow-leg{position:absolute;inset:-4px;border-radius:8px;pointer-events:none;animation:leg-glow 1.2s ease-in-out infinite alternate}\n@keyframes frame-spin{to{transform:rotate(360deg)}}\n@keyframes leg-glow{from{box-shadow:0 0 8px 2px rgba(255,212,92,.45)}to{box-shadow:0 0 26px 8px rgba(255,212,92,.9)}}\n.ach-toast{animation:ach-in .55s cubic-bezier(.2,1.35,.4,1) both}@keyframes ach-in{from{transform:translateY(-140%) scale(.92);opacity:0}to{transform:none;opacity:1}}.ach-toast>svg{animation:ach-cup .6s .3s cubic-bezier(.2,1.4,.4,1) both}@keyframes ach-cup{0%{transform:scale(0) rotate(-35deg)}70%{transform:scale(1.25) rotate(10deg)}100%{transform:none}}.ach-toast.ach-out{animation:ach-out .35s ease-in both}@keyframes ach-out{from{transform:none;opacity:1}to{transform:translateY(-140%) scale(.95);opacity:0}}@media (prefers-reduced-motion: reduce){.ach-toast,.ach-toast>svg,.ach-toast.ach-out{animation:none}}\n";
let COLLECTION = buildCollection();
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { team: savedTeam(), picking: null, drag: null, gold: savedGold() };
    this.onMove = this.onMove.bind(this);
    this.onUp = this.onUp.bind(this);
    this.justDragged = false;
  }

  componentDidMount() {
    // outra tela mudou o save (gold gasto na Loja, cartas novas): recarrega
    this.stopSync = onSaveChange(() => {
      COLLECTION = buildCollection();
      this.setState({ team: savedTeam(), gold: savedGold() });
    });
  }

  // muda o time e/ou o gold e grava no save
  commit(patch) {
    this.setState(patch);
    const keep = {};
    if (patch.team) keep.team = patch.team;
    if (typeof patch.gold === 'number') keep.gold = patch.gold;
    writeSave(keep);
  }

  componentWillUnmount() {
    if (this.stopSync) this.stopSync();
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    window.removeEventListener('pointercancel', this.onUp);
  }

  // Arrastar: a carta segue o ponteiro; ao soltar em cima de outra posição, as duas trocam.
  startDrag(p, e) {
    if (e.button !== undefined && e.button !== 0) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    // o canvas pode estar com zoom: converte px da tela em px do artboard
    this.scale = el.offsetWidth ? rect.width / el.offsetWidth : 1;
    this.origin = { p, x: e.clientX, y: e.clientY, moved: false };
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    window.addEventListener('pointercancel', this.onUp);
  }

  onMove(e) {
    const o = this.origin;
    if (!o) return;
    const dx = (e.clientX - o.x) / this.scale;
    const dy = (e.clientY - o.y) / this.scale;
    if (!o.moved && Math.hypot(dx, dy) < 8) return;
    o.moved = true;
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const slot = hit && hit.closest ? hit.closest('[data-slot]') : null;
    const over = slot ? Number(slot.getAttribute('data-slot')) : null;
    this.setState({ drag: { from: o.p, dx, dy, over: over === o.p ? null : over } });
  }

  onUp() {
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    window.removeEventListener('pointercancel', this.onUp);
    const o = this.origin;
    this.origin = null;
    if (!o || !o.moved) return; // foi um toque: o onClick abre a coleção
    this.justDragged = true;
    setTimeout(() => { this.justDragged = false; }, 0);
    const drag = this.state.drag;
    if (drag && drag.over !== null && drag.over !== undefined) {
      const team = this.state.team.slice();
      const x = team[drag.from]; team[drag.from] = team[drag.over]; team[drag.over] = x;
      this.commit({ team, drag: null });
    } else {
      this.setState({ drag: null });
    }
  }

  renderVals() {
    const { team, picking, drag, gold } = this.state;
    const pickTier = this.state.pickTier || 0;
    // Filtro por tipo: os tipos da carta atual desta posição vêm primeiro
    const curCard = picking !== null ? team[picking] : null;
    const curTypes = curCard ? BY_ID[curCard.id][2].split('/') : [];
    const pickType = this.state.pickType || '';
    const typesOf = (k) => BY_ID[k.id][2].split('/');
    // Substitutos: some da lista quem já está no time (a espécie em outra posição e a própria carta atual)
    const AVAIL = picking === null ? COLLECTION : COLLECTION.filter((k) =>
      !team.some((x, p) => x && (p === picking ? x.id === k.id && x.rarity === k.rarity : x.id === k.id)));
    const POOL = pickType ? AVAIL.filter((k) => typesOf(k).includes(pickType)) : AVAIL;
    const tierOf = (k) => BY_ID[k.id][4][k.rarity][5];
    const members = team.filter(Boolean);
    const slots = team.map((k, p) => {
      const dragging = drag && drag.from === p;
      const target = drag && drag.over === p;
      const base = {
        idx: p, pos: p + 1,
        open: () => { if (!this.justDragged) { const f = loadPickFilter(); this.setState({ picking: p, pickTier: f.tier, pickType: f.type }); } },
        pointerDown: (e) => this.startDrag(p, e),
        z: dragging ? 10 : 1,
        transform: dragging ? 'translate(' + drag.dx + 'px, ' + drag.dy + 'px) scale(1.05)' : target ? 'scale(0.95)' : 'none',
        shadow: dragging ? '0 12px 28px rgba(0,0,0,0.55)' : target ? '0 0 0 2px #F2F3F5' : 'none',
        pe: dragging ? 'none' : 'auto',
        transition: dragging ? 'none' : 'transform 120ms ease-out',
        bg: '#1C1F27', borderStyle: 'solid'
      };
      if (!k) return Object.assign(base, { filled: false, empty: true, label: (p + 1) + 'º', tierColor: '#3A3F4C', borderStyle: 'dashed', bg: 'transparent', aria: (p + 1) + 'º: posição vazia, escolher carta' });
      const d = BY_ID[k.id];
      const c = d[4][k.rarity];
      return Object.assign(base, cardVals(d, k.rarity, { label: (p + 1) + 'º' }), {
        filled: true, empty: false,
        aria: (p + 1) + 'º: ' + shinyName(d) + ' ' + RARITIES[k.rarity].name + ', OVR ' + c[4] + '. Toque para trocar, arraste para mudar a ordem'
      });
    });

    // OVR do time = média dos 6 (posição vazia conta como 0 até completar)
    const teamOvr = members.length ? Math.round(members.reduce((n, k) => n + ovrOf(k), 0) / 6) : 0;
    const teamTier = Math.max(1, Math.min(8, Math.floor(teamOvr / 10) - 1));
    const teamShape = SHAPES[teamTier];

    // Cobertura: o Pokémon ataca com o melhor dos seus tipos (8.2)
    const memberTypes = members.map((k) => BY_ID[k.id][2].split('/'));
    const coverage = TYPE_KEYS.map((def) => {
      const hit = memberTypes.some((ts) => ts.some((a) => eff(a, [def]) >= 2));
      const [name, color] = TYPE_INFO[def];
      return { name, icon: TYPE_ICONS[def], iconFilter: hit ? 'none' : 'grayscale(1) opacity(0.5)', bg: hit ? '#262A35' : 'transparent', fg: hit ? '#F2F3F5' : '#6B7180', border: hit ? color : '#2E3340', hit };
    });
    const weak = TYPE_KEYS.map((atk) => ({ atk, count: memberTypes.filter((ts) => eff(atk, ts) >= 2).length }))
      .filter((w) => w.count >= 2).sort((a, b) => b.count - a.count)
      .map((w) => ({ name: TYPE_INFO[w.atk][0], count: w.count, icon: TYPE_ICONS[w.atk] }));

    // Seletor de carta
    let collection = [];
    let cur = { hasCurrent: false, noCurrent: true, emptyLabel: '' };
    if (picking !== null) {
      const current = team[picking];
      if (current) {
        const d = BY_ID[current.id];
        const cv = cardVals(d, current.rarity, {});
        cur = {
          hasCurrent: true, noCurrent: false,
          curName: shinyName(d), curSprCls: shinyCls(d[0]), curRarity: RARITIES[current.rarity].name, curOvr: d[4][current.rarity][4],
          curColor: cv.tierColor, curBx: cv.bx, curBy: cv.by,
          // Localizar na Pokédex: abre a Pokédex já com o modal desta carta
          findInDex: () => {
            try { sessionStorage.setItem('put.openDex', JSON.stringify({ id: current.id, rarity: current.rarity })); } catch (e) { /* sem storage: só abre a Pokédex */ }
            window.location.hash = '#pokedex';
          }
        };
      } else {
        cur.emptyLabel = (picking + 1) + 'ª posição vazia';
      }
      collection = POOL.filter((k) => pickTier === 0 || tierOf(k) === pickTier).map((k) => {
        const d = BY_ID[k.id];
        const c = d[4][k.rarity];
        return Object.assign(cardVals(d, k.rarity, { label: '' }), {
          opacity: 1,
          aria: shinyName(d) + ' ' + RARITIES[k.rarity].name + ', OVR ' + c[4],
          pick: () => {
            const next = team.slice(); next[picking] = k;
            this.commit({ team: next, picking: null });
          }
        });
      });
    }

    // Ações rápidas. Maior OVR: as 6 cartas mais fortes (a coleção já vem ordenada por OVR, com 1 carta por espécie)
    const best = COLLECTION.slice(0, 6);
    const isBest = members.length === best.length && best.every((k) => members.some((m) => m.id === k.id));
    const covered = coverage.filter((t) => t.hit).length;
    return {
      filledLabel: members.length + '/6 Pokémon',
      teamOvr, teamColor: members.length ? TIERS[teamTier].color : '#3A3F4C', teamClip: teamShape.clip, teamPad: teamShape.pad * 1.7,
      slots,
      coverage, coverageLabel: covered + '/' + TYPE_KEYS.length + ' tipos',
      weak, hasWeak: weak.length > 0, noWeak: weak.length === 0,
      clearTeam: () => this.commit({ team: defaultTeam() }), clearTeamOff: !members.length,
      bestTeam: () => this.commit({ team: defaultTeam().map((x, p) => best[p] || null) }), bestTeamOff: isBest,
      picking: picking !== null, collection, gridKey: [picking, pickTier, pickType].join(':'), ...cur,
      closePicker: () => this.setState({ picking: null }),
      // Filtro de classe (nível da carta, como na Pokédex); só aparecem classes que você tem
      tierChips: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ n, count: n === 0 ? POOL.length : POOL.filter((k) => tierOf(k) === n).length }))
        .filter((c) => c.n === 0 || c.n === pickTier || c.count > 0)
        .map((c) => {
          const active = c.n === pickTier;
          return {
            label: (c.n === 0 ? 'Todas' : TIERS[c.n].name) + ' · ' + c.count,
            color: c.n === 0 ? '#A4A9B6' : TIERS[c.n].color, clip: c.n === 0 ? 'none' : SHAPES[c.n].clip,
            active: active ? 'true' : 'false', bg: active ? '#2E3340' : 'transparent', border: active ? (c.n === 0 ? '#A4A9B6' : TIERS[c.n].color) : '#2E3340',
            pick: () => { this.setState({ pickTier: c.n }); savePickFilter({ tier: c.n }); }
          };
        }),
      // tipos que você tem na coleção (contados dentro da classe escolhida); os da carta atual na frente
      typeChips: [''].concat(curTypes, TYPE_KEYS.filter((t) => !curTypes.includes(t)))
        .map((t) => ({ t, count: AVAIL.filter((k) => (pickTier === 0 || tierOf(k) === pickTier) && (!t || typesOf(k).includes(t))).length, has: !t || AVAIL.some((k) => typesOf(k).includes(t)) }))
        .filter((c) => c.has)
        .map((c) => {
          const active = c.t === pickType;
          const name = c.t ? TYPE_INFO[c.t][0] : 'Todos os tipos';
          return {
            name, label: c.t ? '' : 'Todos', hasIcon: !!c.t, icon: c.t ? TYPE_ICONS[c.t] : '',
            filter: c.count ? 'none' : 'grayscale(1) opacity(0.5)',
            aria: name + ', ' + c.count + (c.count === 1 ? ' carta' : ' cartas') + (curTypes.includes(c.t) ? ', tipo da carta atual' : ''),
            active: active ? 'true' : 'false', bg: active ? '#2E3340' : 'transparent',
            border: active ? (c.t ? TYPE_INFO[c.t][1] : '#A4A9B6') : curTypes.includes(c.t) ? '#3A3F4C' : '#2E3340',
            pick: () => { this.setState({ pickType: c.t }); savePickFilter({ type: c.t }); }
          };
        }),
      goldLabel: fmtGold(gold), goldAria: 'Moedas: ' + fmtGold(gold),
    };
  }
}
installAchToasts(Component);


Component.prototype.render = function () {
  const v = this.renderVals() || {};
  return (<><style>{CSS + SHINY_CSS}</style><div style={S("width: 390px; height: 844px; position: relative; overflow: hidden; background: #12141A; color: #F2F3F5; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column")}><AchToast v={v} /><header style={S("padding: 20px 20px 12px; display: flex; align-items: center; justify-content: space-between")}><div style={S("display: flex; flex-direction: column; gap: 2px")}><h1 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 700; letter-spacing: -0.5px")}>{"Meu Time"}</h1><span style={S("font-size: 13px; color: #A4A9B6")}>{v.filledLabel}</span></div><div style={S("display: flex; align-items: center; gap: 12px")}><span role="img" aria-label={"OVR do time " + String(v.teamOvr ?? "")} style={S("position: relative; width: 56px; height: 56px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(v.teamColor ?? "") + "; clip-path: " + String(v.teamClip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(v.teamPad ?? "") + "px; color: #12141A; font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700; line-height: 1; letter-spacing: -0.5px")}>{v.teamOvr}</span></span></div></header><main className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding: 0 16px 16px; display: flex; flex-direction: column; gap: 16px")}><section aria-label="Time, em ordem de entrada na batalha" style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{(v.slots || []).map((s, __i3) => (<React.Fragment key={__i3}><button type="button" data-slot={String(s.idx ?? "")} onPointerDown={s.pointerDown} onClick={s.open} aria-label={String(s.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; z-index: " + String(s.z ?? "") + "; width: 100%; border: 2px " + String(s.borderStyle ?? "") + " " + String(s.tierColor ?? "") + "; background: " + String(s.bg ?? "") + "; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; transform: " + String(s.transform ?? "") + "; box-shadow: " + String(s.shadow ?? "") + "; pointer-events: " + String(s.pe ?? "") + "; transition: " + String(s.transition ?? ""))}>{s.filled ? (<><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(s.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(s.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={s.fxR} tier={s.fxTier} owned={s.fxOwned} /><span className={String(s.shineCls ?? "")} aria-hidden="true"></span><span className={String(s.glowCls ?? "")} aria-hidden="true"></span><span className={String(s.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(s.tierColor ?? "") + "; clip-path: " + String(s.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(s.padB ?? "") + "px; color: " + String(s.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{s.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{s.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className={"spr" + (s.sprCls || "")} aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(s.bx ?? "") + "px " + String(s.by ?? "") + "px; filter: " + String(s.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{s.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(s.type1Icon ?? "")} width="14" height="14" alt={String(s.type1Name ?? "")} title={String(s.type1Name ?? "")} style={S("display: block; filter: " + String(s.iconFilter ?? ""))} />{s.hasType2 ? (<><img src={String(s.type2Icon ?? "")} width="14" height="14" alt={String(s.type2Name ?? "")} title={String(s.type2Name ?? "")} style={S("display: block; filter: " + String(s.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(s.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{s.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(s.tierColor ?? "") + "; clip-path: " + String(s.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{s.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{s.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{s.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{s.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{s.spe}</span></span></span></span></>) : null}{s.empty ? (<><span style={S("position: absolute; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{s.label}</span><span style={S("position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; color: #A4A9B6; pointer-events: none")}><span aria-hidden="true" style={S("font-size: 30px; line-height: 1")}>{"+"}</span><span style={S("font-size: 12px")}>{"Escolher carta"}</span></span></>) : null}</button></React.Fragment>))}</section><section aria-label="Ações rápidas" style={S("display: flex; flex-direction: column; gap: 8px")}><span style={S("font-size: 14px; font-weight: 600")}>{"Ações rápidas"}</span><div style={S("display: flex; flex-wrap: wrap; gap: 8px")}><button type="button" onClick={v.clearTeam} disabled={v.clearTeamOff} style={S("height: 32px; padding: 0 12px; border-radius: 16px; border: 1px solid #2E3340; background: " + (v.clearTeamOff ? "transparent" : "#1C1F27") + "; color: " + (v.clearTeamOff ? "#6B7180" : "#F2F3F5") + "; font-size: 12px; font-weight: 600; white-space: nowrap; cursor: " + (v.clearTeamOff ? "default" : "pointer"))}>{"Esvaziar time"}</button><button type="button" onClick={v.bestTeam} disabled={v.bestTeamOff} style={S("height: 32px; padding: 0 12px; border-radius: 16px; border: 1px solid #2E3340; background: " + (v.bestTeamOff ? "transparent" : "#1C1F27") + "; color: " + (v.bestTeamOff ? "#6B7180" : "#F2F3F5") + "; font-size: 12px; font-weight: 600; white-space: nowrap; cursor: " + (v.bestTeamOff ? "default" : "pointer"))}>{"Maior OVR"}</button></div></section><section aria-label="Cobertura de tipos" style={S("display: flex; flex-direction: column; gap: 8px")}><div style={S("display: flex; justify-content: space-between; align-items: baseline")}><span style={S("font-size: 14px; font-weight: 600")}>{"Cobertura"}</span><span style={S("font-size: 12px; color: #A4A9B6")}>{v.coverageLabel}</span></div><span style={S("font-size: 12px; color: #A4A9B6; line-height: 16px")}>{"Tipos que algum Pokémon do time acerta com ×2 ou mais"}</span><div style={S("display: flex; flex-wrap: wrap; gap: 6px")}>{(v.coverage || []).map((t, __i4) => (<React.Fragment key={__i4}><span style={S("height: 28px; padding: 0 10px 0 4px; border-radius: 14px; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; background: " + String(t.bg ?? "") + "; color: " + String(t.fg ?? "") + "; border: 1px solid " + String(t.border ?? ""))}><img src={String(t.icon ?? "")} width="20" height="20" alt="" style={S("filter: " + String(t.iconFilter ?? ""))} />{t.name}</span></React.Fragment>))}</div></section><section aria-label="Fraquezas" style={S("display: flex; flex-direction: column; gap: 8px")}><span style={S("font-size: 14px; font-weight: 600")}>{"Fraquezas"}</span><span style={S("font-size: 12px; color: #A4A9B6; line-height: 16px")}>{"Tipos que acertam 2 ou mais Pokémon do time com ×2 ou mais"}</span>{v.hasWeak ? (<><div style={S("display: flex; flex-wrap: wrap; gap: 6px")}>{(v.weak || []).map((t, __i5) => (<React.Fragment key={__i5}><span style={S("height: 28px; padding: 0 10px 0 4px; border-radius: 14px; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; background: #1C1F27; color: #F2F3F5; border: 1px solid #2E3340")}><img src={String(t.icon ?? "")} width="20" height="20" alt="" />{t.name}<span style={S("color: #A4A9B6")}>{"×"}{t.count}</span></span></React.Fragment>))}</div></>) : null}{v.noWeak ? (<><span style={S("font-size: 13px; color: #C3C8D4")}>{"Nenhum tipo acerta mais de 1 Pokémon do time."}</span></>) : null}</section></main><nav aria-label="Navegação principal" style={S("height: 72px; flex-shrink: 0; border-top: 1px solid #262A35; background: #15171E; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr))")}><a href="#time" aria-current="page" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #FFD45C; font-weight: 600")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"></rect><rect x="14" y="4" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>{"Meu Time"}</a><a href="#batalhar" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path></svg>{"Batalhar"}</a><a href="#pacote" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"></rect><path d="M9 7V5a3 3 0 0 1 6 0v2"></path></svg>{"Loja"}</a><a href="#pokedex" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6"></path><path d="M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg>{"Pokédex"}</a><a href="#perfil" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>{"Perfil"}</a></nav>{v.picking ? (<><div className="sheet-bg" style={S("position: absolute; z-index: 20; inset: 0; background: rgba(5, 6, 9, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><button type="button" onClick={v.closePicker} aria-label="Fechar" style={S("flex: 1; min-height: 80px; border: 0; background: transparent; cursor: pointer")}></button><section aria-label="Escolher carta" style={S("height: 640px; background: #1C1F27; border-radius: 20px 20px 0 0; padding: 18px 16px 0; display: flex; flex-direction: column; gap: 12px; border-top: 3px solid " + (v.hasCurrent && v.curColor || "#FFD45C"))}><div style={S("display: flex; align-items: center; gap: 12px")}>{v.hasCurrent ? (<><span aria-hidden="true" style={S("position: relative; width: 56px; height: 56px; flex-shrink: 0; border-radius: 12px; overflow: hidden; background: #12141A; border: 2px solid " + String(v.curColor ?? ""))}><span className={"spr" + (v.curSprCls || "")} style={S("position: absolute; left: -12px; top: -12px; width: 80px; height: 80px; transform: scale(0.7); background-position: " + String(v.curBx ?? "") + "px " + String(v.curBy ?? "") + "px")}></span></span><div style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px")}><h2 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{v.curName}</h2><span style={S("font-size: 12px; color: #A4A9B6")}>{v.curRarity}{" · OVR "}{v.curOvr}</span></div><button type="button" onClick={v.findInDex} aria-label={"Localizar " + String(v.curName ?? "") + " na Pokédex"} title="Localizar na Pokédex" style={S("height: 30px; flex-shrink: 0; padding: 0 10px; border-radius: 15px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; font-size: 11px; font-weight: 600; display: flex; align-items: center; gap: 5px; cursor: pointer")}><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>{"Pokédex"}</button></>) : null}{v.noCurrent ? (<><h2 style={S("flex: 1; margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{v.emptyLabel}</h2></>) : null}<button type="button" onClick={v.closePicker} aria-label="Fechar" style={S("width: 36px; height: 36px; flex-shrink: 0; border-radius: 18px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; cursor: pointer; font-size: 18px")}>{"×"}</button></div><span style={S("font-size: 12px; color: #A4A9B6")}>{v.hasCurrent ? "Para alterar para:" : "Escolha um Pokémon:"}</span><div role="group" aria-label="Filtrar por classe" style={S("display: flex; flex-wrap: wrap; gap: 6px; flex-shrink: 0")}>{(v.tierChips || []).map((chip, __i5) => (<React.Fragment key={__i5}><button type="button" onClick={chip.pick} aria-pressed={String(chip.active ?? "")} style={S("flex-shrink: 0; height: 32px; padding: 0 12px; border-radius: 16px; border: 1px solid " + String(chip.border ?? "") + "; background: " + String(chip.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; cursor: pointer")}><span aria-hidden="true" style={S("width: 11px; height: 11px; flex-shrink: 0; background: " + String(chip.color ?? "") + "; clip-path: " + String(chip.clip ?? ""))}></span>{chip.label}{" "}</button></React.Fragment>))}</div><div role="group" aria-label="Filtrar por tipo" style={S("display: flex; flex-wrap: wrap; gap: 6px; flex-shrink: 0")}>{(v.typeChips || []).map((tc, __i5) => (<React.Fragment key={__i5}><button type="button" onClick={tc.pick} aria-pressed={String(tc.active ?? "")} aria-label={String(tc.aria ?? "")} title={String(tc.name ?? "")} style={S("flex-shrink: 0; height: 32px; min-width: 36px; padding: 0 8px; box-sizing: border-box; border-radius: 16px; border: 1px solid " + String(tc.border ?? "") + "; background: " + String(tc.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer")}>{tc.hasIcon ? (<><img src={String(tc.icon ?? "")} width="18" height="18" alt="" style={S("display: block; filter: " + String(tc.filter ?? ""))} /></>) : null}{tc.label}</button></React.Fragment>))}</div><div className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding-bottom: 16px")}><PagedGrid key={v.gridKey} items={v.collection || []}>{(c, __i6) => (<React.Fragment key={__i6}><button type="button" onClick={c.pick} aria-label={String(c.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; width: 100%; border: 2px solid " + String(c.tierColor ?? "") + "; cursor: pointer; opacity: " + String(c.opacity ?? ""))}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={c.fxR} tier={c.fxTier} owned={c.fxOwned} /><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span><span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className={"spr" + (c.sprCls || "")} aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span></button></React.Fragment>)}</PagedGrid></div></section></div></>) : null}</div></>);
};

export default Component;
