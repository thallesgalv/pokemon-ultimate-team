// Motor da batalha, sem tela: recebe os dois times ({ id, rarity }) e devolve o resultado e cada ataque.
// O sorteio vem de fora (rand), então a mesma semente dá sempre a mesma batalha.
import { BY_ID } from './by-id.js';
import { eff } from './types.js';

export function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// Motor de batalha (8.3 e 8.4): 1v1 em sequência, quem sobra continua com o HP que restou.
function fighter(k) {
  const d = BY_ID[k.id];
  const c = d[4][k.rarity];
  return { name: d[1], types: d[2].split('/'), hp: c[0], maxHp: c[0], atk: c[1], def: c[2], spe: c[3] };
}
// Registra cada ataque como um evento; a tela de batalha reproduz a lista (8.7).
export function simulate(mine, theirs, rand) {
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

// Vantagem de tipo de uma carta contra o time do adversário: para cada Pokémon dele, o melhor
// golpe seu (×2 = +1, ×0,5 = −1) menos o melhor golpe dele em você. Média por adversário.
export function matchupOf(k, foe) {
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
export const BAD_MATCHUP = -0.67; // abaixo disso: muita desvantagem (carimbo DESVANTAGEM na antessala)
