// Gerado a partir de Main.dc.html (protótipo). Lógica original preservada.
/* eslint-disable */
import React from 'react';
import { DCLogic, S } from '../dc.js';
import { DATA } from '../species-data.js';
import { SHINY_CSS, shinyName, shinyCls, hasShiny, isShiny, setShiny } from '../shiny.js';
import { CardFx } from '../cardfx.jsx';
import { PagedGrid } from '../PagedGrid.jsx';
import { DexSearch } from '../DexSearch.jsx';
import { BY_ID, COLS, RARITIES, BALLS, TIERS, SHAPES, cardVals, fmtGold } from '../cards.js';
import { onSaveChange, rarityOf, essenceFor, upgradeCost, savedEssence, upgradeCard } from '../save.js';
import { installAchToasts } from '../ach-toast.js';
import { AchToast } from '../AchToast.jsx';

const CSS = "\n.card-shine{position:absolute;inset:0;border-radius:4px;pointer-events:none;z-index:5;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 47%,rgba(255,229,138,.25) 52%,transparent 64%);background-size:250% 100%;background-repeat:no-repeat;mix-blend-mode:screen;animation:card-shine 2.8s ease-in-out infinite}@keyframes card-shine{from{background-position:130% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion: reduce){.card-shine{animation:none;background-position:50% 0;opacity:.5}}\nbody{margin:0;background:#0B0D12}\na{color:#A4A9B6}a:hover{color:#F2F3F5}\n.spr{background-image:url(assets/sprites.png?v=254);background-size:1040px 8000px;background-repeat:no-repeat;image-rendering:pixelated}\n.spr-lg{background-image:url(assets/sprites.png?v=254);background-size:1560px 12000px;background-repeat:no-repeat;image-rendering:pixelated}\n.scroll::-webkit-scrollbar{display:none}\nbutton{font-family:inherit}\n.frame-rare,.frame-leg{position:absolute;box-sizing:border-box;border-radius:7px;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.frame-rare::before,.frame-leg::before{content:'';position:absolute;left:50%;top:50%;width:440px;height:440px;margin:-220px 0 0 -220px;animation:frame-spin linear infinite}\n/* rara: contorno prateado com dois feixes brancos largos dando a volta */\n.frame-rare{inset:-3px;padding:4px}\n.frame-rare::before{background:conic-gradient(#8C96AA 0deg,#8C96AA 95deg,#fff 150deg,#DDE6FF 175deg,#8C96AA 215deg,#8C96AA 275deg,#fff 330deg,#DDE6FF 355deg,#8C96AA 360deg);animation-duration:1.4s}\n/* lendária: arco-íris dourado girando + glow pulsando por fora */\n.frame-leg{inset:-4px;padding:4px}\n.frame-leg::before{background:conic-gradient(#FFD45C,#FF8A3D,#FFF3B0,#B57EDC,#7EE2FF,#FFF3B0,#FFD45C);animation-duration:1.8s}\n.glow-leg{position:absolute;inset:-4px;border-radius:8px;pointer-events:none;animation:leg-glow 1.2s ease-in-out infinite alternate}\n@keyframes frame-spin{to{transform:rotate(360deg)}}\n@keyframes leg-glow{from{box-shadow:0 0 8px 2px rgba(255,212,92,.45)}to{box-shadow:0 0 26px 8px rgba(255,212,92,.9)}}\n.ach-toast{animation:ach-in .55s cubic-bezier(.2,1.35,.4,1) both}@keyframes ach-in{from{transform:translateY(-140%) scale(.92);opacity:0}to{transform:none;opacity:1}}.ach-toast>svg{animation:ach-cup .6s .3s cubic-bezier(.2,1.4,.4,1) both}@keyframes ach-cup{0%{transform:scale(0) rotate(-35deg)}70%{transform:scale(1.25) rotate(10deg)}100%{transform:none}}.ach-toast.ach-out{animation:ach-out .35s ease-in both}@keyframes ach-out{from{transform:none;opacity:1}to{transform:translateY(-140%) scale(.95);opacity:0}}@media (prefers-reduced-motion: reduce){.ach-toast,.ach-toast>svg,.ach-toast.ach-out{animation:none}}\n";
const TYPES = { normal: 'Normal', fire: 'Fogo', water: 'Água', grass: 'Grama', electric: 'Elétrico', ice: 'Gelo', fighting: 'Lutador', poison: 'Venenoso', ground: 'Terra', flying: 'Voador', psychic: 'Psíquico', bug: 'Inseto', rock: 'Pedra', ghost: 'Fantasma', dragon: 'Dragão', dark: 'Sombrio', steel: 'Aço' };

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { own: 'have', rarity: -1, peek: null, tier: 0, type: '', sort: 'dex', selected: null, rev: 0, asking: false, toast: '' };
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
    const { rarity, tier, type, sort, selected } = this.state; // rarity: filtro (−1 = todas)
    // cada espécie aparece uma vez, na raridade da sua carta (a que você não tem aparece como comum)
    const vr = (d) => Math.max(0, rarityOf(d));
    const R = RARITIES[Math.max(0, rarity)];
    const owned = DATA.filter((d) => rarityOf(d) >= 0).length;
    // tipo escolhido na busca: vale junto com os outros filtros, e as contagens deles já são só desse tipo
    const pool = type ? DATA.filter((d) => d[2].split('/').includes(type)) : DATA;

    const rarityTabs = [{ name: 'Todas', ball: '', color: '#A4A9B6', i: -1 }].concat(RARITIES.map((r, i) => ({ name: r.name, ball: BALLS[i], color: r.color, i })))
      .map((r) => {
        const active = r.i === rarity;
        return {
          name: r.name,
          ball: r.ball, hasBall: !!r.ball,
          count: r.i < 0 ? pool.filter((d) => rarityOf(d) >= 0).length : pool.filter((d) => rarityOf(d) === r.i).length,
          active: active ? 'true' : 'false',
          bg: active ? r.color + '26' : '#1C1F27',
          border: active ? r.color : '#2E3340',
          fg: active ? r.color : '#F2F3F5',
          pick: () => this.setState({ rarity: r.i, tier: 0, own: r.i >= 0 ? 'have' : this.state.own, selected: null })
        };
      });

    // filtro de raridade: só as cartas que você tem nessa raridade
    const byRarity = rarity < 0 ? pool : pool.filter((d) => rarityOf(d) === rarity);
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
      type,
      pickType: (t) => this.setState({ type: t }),
      pickDex: (id) => this.setState({ selected: id, peek: null, asking: false, toast: '' }),
      cards, gridKey: [own, rarity, tier, type, sort].join(':'),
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
  return (<><style>{CSS + SHINY_CSS}</style><div style={S("width: 390px; height: 844px; position: relative; overflow: hidden; background: #12141A; color: #F2F3F5; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column")}><AchToast v={v} /><header style={S("padding: 20px 20px 12px; display: flex; flex-direction: column; gap: 10px")}><div style={S("display: flex; align-items: center; justify-content: space-between")}><h1 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 700; letter-spacing: -0.5px")}>{"Pokédex"}</h1><DexSearch type={v.type} onType={v.pickType} onPick={v.pickDex} /></div><span style={S("font-size: 12px; color: #A4A9B6; margin-bottom: -4px")}>{v.ownedLabel}</span><div style={S("height: 6px; border-radius: 3px; background: #262A35; overflow: hidden")}><div style={S("height: 6px; width: " + String(v.ownedPct ?? "") + "%; background: " + String(v.rarityColor ?? "") + "; border-radius: 3px")}></div></div></header><nav aria-label="Raridade" style={S("padding: 0 16px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px")}>{(v.rarityTabs || []).map((tab, __i2) => (<React.Fragment key={__i2}><button type="button" onClick={tab.pick} aria-pressed={String(tab.active ?? "")} style={S("height: 52px; border-radius: 12px; border: 1px solid " + String(tab.border ?? "") + "; background: " + String(tab.bg ?? "") + "; color: " + String(tab.fg ?? "") + "; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; cursor: pointer; padding: 0")}><span style={S("font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 5px")}>{tab.hasBall ? (<img src={String(tab.ball ?? "")} width="14" height="14" alt="" style={S("flex-shrink: 0")} />) : null}{tab.name}</span><span style={S("font-size: 11px; opacity: 0.85")}>{tab.count}</span></button></React.Fragment>))}</nav><div className="scroll" style={S("padding: 12px 16px 4px; display: flex; gap: 6px; overflow-x: auto; flex-shrink: 0")}>{(v.tierChips || []).map((chip, __i2) => (<React.Fragment key={__i2}><button type="button" onClick={chip.pick} aria-pressed={String(chip.active ?? "")} style={S("flex-shrink: 0; height: 32px; padding: 0 12px; border-radius: 16px; border: 1px solid " + String(chip.border ?? "") + "; background: " + String(chip.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; cursor: pointer")}><span aria-hidden="true" style={S("width: 11px; height: 11px; flex-shrink: 0; background: " + String(chip.color ?? "") + "; clip-path: " + String(chip.clip ?? ""))}></span>{chip.label}{" "}</button></React.Fragment>))}</div><div style={S("padding: 8px 16px; display: flex; align-items: center; justify-content: space-between")}><div role="group" aria-label="Filtrar por posse" style={S("display: flex; gap: 4px; padding: 3px; border-radius: 10px; background: #1C1F27")}>{(v.ownTabs || []).map((o, __i3) => (<React.Fragment key={__i3}><button type="button" onClick={o.pick} aria-pressed={String(o.active ?? "")} style={S("height: 28px; padding: 0 9px; border-radius: 7px; border: 0; background: " + String(o.bg ?? "") + "; color: " + String(o.fg ?? "") + "; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap")}>{o.label}</button></React.Fragment>))}</div><button type="button" onClick={v.toggleSort} style={S("height: 32px; padding: 0 10px; border-radius: 8px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; font-size: 12px; cursor: pointer")}>{v.sortLabel}</button></div><main className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding: 0 16px 16px")}><PagedGrid key={v.gridKey} items={v.cards || []}>{(c, __i3) => (<React.Fragment key={__i3}><button type="button" onClick={c.open} aria-label={String(c.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; width: 100%; border: 2px solid " + String(c.tierColor ?? "") + "; cursor: pointer; opacity: " + String(c.opacity ?? ""))}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><CardFx r={c.fxR} tier={c.fxTier} owned={c.fxOwned} /><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span><span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className={"spr" + (c.sprCls || "")} aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span></button></React.Fragment>)}</PagedGrid></main><nav aria-label="Navegação principal" style={S("height: 72px; flex-shrink: 0; border-top: 1px solid #262A35; background: #15171E; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr))")}><a href="#time" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"></rect><rect x="14" y="4" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>{"Meu Time"}</a><a href="#batalhar" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path></svg>{"Batalhar"}</a><a href="#pacote" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"></rect><path d="M9 7V5a3 3 0 0 1 6 0v2"></path></svg>{"Loja"}</a><a href="#pokedex" aria-current="page" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #FFD45C; font-weight: 600")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6"></path><path d="M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg>{"Pokédex"}</a><a href="#perfil" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>{"Perfil"}</a></nav>{v.hasSelected ? (<><div className="sheet-bg" style={S("position: absolute; z-index: 20; inset: 0; background: rgba(5, 6, 9, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><button type="button" onClick={v.close} aria-label="Fechar detalhes" style={S("flex: 1; border: 0; background: transparent; cursor: pointer")}></button><section aria-label="Detalhes da carta" style={S("background: #1C1F27; border-radius: 20px 20px 0 0; padding: 20px 20px 24px; display: flex; flex-direction: column; gap: 16px; border-top: 3px solid " + String(v.sel.tierColor ?? ""))}><div style={S("display: flex; gap: 16px; align-items: center")}><span className={"spr-lg" + (v.sel.sprCls || "")} aria-hidden="true" style={S("width: 120px; height: 120px; border-radius: 12px; flex-shrink: 0; background-position: " + String(v.sel.bx ?? "") + "px " + String(v.sel.by ?? "") + "px; filter: " + String(v.sel.filter ?? "") + "; border: 2px solid " + String(v.sel.tierColor ?? ""))}></span><div style={S("display: flex; flex-direction: column; gap: 6px; min-width: 0")}><span style={S("font-size: 12px; color: #A4A9B6")}>{"#"}{v.sel.num}{" · "}{v.sel.types}</span><h2 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700")}>{v.sel.name}</h2><div style={S("display: flex; align-items: center; gap: 8px")}><span style={S("position: relative; width: 52px; height: 52px; flex-shrink: 0; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(v.sel.tierColor ?? "") + "; clip-path: " + String(v.sel.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(v.sel.padLg ?? "") + "px; color: " + String(v.sel.badgeFg ?? "") + "; font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; line-height: 1")}>{v.sel.ovr}</span></span><span style={S("font-size: 12px; line-height: 16px")}>{v.sel.tierName}<br /><span style={S("display: inline-flex; align-items: center; gap: 4px")}><img src={String(v.rarityBall ?? "")} width="12" height="12" alt="" style={S("flex-shrink: 0")} />{v.sel.rarityName}</span></span></div></div></div><div style={S("display: flex; flex-direction: column; gap: 8px")}>{(v.sel.stats || []).map((st, __i5) => (<React.Fragment key={__i5}><div style={S("display: grid; grid-template-columns: 36px 28px minmax(0, 1fr); align-items: center; gap: 8px")}><span style={S("font-size: 12px; color: #A4A9B6; font-weight: 600")}>{st.label}</span><span style={S("font-size: 14px; font-weight: 700; text-align: right")}>{st.value}</span><div style={S("height: 8px; border-radius: 4px; background: #262A35; overflow: hidden")}><div style={S("height: 8px; width: " + String(st.value ?? "") + "%; background: " + String(v.sel.tierColor ?? "") + "; border-radius: 4px")}></div></div></div></React.Fragment>))}</div><div style={S("display: flex; flex-direction: column; gap: 8px")}><span style={S("font-size: 12px; color: #A4A9B6")}>{"Raridades (toque para ver · ✓ = a sua)"}</span><div style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px")}>{(v.sel.ladder || []).map((l, __i6) => (<React.Fragment key={__i6}><button type="button" onClick={l.pick} aria-pressed={String(l.active ?? "")} style={S("border-radius: 10px; border: " + String(l.borderW ?? "") + "px solid " + String(l.border ?? "") + "; background: " + String(l.bg ?? "") + "; color: #F2F3F5; cursor: pointer; padding: 6px 4px; display: flex; flex-direction: column; align-items: center; gap: 2px")}><span style={S("font-size: 11px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px")}><img src={String(l.ball ?? "")} width="11" height="11" alt="" style={S("flex-shrink: 0")} />{l.rarity}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 700; color: " + String(l.tierColor ?? ""))}>{l.ovr}</span><span style={S("font-size: 10px; color: #A4A9B6; display: flex; align-items: center; gap: 4px")}><span aria-hidden="true" style={S("width: 9px; height: 9px; flex-shrink: 0; background: " + String(l.tierColor ?? "") + "; clip-path: " + String(l.clip ?? ""))}></span>{l.tier}</span></button></React.Fragment>))}</div></div>{v.sel.shinyShow ? (<button type="button" role="switch" aria-checked={v.sel.shinyOn} onClick={v.sel.shinyToggle} style={S("height: 44px; padding: 0 14px; border-radius: 12px; border: 1px solid " + (v.sel.shinyOn ? "#FFD45C" : "#2E3340") + "; background: #262A35; color: #F2F3F5; font-size: 14px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; cursor: pointer")}>{"Usar shiny"}<span aria-hidden="true" style={S("width: 40px; height: 24px; border-radius: 12px; padding: 3px; box-sizing: border-box; display: flex; transition: background 150ms; background: " + (v.sel.shinyOn ? "#FFD45C" : "#3A3F4C"))}><span style={S("width: 18px; height: 18px; border-radius: 9px; background: " + (v.sel.shinyOn ? "#12141A" : "#A4A9B6") + "; transition: transform 150ms; transform: translateX(" + (v.sel.shinyOn ? 16 : 0) + "px)")}></span></span></button>) : null}{v.sel.canScrap ? (<><div style={S("display: flex; flex-direction: column; gap: 8px; padding-top: 12px; border-top: 1px solid #262A35")}>{v.sel.notAsking ? (<><button type="button" onClick={v.sel.upgrade} aria-disabled={String(v.sel.upDisabled ?? "")} style={S("min-height: 48px; border-radius: 12px; border: 0; background: " + String(v.sel.upBg ?? "") + "; color: " + String(v.sel.upFg ?? "") + "; font-size: 15px; font-weight: 700; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; padding: 6px; cursor: " + String(v.sel.upCursor ?? ""))}><span style={S("display: flex; align-items: center; gap: 7px")}>{"Aprimorar carta por "}<span aria-hidden="true" style={S("width: 12px; height: 12px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span>{v.sel.upCost}</span><span style={S("font-size: 11px; font-weight: 500; opacity: 0.85")}>{v.sel.upNote}</span></button></>) : null}</div></>) : null}{v.sel.hasToast ? (<><span role="status" style={S("align-self: center; height: 32px; padding: 0 14px; border-radius: 16px; background: rgba(181,126,220,0.18); color: #E2C8F5; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 6px")}>{v.sel.toastEss ? (<><span aria-hidden="true" style={S("width: 10px; height: 10px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></>) : null}{v.sel.toast}</span></>) : null}</section></div></>) : null}</div></>);
};

export default Component;
