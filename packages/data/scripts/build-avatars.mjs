// Sprites que o jogador pode usar na tela Conquistas: treinadores da 4ª geração (HGSS, Platinum, DP) e da 5ª (B2W2, BW).
// Uso: node scripts/build-avatars.mjs [pasta com os originais já baixados, <id>.gif ou <id>.png]
// Origem: Poképédia (https://www.pokepedia.fr); a lista, com o endereço de cada um, está em avatar-list.json.
// Saída: app/public/assets/avatars/<id>.webp (build-trainer-sprites.mjs) e app/src/avatars.js.
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";

const HERE = dirname(fileURLToPath(import.meta.url)), APP = join(HERE, "..", "..", "..", "app");
const OUT = join(APP, "public", "assets", "avatars");
const list = JSON.parse(await readFile(join(HERE, "avatar-list.json"), "utf8"));
let src = process.argv[2];
if (!src) {
  src = await mkdtemp(join(tmpdir(), "avatars-"));
  const queue = list.slice();
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let a; (a = queue.shift());) {
      const res = await fetch(a.src);
      if (!res.ok) throw new Error(`${res.status} em ${a.src}`);
      await writeFile(join(src, a.id + a.src.slice(a.src.lastIndexOf("."))), Buffer.from(await res.arrayBuffer()));
    }
  }));
}
await mkdir(OUT, { recursive: true });
await promisify(execFile)(process.execPath, [join(HERE, "build-trainer-sprites.mjs"), src, OUT], { maxBuffer: 1 << 24 });
const rows = [];
for (const a of list) {
  const { pages = 1 } = await sharp(join(OUT, a.id + ".webp")).metadata();
  rows.push(`  [${JSON.stringify(a.id)}, ${JSON.stringify(a.name)}, ${a.gen}, ${JSON.stringify(a.kind)}, ${pages > 1 ? 1 : 0}]`);
}
await writeFile(join(APP, "src", "avatars.js"), `// Gerado por packages/data/scripts/build-avatars.mjs. Não edite à mão.
// Sprites do jogador: [id, nome, geração, 'char' (personagem) ou 'class' (classe de treinador), 1 = animado]
export const AVATARS = [
${rows.join(",\n")}
];
export const DEFAULT_AVATAR = 'g4-red';
export const avatarSrc = (id) => 'assets/avatars/' + id + '.webp';
export const avatarOf = (save) => AVATARS.find((a) => a[0] === (save && save.avatar)) || AVATARS.find((a) => a[0] === DEFAULT_AVATAR);
`);
console.log(rows.length, "sprites,", rows.filter((r) => r.endsWith("1]")).length, "animados");
