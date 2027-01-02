// Monta os adversários das copas: um treinador por rodada, com time no OVR alvo.
import { BY_ID } from './by-id.js';
import { seeded } from './battle.js';
import { CUPS, PHASES, PHASE_OFFSET, entrants, classPool, classGap, spotlightFor } from './league.js';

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
export function buildCupTrainers(cup, ci, runSeed) {
  const rs = (runSeed || 0) * 2654435761;
  const used = [];
  return PHASES.map((p, phase) => {
    const target = cup.target + PHASE_OFFSET[phase];
    const rnd = seeded(rs + ci * 7919 + phase * 104729 + 17);
    const gap = (c) => classGap(c, cup.cap, target);
    const ranked = entrants(cup).slice().sort((x, y) => gap(x) - gap(y));
    const unused = ranked.filter((c) => !used.includes(c.id));
    const exact = unused.filter((c) => gap(c) === 0);
    // nenhuma chega: sorteia entre as que ficam mais perto (até 2 pontos da melhor)
    const near = unused.length ? unused : ranked;
    const list = exact.length ? exact : near.filter((c) => gap(c) <= gap(near[0]) + 2);
    // vaga reservada, de vez em quando, para quem só cabe nas primeiras fases desta copa
    const chance = (cup.spotlight || [])[phase] || 0;
    const rare = chance && rnd() < chance ? spotlightFor(cup, phase).filter((c) => !used.includes(c.id)) : [];
    const from = rare.length ? rare : list;
    const cls = from[Math.floor(rnd() * from.length)];
    used.push(cls.id);
    return makeTrainer(cls, target + (cup.foeUp || 0), { cap: cup.cap, seed: rs + ci * 1000 + phase * 31 + 7, name: NAMES[(ci * 8 + phase * 3 + (runSeed || 0)) % NAMES.length] });
  });
}

export function newRunSeed() { return 1 + Math.floor(Math.random() * 999983); }
// Cada campanha tem a sua seed: ao começar um torneio novo, os 8 adversários são outros.
// cups.next[ci] = seed da próxima campanha daquela copa (a lista mostrada antes de entrar é a que você vai enfrentar).
const TRAINER_CACHE = {};
export function trainersFor(ci, runSeed) {
  const key = ci + ':' + (runSeed || 0);
  return TRAINER_CACHE[key] || (TRAINER_CACHE[key] = buildCupTrainers(CUPS[ci], ci, runSeed || 0));
}
