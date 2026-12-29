import { achList, ACH_LEVELS, BADGES } from './achievements.js';
import { loadSave, savedStats, ownedNow, savedGold, writeSave } from './save.js';
import { fmtGold, TYPE_NAMES } from './cards.js';

// Toast de conquista: todas as telas olham o save e avisam quando uma conquista nova fecha.
// Mesma lista da tela Conquistas (só nome, descrição, valor e meta). As já vistas ficam em save.achSeen.
// Mesma lista da tela Conquistas (src/achievements.js): aqui só nome, descrição, valor e meta.
export function achDefs() {
  const s = loadSave();
  const won = (s.cups && Array.isArray(s.cups.won)) ? s.cups.won : [];
  return achList({ st: savedStats(), own: (i, r) => ownedNow(s, i, r), won, gold: savedGold(), fmtGold, typeNames: TYPE_NAMES })
    .map((a) => [a[1], a[2], a[3], a[4], a[6]]);
}
// Próxima conquista que fechou e ainda não foi avisada (null = nenhuma). Só ela é marcada como vista: se várias fecham
// juntas e o jogador troca de tela, as outras seguem no save esperando a vez.
// Na primeira vez (ou depois de zerar) só registra as já feitas, sem avisar.
function nextAchievement() {
  const done = achDefs().filter((a) => a[2] >= a[3]);
  const seen = loadSave().achSeen;
  if (!Array.isArray(seen)) { writeSave({ achSeen: done.map((a) => a[0]) }); return null; }
  const a = done.find((d) => !seen.includes(d[0]));
  if (!a) return null;
  // cada conquista nova paga essência pela dificuldade (só as feitas daqui pra frente: a primeira olhada não paga)
  const reward = ACH_LEVELS[a[4] || 0].essence;
  writeSave({ achSeen: seen.concat(a[0]), essence: (loadSave().essence || 0) + reward });
  return { name: a[0], desc: a[1], reward };
}
// imagem da insígnia, se a conquista for a de um líder (o nome da conquista é o da insígnia)
function badgeSrc(name) {
  const id = Object.keys(BADGES).find((k) => BADGES[k] === name);
  return id ? 'assets/badges/' + id + '.png' : '';
}
// Aviso cortado logo no começo por uma troca de tela: a próxima tela mostra de novo.
const MIN_SHOWN = 1500;
let cut = null;
export function installAchToasts(C) {
  const p = C.prototype;
  const dm = p.componentDidMount, wu = p.componentWillUnmount, rv = p.renderVals;
  p.componentDidMount = function () {
    if (dm) dm.call(this);
    this.achPoll = setInterval(() => this.pollAch(), 800);
  };
  p.componentWillUnmount = function () {
    if (wu) wu.call(this);
    clearInterval(this.achPoll); clearTimeout(this.achHide);
    if (this.achShown && Date.now() - this.achAt < MIN_SHOWN) cut = this.achShown;
  };
  p.pollAch = function () {
    if (this.achShown || (this.achHold && this.achHold())) return; // um toast por vez; a tela pode segurar (ex.: batalha em andamento)
    const next = cut || nextAchievement();
    cut = null;
    if (!next) return;
    this.achShown = next;
    this.achAt = Date.now();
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
    return Object.assign(v, { achOn: !!a, achCls: this.achOut ? 'ach-toast ach-out' : 'ach-toast', achName: a ? a.name : '', achBadge: a ? badgeSrc(a.name) : '', achDesc: a ? a.desc : '', achReward: a ? '+' + a.reward : '', achRewardAria: a ? 'Ganhou ' + a.reward + ' de essência' : '' });
  };
}
