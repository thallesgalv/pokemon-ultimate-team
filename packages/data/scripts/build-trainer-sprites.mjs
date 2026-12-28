// Sprites de batalha dos treinadores (HeartGold/SoulSilver; alguns, Diamond/Pearl ou FireRed/LeafGreen).
// Uso: node scripts/build-trainer-sprites.mjs <pasta com <id>.gif ou <id>.png> [pasta de saída]
// Origem: https://www.pokepedia.fr, categorias "Sprite personnage (…)" de cada jogo.
// Saída: app/public/assets/trainer-sprites/<id>.webp, 88×88, com o desenho centralizado e no tamanho original dos pixels.
// GIF e APNG saem animados. Para um treinador novo, some o id em app/src/trainer-sprites.js.
import { mkdir, readdir, readFile } from "node:fs/promises";
import { dirname, join, parse } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { crc32 } from "node:zlib";

const OUT = process.argv[3] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "app", "public", "assets", "trainer-sprites");
const BASE = 88;
const MIN_DELAY = 20; // ms; abaixo disso o navegador troca por 100

const u32 = (n) => { const b = Buffer.alloc(4); b.writeUInt32BE(n); return b; };
const chunk = (type, data) => { const td = Buffer.concat([Buffer.from(type), data]); return Buffer.concat([u32(data.length), td, u32(crc32(td))]); };

// O sharp não lê APNG: separa os quadros e monta cada um sobre a tela.
async function apngFrames(buf) {
  const head = [], frames = [];
  let ihdr, cur = null;
  for (let o = 8; o < buf.length;) {
    const len = buf.readUInt32BE(o), type = buf.toString("latin1", o + 4, o + 8), data = buf.subarray(o + 8, o + 8 + len);
    o += 12 + len;
    if (type === "IHDR") ihdr = data;
    else if (type === "PLTE" || type === "tRNS") head.push(chunk(type, data));
    else if (type === "fcTL") {
      frames.push(cur = { w: data.readUInt32BE(4), h: data.readUInt32BE(8), x: data.readUInt32BE(12), y: data.readUInt32BE(16),
        delay: Math.round((1000 * data.readUInt16BE(20)) / (data.readUInt16BE(22) || 100)), dispose: data[24], blend: data[25], parts: [] });
    } else if (type === "IDAT" && cur) cur.parts.push(data);
    else if (type === "fdAT") cur.parts.push(data.subarray(4));
  }
  const W = ihdr.readUInt32BE(0), H = ihdr.readUInt32BE(4);
  let canvas = Buffer.alloc(W * H * 4);
  const out = [];
  for (const f of frames) {
    const png = Buffer.concat([buf.subarray(0, 8), chunk("IHDR", Buffer.concat([u32(f.w), u32(f.h), ihdr.subarray(8)])), ...head, chunk("IDAT", Buffer.concat(f.parts)), chunk("IEND", Buffer.alloc(0))]);
    const px = await sharp(png).ensureAlpha().toColourspace("srgb").raw().toBuffer();
    const before = Buffer.from(canvas);
    const each = (fn) => { for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) fn((y * f.w + x) * 4, ((y + f.y) * W + x + f.x) * 4); };
    each((s, d) => { if (f.blend === 0 || px[s + 3]) px.copy(canvas, d, s, s + 4); }); // pixel art: alfa é 0 ou 255
    out.push({ px: Buffer.from(canvas), W, H, delay: f.delay });
    if (f.dispose === 1) each((s, d) => canvas.fill(0, d, d + 4));
    if (f.dispose === 2) canvas = before;
  }
  return out;
}

async function framesOf(file) {
  const buf = await readFile(file);
  if (buf.includes("acTL")) return apngFrames(buf);
  const meta = await sharp(buf, { animated: true }).metadata();
  const H = meta.pageHeight || meta.height, n = meta.pages || 1;
  let img = sharp(buf, { animated: true }).ensureAlpha().toColourspace("srgb");
  let W = meta.width, h = H;
  if (H > BASE + 16) { h = BASE; W = Math.round((meta.width * BASE) / H); img = img.resize(W, h); } // só o Carvalho, que é maior
  const raw = await img.raw().toBuffer();
  return Array.from({ length: n }, (_, i) => ({ px: raw.subarray(i * W * h * 4, (i + 1) * W * h * 4), W, H: h, delay: (meta.delay || [])[i] || 100 }));
}

const src = process.argv[2];
if (!src) throw new Error("Informe a pasta dos sprites originais");
await mkdir(OUT, { recursive: true });
for (const f of (await readdir(src)).sort()) {
  const frames = await framesOf(join(src, f));
  const { W, H } = frames[0];
  // caixa que vale para todos os quadros: centraliza nos dois sentidos
  let x0 = W, x1 = -1, y0 = H, y1 = -1;
  frames.forEach(({ px }) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } });
  const SIZE = Math.max(BASE, x1 - x0 + 1, y1 - y0 + 1); // poucos passam de 88 (Elesa, Caitlin…)
  const dx = Math.round((SIZE - (x1 - x0 + 1)) / 2) - x0, dy = Math.round((SIZE - (y1 - y0 + 1)) / 2) - y0;
  const sheet = Buffer.alloc(SIZE * SIZE * 4 * frames.length);
  frames.forEach(({ px }, i) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px.copy(sheet, ((i * SIZE + y + dy) * SIZE + x + dx) * 4, (y * W + x) * 4, (y * W + x) * 4 + 4); });
  const raw = { width: SIZE, height: SIZE * frames.length, channels: 4 };
  if (frames.length > 1) raw.pageHeight = SIZE;
  await sharp(sheet, { raw }).webp({ lossless: true, loop: 0, ...(frames.length > 1 ? { delay: frames.map((x) => Math.max(MIN_DELAY, x.delay)) } : {}) }).toFile(join(OUT, parse(f).name + ".webp"));
  console.log(parse(f).name, frames.length > 1 ? frames.length + " quadros" : "parado");
}
