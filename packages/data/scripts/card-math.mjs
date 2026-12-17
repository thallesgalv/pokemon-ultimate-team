// Regras de carta do GAME_DESIGN.md (seções 4.2 a 4.5).
// Funções puras: no futuro migram para packages/engine.
//
// Fluxo de uma carta:
//   stats da Gen 1 → ranking entre as 151 espécies → stats da comum (10–85)
//   → + pontos da raridade (máx. 99) → OVR (média ponderada) → nível (faixa de 10)

const STATS = ["hp", "atk", "def", "spe"];
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/** Converte os stats da Gen 1 nos 4 valores base da carta (seção 4.4, passo 1). */
export function cardBaseStats(gen1) {
  return {
    hp: gen1.hp,
    atk: Math.max(gen1.attack, gen1.special),
    def: (gen1.defense + gen1.special) / 2,
    spe: gen1.speed,
  };
}

/**
 * Stats da versão comum de todas as espécies (seção 4.4, passo 2). Em cada stat, a posição
 * da espécie no ranking vira um número entre `statScale.min` (último) e `statScale.max` (1º):
 *   percentil = espécies com valor menor / (total − 1)      (empates ficam iguais)
 *   stat      = round(min + (max − min) × percentil)
 * `statOverrides` (ajuste manual) troca o stat calculado. Devolve um Map id → stats.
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
    const stats = Object.fromEntries(
      STATS.map((k) => [k, Math.round(min + ((max - min) * below(k, s.cardBase[k])) / (n - 1))]),
    );
    Object.assign(stats, balance.statOverrides?.[String(s.id)] ?? {});
    out.set(s.id, stats);
  }
  return out;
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

/** A carta de uma espécie numa raridade (seções 4.3 a 4.5). `species.stats` = stats da comum. */
export function cardFor(species, rarityKey, balance) {
  const rarity = balance.rarities.find((r) => r.key === rarityKey);
  if (!rarity) throw new Error(`Raridade desconhecida: ${rarityKey}`);
  const stats = Object.fromEntries(
    STATS.map((k) => [k, clamp(species.stats[k] + rarity.bonus, 1, balance.ratings.statMax)]),
  );
  const ovr = overall(stats, balance);
  return { stats, ovr, tier: tierOfOvr(ovr, balance) };
}

/**
 * Classe de cada espécie (seção 4.2): o grupo dela nos pacotes. As espécies são ordenadas
 * pelo OVR da carta comum, e cada classe recebe `classCount` delas, da mais fraca para a
 * mais forte. Não é o nível da carta: o nível sai do OVR e muda com a raridade.
 * Devolve um Map id → classe (1–8). `classOverrides` força a classe de uma espécie.
 */
export function assignClasses(species, balance) {
  const ranked = species
    .map((s) => ({ s, ovr: cardFor(s, "common", balance).ovr }))
    .sort((a, b) => a.ovr - b.ovr || a.s.id - b.s.id);
  const counts = balance.tiers.map((t) => t.classCount);
  const total = counts.reduce((a, b) => a + b, 0);
  if (total !== ranked.length) {
    throw new Error(`classCount soma ${total}, mas há ${ranked.length} espécies`);
  }
  const out = new Map();
  let i = 0;
  counts.forEach((n, t) => {
    for (let k = 0; k < n; k++) out.set(ranked[i++].s.id, t + 1);
  });
  for (const [id, cls] of Object.entries(balance.classOverrides ?? {})) out.set(Number(id), cls);
  return out;
}
