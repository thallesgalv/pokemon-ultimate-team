// Monta app/public/assets/sprites.png: os retratos 40×40 do PMDCollab SpriteCollab (CC BY-NC 4.0),
// 13 por linha, em 5 blocos de "cara" (um embaixo do outro):
//   0 Normal · 1 Determined (atacando) · 2 Pain (levando dano) · 3 Dizzy (nocaute) · 4 Joyous (feliz)
// Quando a espécie não tem a emoção, usa a próxima da lista de FALLBACK.
//
// Uso: node scripts/build-sprites.mjs [--keep N]
//   --keep N: copia da sheet atual as N primeiras espécies (para a arte já usada não mudar) e só
//             baixa as outras. Sem --keep, baixa tudo.
// Com --shiny, monta sprites-shiny.png: as mesmas células, com as versões shiny (sem FORMS).
// Os PNGs baixados ficam em .cache/pmd/portrait/.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = join(ROOT, ".cache", "pmd", "portrait");
const SHINY = process.argv.includes("--shiny");
const SHEET = join(ROOT, "..", "..", "app", "public", "assets", SHINY ? "sprites-shiny.png" : "sprites.png");
const PMD_RAW = "https://raw.githubusercontent.com/PMDCollab/SpriteCollab/master";
const COLS = 13;
const CELL = 40;
const FACES = [
  ["Normal"],
  ["Determined", "Angry", "Normal"],
  ["Pain", "Normal"],
  ["Dizzy", "Sigh", "Worried", "Sad", "Normal"],
  ["Joyous", "Happy", "Inspired", "Normal"],
];

// Formas fora da Pokédex (app/src/foe-only.js), nas células livres depois das espécies: 0000/0001 = forma normal, shiny.
const FORMS = [{ name: "Gyarados Vermelho", dir: "0130/0000/0001", cell: 251 }, { name: "Blaziken", dir: "0257", cell: 252 },
  { name: "Pikachu do Ash", dir: "0025/0008", cell: 253 }]; // boné do Ash; só tem a cara Normal;

const pad4 = (n) => String(n).padStart(4, "0");
const argKeep = process.argv.indexOf("--keep");
const KEEP = argKeep > 0 ? Number(process.argv[argKeep + 1]) : 0;

/** PNG da emoção (do cache ou baixado); null se o SpriteCollab não tem. */
async function portrait(dir, emotion) {
  const file = join(CACHE, dir, `${emotion}.png`);
  const miss = file + ".missing";
  if (existsSync(file)) return readFile(file);
  if (existsSync(miss)) return null;
  await mkdir(dirname(file), { recursive: true });
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`${PMD_RAW}/portrait/${dir}/${emotion}.png`);
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      await writeFile(file, buf);
      return buf;
    }
    if (res.status === 404) {
      await writeFile(miss, "");
      return null;
    }
    if (attempt >= 3) throw new Error(`${res.status} em ${dir}/${emotion}`);
    await new Promise((r) => setTimeout(r, 1000 * attempt));
  }
}

/** Baixa tudo antes de montar, poucos por vez. */
async function prefetch(entries) {
  const queue = entries.slice();
  await Promise.all(Array.from({ length: 12 }, async () => {
    for (let e = queue.shift(); e; e = queue.shift()) for (const face of FACES) for (const emo of face) if (await portrait(e.dir, emo)) break;
  }));
}

async function main() {
  const { species } = JSON.parse(await readFile(join(ROOT, "species.json"), "utf8"));
  const entries = species.map((s) => ({ name: s.name, dir: pad4(s.id) + (SHINY ? "/0000/0001" : ""), cell: s.id - 1 })).concat(SHINY ? [] : FORMS);
  const total = species.length;
  const rows = Math.ceil((Math.max(...entries.map((e) => e.cell)) + 1) / COLS);
  const blockH = rows * CELL;
  const width = COLS * CELL;

  // sheet atual: quantas linhas por bloco ela tinha (altura / 5 caras)
  let old = null;
  let oldBlockH = 0;
  if (KEEP) {
    old = sharp(SHEET);
    const meta = await old.metadata();
    oldBlockH = meta.height / FACES.length;
    old = await old.ensureAlpha().png().toBuffer();
  }

  if (!KEEP) await prefetch(entries);
  const comps = [];
  const fallbacks = [];
  for (const s of entries) {
    const i = s.cell;
    const x = (i % COLS) * CELL;
    const y = Math.floor(i / COLS) * CELL;
    for (let f = 0; f < FACES.length; f++) {
      let input;
      if (i < KEEP) {
        input = await sharp(old).extract({ left: x, top: f * oldBlockH + y, width: CELL, height: CELL }).png().toBuffer();
      } else {
        for (const emo of FACES[f]) {
          input = await portrait(s.dir, emo);
          if (input) {
            if (emo !== FACES[f][0]) fallbacks.push(`${s.name}: ${FACES[f][0]} → ${emo}`);
            break;
          }
        }
        if (!input) throw new Error(`${s.name} sem retrato PMD`);
        input = await sharp(input).resize(CELL, CELL, { kernel: "nearest" }).png().toBuffer();
      }
      comps.push({ input, left: x, top: f * blockH + y });
    }
  }
  await sharp({ create: { width, height: blockH * FACES.length, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(comps)
    .png({ compressionLevel: 9 })
    .toFile(SHEET);
  console.log(`OK: ${SHINY ? "sprites-shiny.png" : "sprites.png"} ${width}×${blockH * FACES.length} (${total} espécies, ${rows} linhas por cara).`);
  if (fallbacks.length) console.log("Emoções substituídas:\n  " + fallbacks.join("\n  "));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
