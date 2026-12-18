// Gera app/src/species-data.js (o DATA que as telas usam) a partir de species.json + balance.json.
//
// Linha do DATA: [id, nome, "tipo1/tipo2", classe, [comum, rara, lendária], evolvesFrom (0 = nenhum)]
// Carta: [hp, atk, def, vel, ovr, nível, tem (0/1, preenchido pelo save)]
//
// Uso: node scripts/build-app-data.mjs   (o build-species.mjs já chama no final)

import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cardFor } from "./card-math.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "..", "..", "app", "src", "species-data.js");

export async function buildAppData() {
  const balance = JSON.parse(await readFile(join(ROOT, "balance.json"), "utf8"));
  const { species } = JSON.parse(await readFile(join(ROOT, "species.json"), "utf8"));
  const rows = species.map((s) => [
    s.id,
    s.name,
    s.types.join("/"),
    s.classTier,
    balance.rarities.map((r) => {
      const c = cardFor(s, r.key, balance);
      return [c.stats.hp, c.stats.atk, c.stats.def, c.stats.spe, c.ovr, c.tier, 0];
    }),
    s.evolvesFrom || 0,
  ]);
  const src = [
    "// Gerado por packages/data/scripts/build-app-data.mjs. Não edite à mão: ajuste packages/data e rode",
    "// `npm run build:species --prefix packages/data`.",
    "//",
    "// Linha: [id, nome, \"tipo1/tipo2\", classe, [comum, rara, lendária], evolvesFrom (0 = nenhum)]",
    "// Carta: [hp, atk, def, vel, ovr, nível, tem (0/1, preenchido pelo save)]",
    `export const KANTO = 151; // 1–${151}: Kanto · ${152}–${species.length}: Johto`,
    `export const DATA = [`,
    ...rows.map((r) => "  " + JSON.stringify(r) + ","),
    "];",
    "",
  ].join("\n");
  await writeFile(OUT, src);
  return rows.length;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  buildAppData().then((n) => console.log(`OK: app/src/species-data.js com ${n} espécies.`));
}
