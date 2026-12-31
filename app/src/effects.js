// Efeitos que rodam o tempo todo, ligados e desligados um a um em Configurações (Settings.jsx), para aparelhos mais lentos.
// É preferência do aparelho, fora do save: resetar o progresso não muda. Guarda só os desligados, então efeito novo nasce ligado.
// Cada desligado vira uma classe fxoff-<id> no <html> (regras em global.css); as camadas da lendária nem são montadas (cardfx.jsx).
const KEY = 'put-efeitos-desligados';
const OLD_KEY = 'put-modo-leve'; // até a v2.16.0 era tudo ou nada: quem usava o modo leve começa com tudo desligado

export const CARD_EFFECTS = [
  { id: 'shine', label: 'Reflexo' },
  { id: 'glow', label: 'Brilho' },
  { id: 'foil', label: 'Foil' },
  { id: 'aura', label: 'Aura' },
  { id: 'zap', label: 'Raios' },
  { id: 'frame', label: 'Contorno', note: 'Também nas raras' }
];
export const EFFECT_IDS = CARD_EFFECTS.map((e) => e.id).concat('ui'); // ui: brilhos fora das cartas

let off = [];
try {
  const saved = window.localStorage.getItem(KEY);
  if (saved === null) off = window.localStorage.getItem(OLD_KEY) === '1' ? EFFECT_IDS.slice() : [];
  else off = EFFECT_IDS.filter((id) => JSON.parse(saved).includes(id));
} catch (e) { /* sem localStorage ou valor estragado: tudo ligado */ }

const subs = new Set();
const apply = () => {
  if (typeof document !== 'undefined') EFFECT_IDS.forEach((id) => document.documentElement.classList.toggle('fxoff-' + id, off.includes(id)));
};
apply();

function save(next) {
  off = next;
  try { window.localStorage.setItem(KEY, JSON.stringify(off)); window.localStorage.removeItem(OLD_KEY); } catch (e) { /* idem */ }
  apply();
  subs.forEach((f) => f());
}
// lista dos desligados: muda de referência só quando algo muda (serve ao useSyncExternalStore)
export const effectsOff = () => off;
export const setEffect = (id, on) => save(EFFECT_IDS.filter((x) => (x === id ? !on : off.includes(x))));
export const setAllEffects = (on) => save(on ? [] : EFFECT_IDS.slice());
export function onEffects(f) { subs.add(f); return () => subs.delete(f); }
