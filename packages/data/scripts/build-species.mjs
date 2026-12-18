// Gera packages/data/species.json com os 251 Pokémon de Kanto (Gen 1) e Johto (Gen 2).
//
// Fontes:
//   - PokéAPI (stats da geração de origem e tipos da Gen 2 via past_stats/past_types, evolução, nomes)
//   - minimum-tier.json (nível mínimo de cada espécie, da tierlist)
//   - PMDCollab SpriteCollab (sprites do Mystery Dungeon, CC BY-NC 4.0) como arte provisória
//
// Uso: node scripts/build-species.mjs [--refresh]
// As respostas ficam em .cache/ para não repetir as requisições.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildAppData } from "./build-app-data.mjs";
import { assignClasses, cardBaseStats, cardFor, commonStats, fitToTier, overall } from "./card-math.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = join(ROOT, ".cache");
const REFRESH = process.argv.includes("--refresh");
const TOTAL = 251;
const KANTO = 151; // espécies 1–151 são da Gen 1 (stat Special único); 152–251 da Gen 2

const POKEAPI = "https://pokeapi.co/api/v2";
const PMD_RAW = "https://raw.githubusercontent.com/PMDCollab/SpriteCollab/master";

const pad4 = (n) => String(n).padStart(4, "0");
const genNumber = (url) => Number(url.match(/generation\/(\d+)/)[1]);
const idFromUrl = (url) => Number(url.match(/\/(\d+)\/?$/)[1]);

async function cached(name, url, parse = "json") {
  const file = join(CACHE, name);
  if (!REFRESH && existsSync(file)) {
    const text = await readFile(file, "utf8");
    return parse === "json" ? JSON.parse(text) : text;
  }
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url);
    if (res.ok) {
      const text = await res.text();
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, text);
      return parse === "json" ? JSON.parse(text) : text;
    }
    if (attempt >= 3) throw new Error(`${res.status} em ${url}`);
    await new Promise((r) => setTimeout(r, 1000 * attempt));
  }
}

let headCache;
async function urlExists(url) {
  const file = join(CACHE, "pmd/heads.json");
  if (!headCache) {
    headCache = !REFRESH && existsSync(file) ? JSON.parse(await readFile(file, "utf8")) : {};
  }
  if (!(url in headCache)) {
    const res = await fetch(url, { method: "HEAD" });
    headCache[url] = res.ok;
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, JSON.stringify(headCache));
  }
  return headCache[url];
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: limit }, async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  });
  await Promise.all(workers);
  return out;
}

/**
 * Stats da geração de origem: para cada stat, o registro de past_stats mais antigo que o contém.
 * Gen 1 usa o stat Special único; Gen 2+ usa Sp. Atk e Sp. Def separados (sem "special").
 */
function baseStats(pokemon, generation) {
  const stats = Object.fromEntries(pokemon.stats.map((s) => [s.stat.name, s.base_stat]));
  const past = [...(pokemon.past_stats ?? [])].sort(
    (a, b) => genNumber(b.generation.url) - genNumber(a.generation.url),
  );
  // Do mais recente para o mais antigo: o mais antigo sobrescreve por último.
  for (const entry of past) {
    for (const s of entry.stats) stats[s.stat.name] = s.base_stat;
  }
  if (generation === 1) {
    if (stats.special == null) {
      console.warn(`  ! ${pokemon.name}: sem "special" da Gen 1, usando special-attack`);
      stats.special = stats["special-attack"];
    }
    return { hp: stats.hp, attack: stats.attack, defense: stats.defense, special: stats.special, speed: stats.speed };
  }
  return {
    hp: stats.hp,
    attack: stats.attack,
    defense: stats.defense,
    spAtk: stats["special-attack"],
    spDef: stats["special-defense"],
    speed: stats.speed,
  };
}

/**
 * Tipos da Gen 2 (o jogo tem Aço e Sombrio, mas não Fada): cada registro de past_types vale "até
 * aquela geração", então o primeiro registro da Gen 2 em diante; sem nenhum, os tipos atuais.
 * Ex.: Magnemite vira Elétrico/Aço; Clefairy continua Normal.
 */
function gen2Types(pokemon) {
  const past = [...(pokemon.past_types ?? [])]
    .sort((a, b) => genNumber(a.generation.url) - genNumber(b.generation.url))
    .filter((p) => genNumber(p.generation.url) >= 2);
  const source = past.length ? past[0].types : pokemon.types;
  return [...source].sort((a, b) => a.slot - b.slot).map((t) => t.type.name);
}

function parseCreditNames(text) {
  const map = new Map();
  for (const line of text.split("\n").slice(1)) {
    const [name, discord] = line.split("\t");
    if (!name) continue;
    map.set(name, name);
    if (discord) map.set(discord.trim(), name);
  }
  return map;
}

function creditList(credit, names) {
  if (!credit?.primary) return [];
  const ids = [credit.primary, ...(credit.secondary ?? [])];
  return [...new Set(ids.map((id) => names.get(id) ?? id))];
}

async function main() {
  const balance = JSON.parse(await readFile(join(ROOT, "balance.json"), "utf8"));
  const minimumTiers = JSON.parse(await readFile(join(ROOT, "minimum-tier.json"), "utf8")).tiers;
  const tierIdOf = (key) => {
    const t = balance.tiers.find((x) => x.key === key);
    if (!t) throw new Error(`minimum-tier.json: nível desconhecido "${key}"`);
    return t.id;
  };

  console.log("Baixando dados do SpriteCollab (PMD)…");
  const tracker = await cached("pmd/tracker.json", `${PMD_RAW}/tracker.json`);
  const creditNames = parseCreditNames(
    await cached("pmd/credit_names.txt", `${PMD_RAW}/credit_names.txt`, "text"),
  );

  console.log(`Baixando ${TOTAL} Pokémon da PokéAPI…`);
  const ids = Array.from({ length: TOTAL }, (_, i) => i + 1);
  const species = await mapLimit(ids, 8, async (id) => {
    const [pokemon, spec] = await Promise.all([
      cached(`pokeapi/pokemon/${id}.json`, `${POKEAPI}/pokemon/${id}`),
      cached(`pokeapi/species/${id}.json`, `${POKEAPI}/pokemon-species/${id}`),
    ]);
    const generation = id <= KANTO ? 1 : 2;
    const base = baseStats(pokemon, generation);
    const baseTotal = Object.values(base).reduce((a, b) => a + b, 0);
    if (!minimumTiers[pokemon.name]) throw new Error(`minimum-tier.json: falta ${pokemon.name}`);
    const evolvesFrom = spec.evolves_from_species ? idFromUrl(spec.evolves_from_species.url) : null;
    const name = spec.names.find((n) => n.language.name === "en")?.name ?? pokemon.name;

    // O tracker.json às vezes está desatualizado: confere o arquivo de verdade.
    const pmd = tracker[pad4(id)];
    const portraitUrl = `${PMD_RAW}/portrait/${pad4(id)}/Normal.png`;
    const idleUrl = `${PMD_RAW}/sprite/${pad4(id)}/Idle-Anim.png`;
    const [hasPortrait, hasIdle] = await Promise.all([urlExists(portraitUrl), urlExists(idleUrl)]);

    return {
      id,
      key: pokemon.name,
      name,
      generation,
      types: gen2Types(pokemon),
      evolvesFrom: evolvesFrom && evolvesFrom <= TOTAL ? evolvesFrom : null,
      base, // stats da geração de origem (Gen 1: special; Gen 2: spAtk/spDef)
      baseTotal,
      minimumTier: tierIdOf(minimumTiers[pokemon.name]), // nível da carta comum (minimum-tier.json)
      classTier: null, // classe (grupo nos pacotes) = nível mínimo; definida depois
      cardBase: cardBaseStats(base), // valores base usados no ranking (seção 4.4, passo 1)
      rankStats: null, // stats da comum só pelo ranking (10–85), antes do ajuste de nível
      tierShift: 0, // quantos pontos (±) cada stat andou para a comum cair no nível mínimo
      stats: null, // stats da carta comum (ranking + ajuste de nível + ajuste manual); definidos depois
      art: {
        source: "pmd-collab",
        placeholder: true,
        portrait: hasPortrait ? portraitUrl : null,
        idleSheet: hasIdle ? idleUrl : null,
        animData: hasIdle ? `${PMD_RAW}/sprite/${pad4(id)}/AnimData.xml` : null,
        portraitCredits: creditList(pmd?.portrait_credit, creditNames),
        spriteCredits: creditList(pmd?.sprite_credit, creditNames),
      },
    };
  });

  // Stats da comum pelo ranking (seção 4.4), ajustados ao nível mínimo, e classe de cada espécie (seção 4.2).
  const ranked = commonStats(species.map(({ minimumTier, ...s }) => s), balance);
  for (const s of species) {
    s.rankStats = ranked.get(s.id);
    s.tierShift = fitToTier(s.rankStats, s.minimumTier, balance).shift;
  }
  const stats = commonStats(species, balance);
  for (const s of species) s.stats = stats.get(s.id);
  const classes = assignClasses(species, balance);
  for (const s of species) s.classTier = classes.get(s.id);

  const out = {
    $meta: {
      generatedAt: new Date().toISOString(),
      count: species.length,
      sources: {
        stats: "PokéAPI (https://pokeapi.co) — stats da geração de origem e tipos da Gen 2 via past_stats/past_types",
        minimumTier: "minimum-tier.json — nível mínimo de cada espécie (tierlist)",
        art: "PMDCollab SpriteCollab (https://sprites.pmdcollab.org) — CC BY-NC 4.0, arte provisória; créditos em CREDITS.md",
      },
      notes:
        "cardBase = valores base usados no ranking; rankStats = comum só pelo ranking; stats = comum ajustada ao minimumTier (±tierShift em cada stat) e com statOverrides; a raridade soma pontos em cima. classTier = classe (grupo nos pacotes) = minimumTier; o nível da carta sai do OVR.",
    },
    species,
  };
  await writeFile(join(ROOT, "species.json"), JSON.stringify(out, null, 2) + "\n");
  await writeCredits(species);
  await writeReport(species, balance);
  await buildAppData();

  const missingArt = species.filter((s) => !s.art.portrait).map((s) => s.name);
  console.log(`\nOK: species.json com ${species.length} espécies.`);
  if (missingArt.length) console.log(`Sem retrato PMD: ${missingArt.join(", ")}`);
}

async function writeCredits(species) {
  const lines = [
    "# Créditos da arte provisória",
    "",
    "Os retratos e sprites vêm do [PMDCollab SpriteCollab](https://sprites.pmdcollab.org),",
    "licenciados sob [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/):",
    "uso **não comercial** e com **crédito aos autores**. Esta página precisa ser",
    "acessível dentro do jogo enquanto esses sprites forem usados.",
    "",
    "Pokémon é marca registrada da Nintendo, Game Freak e The Pokémon Company.",
    "",
    "| # | Pokémon | Retrato | Sprite |",
    "|---|---|---|---|",
    ...species.map(
      (s) =>
        `| ${s.id} | ${s.name} | ${s.art.portraitCredits.join(", ") || "—"} | ${s.art.spriteCredits.join(", ") || "—"} |`,
    ),
    "",
  ];
  await writeFile(join(ROOT, "CREDITS.md"), lines.join("\n"));
}

function tierRanges(balance) {
  return balance.tiers.map((t, i) => ({
    min: t.ovrMin,
    max: i === balance.tiers.length - 1 ? 99 : balance.tiers[i + 1].ovrMin - 1,
  }));
}

async function writeReport(species, balance) {
  const ranges = tierRanges(balance);
  const tierName = (id) => balance.tiers.find((t) => t.id === id).name;
  const rarities = balance.rarities.map((r) => r.key);
  const cardOf = (s, rarity) => cardFor(s, rarity, balance);
  const last = rarities.length - 1;
  const all = species.map((s) => ({ s, cards: rarities.map((r) => cardOf(s, r)) }));

  const lines = [
    "# Relatório das espécies",
    "",
    "> Gerado por `scripts/build-species.mjs`. Não edite à mão: ajuste `balance.json` e rode de novo.",
    "",
    "## Quantas espécies caem em cada nível, por raridade",
    "",
    `| Nível | OVR | ${balance.rarities.map((r) => r.name).join(" | ")} |`,
    `|---|---|${balance.rarities.map(() => "---").join("|")}|`,
    ...balance.tiers.map((t) => {
      const counts = rarities.map((_, i) => all.filter((x) => x.cards[i].tier === t.id).length);
      const r = ranges[t.id - 1];
      return `| ${t.name} | ${r.min}–${r.max} | ${counts.join(" | ")} |`;
    }),
    "",
    "## Quantos níveis a carta sobe de comum até lendária",
    "",
    "| Sobe | Espécies |",
    "|---|---|",
    ...[0, 1, 2, 3, 4, 5].map((d) => {
      const n = all.filter((x) => x.cards[last].tier - x.cards[0].tier === d).length;
      return n ? `| +${d} | ${n} |` : null;
    }).filter(Boolean),
    "",
    "## Ajustes manuais (statOverrides)",
    "",
    Object.keys(balance.statOverrides ?? {}).length
      ? Object.entries(balance.statOverrides)
          .map(([id, o]) => `- ${species.find((s) => s.id === Number(id)).name}: ${JSON.stringify(o)}`)
          .join("\n")
      : "Nenhum.",
    "",
    "## Espécies por classe (grupo nos pacotes)",
    "",
    "Stats da carta comum (ranking 10–85 + ajuste de nível). Ajuste = pontos somados (ou tirados) em cada stat para a comum cair no nível mínimo; Ranking = OVR da comum só pelo ranking. As colunas de OVR mostram o OVR e a inicial do nível em cada raridade.",
    "",
  ];

  const short = (id) => tierName(id).slice(0, 3);
  for (const tier of balance.tiers) {
    const list = all
      .filter((x) => x.s.classTier === tier.id)
      .sort((a, b) => b.cards[0].ovr - a.cards[0].ovr || a.s.id - b.s.id);
    lines.push(
      `### ${tierName(tier.id)} (${list.length})`,
      "",
      `| # | Pokémon | Tipos | HP | ATK | DEF | VEL | Ranking | Ajuste | ${balance.rarities.map((r) => r.name).join(" | ")} |`,
      `|---|---|---|---|---|---|---|---|---|${balance.rarities.map(() => "---").join("|")}|`,
      ...list.map(({ s, cards }) => {
        const r = cards[0].stats;
        const ovrs = cards.map((c, i) => (i === 0 ? `**${c.ovr}**` : `${c.ovr} ${short(c.tier)}`));
        const shift = s.tierShift > 0 ? `+${s.tierShift}` : s.tierShift < 0 ? String(s.tierShift) : "0";
        return `| ${s.id} | ${s.name} | ${s.types.join("/")} | ${r.hp} | ${r.atk} | ${r.def} | ${r.spe} | ${overall(s.rankStats, balance)} | ${shift} | ${ovrs.join(" | ")} |`;
      }),
      "",
    );
  }
  await mkdir(join(ROOT, "reports"), { recursive: true });
  await writeFile(join(ROOT, "reports", "species-report.md"), lines.join("\n"));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
