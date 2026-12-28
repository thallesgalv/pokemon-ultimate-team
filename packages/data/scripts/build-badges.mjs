// Insígnias dos ginásios de Kanto e Johto, coloridas, do criador de cartões do PokéCharms.
// Uso: node scripts/build-badges.mjs (baixa as imagens; precisa de internet)
// Origem: https://www.pokecharms.com/trainercards/legacy (listas em tcm-assets.pokecharms.com/export/legacy-badges/<região>.json).
// Saída: app/public/assets/badges/<id do líder>.png, 48×48 (3× o original de 16×16, sem suavizar).
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { GYMS } from "../../../app/src/achievements.js";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "app", "public", "assets", "badges");
const LISTS = { Kanto: 1, Johto: 2 }; // as insígnias vêm na ordem dos ginásios, a mesma de GYMS

async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} em ${url}`);
  return res;
}
await mkdir(OUT, { recursive: true });
for (const [region, n] of Object.entries(LISTS)) {
  const list = (await (await get(`https://tcm-assets.pokecharms.com/export/legacy-badges/${n}.json`)).json()).sort((a, b) => a.id - b.id);
  if (list.length !== GYMS[region].length) throw new Error(`${region}: esperava ${GYMS[region].length} insígnias, vieram ${list.length}`);
  await Promise.all(list.map(async (b, i) => {
    const png = Buffer.from(await (await get(b.src)).arrayBuffer());
    await sharp(png).ensureAlpha().resize(48, 48, { kernel: "nearest" }).png().toFile(join(OUT, GYMS[region][i] + ".png"));
  }));
}
