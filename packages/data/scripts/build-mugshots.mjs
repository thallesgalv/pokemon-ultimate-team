// Recorta as imagens dos treinadores em quadrados (o jogo mostra dentro de um círculo).
// Uso: node scripts/build-mugshots.mjs <pasta com as imagens originais>
// Saída: app/public/assets/trainers/<id>.webp. Para um treinador novo, some uma linha aqui
// e o id em app/src/mugshots.js.
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "app", "public", "assets", "trainers");
const SIZE = 120; // 3× o maior círculo (40px)
// id: [arquivo, x, y, lado], com o lado maior da imagem valendo 400
const CROPS = {
  ash: ["Ash_season_1.webp", 105, 0, 235],
  brock: ["Brock05.webp", 105, 0, 200],
  misty: ["EP049_Misty.webp", 105, 0, 210],
  erika: ["Erika_anime.webp", 25, 0, 290],
  gary: ["Gary_Oak_OS.webp", 85, 0, 260],
  giovanni: ["Giovanni_anime.webp", 102, 0, 205],
  jessie_james: ["Jessie_and_James_first_appearance.webp", 50, 0, 300],
  koga: ["Koga_anime.webp", 112, 5, 180],
  lt_surge: ["Lt_Surge_Anime.webp", 85, 0, 260],
  oak: ["Professor_Oak_DP_anime.webp", 117, 0, 175],
  blaine: ["blaine.webp", 102, 5, 190],
  sabrina: ["sabrina.webp", 70, 10, 250],
  bruno: ["Bruno_anime.png", 142, 0, 118],
  bugsy: ["Bugsy_anime.png", 95, 0, 180],
  chuck: ["Chuck_anime.png", 105, 5, 145],
  clair: ["Clair_casual_clothes_anime.png", 130, 0, 160],
  corey: ["Corey.png", 145, 0, 110],
  falkner: ["Falkner_anime.png", 85, 0, 235],
  lorelei: ["Lorelei_anime.png", 118, 8, 145],
  morty: ["Morty_anime.png", 75, 0, 215],
  neesha: ["Neesha.webp", 133, 40, 95],
  pryce: ["Pryce_anime.png", 80, 0, 180],
  raymond: ["Raymond_M01.webp", 185, 10, 150],
  agatha: ["agatha.png", 80, 0, 215],
  fergus: ["fergus.png", 95, 80, 175],
  lance: ["lance.webp", 203, 30, 155],
  whitney: ["120px-Whitney_anime.webp", 108, 0, 195],
  jasmine: ["Jasmine_Johto.webp", 115, 0, 185],
  drake: ["Drake_Orange_Islands.png", 95, 0, 205],
  rudy: ["Rudy.png", 105, 0, 155],
  richie: ["Ritchie.webp", 62, 0, 120],
  vincent: ["EE02_Vincent.webp", 108, 0, 215],
  harrison: ["Harrison_Hoenn.webp", 70, 0, 185],
  tracey: ["Tracey_EP.png", 60, 0, 104],
  kimono_girl: ["Satsuki_in_her_kimono.webp", 118, 20, 130],
};

const src = process.argv[2];
if (!src) throw new Error("Informe a pasta das imagens originais");
await mkdir(OUT, { recursive: true });
for (const [id, [file, x, y, side]] of Object.entries(CROPS)) {
  const img = sharp(join(src, file));
  const { width, height } = await img.metadata();
  const k = Math.max(width, height) / 400;
  const s = Math.min(Math.round(side * k), width, height);
  const left = Math.min(Math.round(x * k), width - s), top = Math.min(Math.round(y * k), height - s);
  await img.extract({ left, top, width: s, height: s }).flatten({ background: "#7DB9E0" }).resize(SIZE, SIZE).webp({ quality: 86 }).toFile(join(OUT, id + ".webp"));
}
console.log(Object.keys(CROPS).length + " mugshots em " + OUT);
