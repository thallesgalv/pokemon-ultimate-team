// Regras de carta do GAME_DESIGN.md (seções 4.2 a 4.5).
// Funções puras: no futuro migram para packages/engine.
//
// Fluxo de uma carta:
//   stats base → ranking entre todas as espécies → stats da comum (10–85)
//   → ±1 em todos os stats até a comum cair no nível mínimo da espécie (minimum-tier.json)
//   → + pontos da raridade (máx. 99) → OVR (média ponderada) → nível (faixa de OVR)

const STATS = ["hp", "atk", "def", "spe"];
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/**
 * Converte os stats base nos 4 valores da carta (seção 4.4, passo 1).
 * Gen 1 (stat Special único): ATK = maior entre Attack e Special; DEF = média de Defense e Special.
 * Gen 2+ (Special dividido): ATK = maior entre Attack e Sp. Atk; DEF = média de Defense e Sp. Def.
 */
export function cardBaseStats(base) {
  const spAtk = base.special ?? base.spAtk;
  const spDef = base.special ?? base.spDef;
  return {
    hp: base.hp,
    atk: Math.max(base.attack, spAtk),
    def: (base.defense + spDef) / 2,
    spe: base.speed,
  };
}

/**
 * Stats da versão comum de todas as espécies, pelo ranking (seção 4.4, passo 2). Em cada stat, a
 * posição da espécie no ranking vira um número entre `statScale.min` (último) e `statScale.max` (1º):
 *   percentil = espécies com valor menor / (total − 1)      (empates ficam iguais)
 *   stat      = round(min + (max − min) × percentil)
 * Depois, `tierShift` (ajuste pelo nível mínimo) e `statOverrides` (ajuste manual). Devolve um Map id → stats.
 */
export function commonStats(species, balance) {
  const { min, max } = balance.ratings.statScale;
  const n = species.length;
  const sorted = Object.fromEntries(
    STATS.map((k) => [k, species.map((s) => s.cardBase[k]).sort((a, b) => a - b)]),
  );
  const below = (k, v) => {
    const arr = sorted[k];
    let lo = 0;
    let hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < v) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const out = new Map();
  for (const s of species) {
    let stats = Object.fromEntries(
      STATS.map((k) => [k, Math.round(min + ((max - min) * below(k, s.cardBase[k])) / (n - 1))]),
    );
    if (s.minimumTier) stats = fitToTier(stats, s.minimumTier, balance).stats;
    Object.assign(stats, balance.statOverrides?.[String(s.id)] ?? {});
    out.set(s.id, stats);
  }
  return out;
}

/** Faixa de OVR de um nível: [ovrMin, ovrMin do próximo − 1] (o último vai até 99). */
export function tierRange(tierId, balance) {
  const i = balance.tiers.findIndex((t) => t.id === tierId);
  const next = balance.tiers[i + 1];
  return { min: balance.tiers[i].ovrMin, max: next ? next.ovrMin - 1 : 99 };
}

/**
 * Leva a carta comum para dentro do nível desejado somando (ou tirando) 1 de cada um dos 4 stats
 * por vez, até o OVR cair na faixa do nível. Como todos os stats andam juntos, a "identidade" da
 * espécie (onde ela é forte e onde é fraca) fica igual. Devolve os stats e quantos pontos andou.
 */
export function fitToTier(stats, tierId, balance) {
  const { min, max } = tierRange(tierId, balance);
  const cap = balance.ratings.statMax;
  let cur = { ...stats };
  let shift = 0;
  for (let guard = 0; guard < 200; guard++) {
    const ovr = overall(cur, balance);
    const dir = ovr < min ? 1 : ovr > max ? -1 : 0;
    if (!dir) break;
    const next = Object.fromEntries(STATS.map((k) => [k, clamp(cur[k] + dir, 1, cap)]));
    if (STATS.every((k) => next[k] === cur[k])) break; // travou no teto/piso
    cur = next;
    shift += dir;
  }
  return { stats: cur, shift };
}

/** Média ponderada dos 4 stats = OVR (seção 4.5). */
export function overall(stats, balance) {
  const w = balance.ratings.weights;
  return Math.round(w.hp * stats.hp + w.atk * stats.atk + w.def * stats.def + w.spe * stats.spe);
}

/** Nível da carta pelo OVR (seção 4.2): o último nível cujo `ovrMin` o OVR alcança. */
export function tierOfOvr(ovr, balance) {
  let tier = balance.tiers[0].id;
  for (const t of balance.tiers) if (ovr >= t.ovrMin) tier = t.id;
  return tier;
}

/**
 * A carta de uma espécie numa raridade (seções 4.3 a 4.5). `species.stats` = stats da comum.
 * Cada degrau de raridade soma `rarity.bonus` (10) em cada stat; se a carta do degrau anterior já
 * está no nível `rarityTopTier.tier` (Diamante) ou acima, o degrau soma só `rarityTopTier.bonus` (5).
 */
export function cardFor(species, rarityKey, balance) {
  const idx = balance.rarities.findIndex((r) => r.key === rarityKey);
  if (idx < 0) throw new Error(`Raridade desconhecida: ${rarityKey}`);
  const top = balance.rarityTopTier;
  let stats = { ...species.stats };
  let ovr = overall(stats, balance);
  for (let i = 1; i <= idx; i++) {
    const step = top && tierOfOvr(ovr, balance) >= top.tier ? top.bonus : balance.rarities[i].bonus;
    stats = Object.fromEntries(STATS.map((k) => [k, clamp(stats[k] + step, 1, balance.ratings.statMax)]));
    ovr = overall(stats, balance);
  }
  return { stats, ovr, tier: tierOfOvr(ovr, balance) };
}

/**
 * Classe de cada espécie (seção 4.2): o grupo dela nos pacotes. É o nível mínimo da espécie
 * (o nível da carta comum). `classOverrides` força a classe de uma espécie.
 * Devolve um Map id → classe (1–8).
 */
export function assignClasses(species, balance) {
  const out = new Map();
  for (const s of species) out.set(s.id, s.minimumTier ?? cardFor(s, "common", balance).tier);
  for (const [id, cls] of Object.entries(balance.classOverrides ?? {})) out.set(Number(id), cls);
  return out;
}
