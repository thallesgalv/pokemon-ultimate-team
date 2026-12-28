// Baixa as imagens antes de elas aparecerem, para as cartas não piscarem sem foto. Os retratos vêm primeiro; o resto,
// depois que a página abriu. As referências ficam guardadas para o navegador não descartar as imagens já prontas.
// Mudou o conteúdo de uma folha? Suba o ?v= aqui e no CSS das telas (o sw.js guarda cada endereço).
import { TRAINER_CLASSES } from './league.js';
import { mugshotOf } from './mugshots.js';
import { trainerSpriteOf } from './trainer-sprites.js';
import { GYMS } from './achievements.js';
import { DATA } from './species-data.js';
import { avatarOf, avatarSrc } from './avatars.js';
import { SHINY_SHEET, anyShiny } from './shiny.js';

export const SPRITE_SHEET = 'assets/sprites.png?v=254';
const kept = [];
function load(src) {
  const img = new Image();
  img.src = src;
  kept.push(img);
  return img.decode().catch(() => { /* sem internet: a tela tenta de novo quando precisar */ });
}

export function preloadImages() {
  const first = [load(SPRITE_SHEET)];
  if (anyShiny()) first.push(load(SHINY_SHEET));
  let save = null;
  try { save = JSON.parse(window.localStorage.getItem('put-prototipo-v1')); } catch (e) { /* sem save */ }
  first.push(load(avatarSrc(avatarOf(save)[0]))); // só o sprite em uso; os outros carregam ao abrir a lista
  const types = [...new Set(DATA.flatMap((d) => d[2].split('/')))].map((t) => 'assets/type-' + t + '.png');
  const rest = types.concat(TRAINER_CLASSES.flatMap((c) => [mugshotOf(c.id), trainerSpriteOf(c.id)]).filter(Boolean),
    Object.values(GYMS).flat().map((id) => 'assets/badges/' + id + '.png'));
  Promise.all(first).then(() => rest.forEach(load));
}
