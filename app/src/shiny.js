// Shiny: cada vitória no modo Líder de Ginásio soma 1 no contador do tipo do ginásio. Com SHINY_GOAL, o jogador
// resgata o shiny de um Pokémon daquele tipo que ele tem, e o contador do tipo volta a 0.
// É só visual (retrato e nome) e vale para a espécie, em qualquer raridade. O toggle fica na Pokédex.
// Save: gymXp { tipo: 0–100 } e shiny { id: 1 = usando, 0 = desligado } (id ausente = não resgatado).
import { DATA } from './species-data.js';

const SAVE_KEY = 'put-prototipo-v1';
export const SHINY_GOAL = 100;
// Troca a folha de retratos; as células são as mesmas do sprites.png. Fica no <style> das telas, e não no global.css,
// para o caminho ser relativo à página também na versão publicada.
export const SHINY_SHEET = 'assets/sprites-shiny.png?v=1';
export const SHINY_CSS = '.shiny{background-image:url(' + SHINY_SHEET + ')!important}';

// o save só é lido de novo quando muda: as telas perguntam por carta, a cada render
let raw = null, save = {};
function load() {
  let now = null;
  try { now = window.localStorage.getItem(SAVE_KEY); } catch (e) { /* sem localStorage */ }
  if (now !== raw) { raw = now; try { save = JSON.parse(now || '{}') || {}; } catch (e) { save = {}; } }
  return save;
}
function store(patch) {
  try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(Object.assign({}, load(), patch))); } catch (e) { /* idem */ }
}

export const hasShiny = (id) => id in (load().shiny || {});
export const isShiny = (id) => !!(load().shiny || {})[id];
export const shinyCount = () => Object.keys(load().shiny || {}).length;
export const anyShiny = () => shinyCount() > 0;
export function setShiny(id, on) { if (hasShiny(id)) store({ shiny: Object.assign({}, load().shiny, { [id]: on ? 1 : 0 }) }); }
// d = linha do DATA; nome e classe do retrato na carta do jogador
export const shinyName = (d) => (isShiny(d[0]) ? 'Shiny ' : '') + d[1];
export const shinyCls = (id) => (isShiny(id) ? ' shiny' : '');

export const gymXp = (type) => Math.min(SHINY_GOAL, (load().gymXp || {})[type] || 0);
export function addGymWin(types) {
  const xp = Object.assign({}, load().gymXp);
  types.forEach((t) => { xp[t] = Math.min(SHINY_GOAL, (xp[t] || 0) + 1); });
  store({ gymXp: xp });
}
// Pokémon que podem virar shiny com este tipo. owns(d) = o jogador tem a espécie.
export const shinyChoices = (type, owns) => DATA.filter((d) => d[2].split('/').includes(type) && owns(d) && !hasShiny(d[0]));
export function claimShiny(type, id) {
  const d = DATA.find((x) => x[0] === id);
  if (gymXp(type) < SHINY_GOAL || !d || !d[2].split('/').includes(type) || hasShiny(id)) return false;
  store({ gymXp: Object.assign({}, load().gymXp, { [type]: 0 }), shiny: Object.assign({}, load().shiny, { [id]: 1 }) }); // já começa em uso
  return true;
}
