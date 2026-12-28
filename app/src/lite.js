// Modo leve: desliga os efeitos que rodam o tempo todo (brilhos, raios, auras, contornos girando), para aparelhos
// mais lentos. É preferência do aparelho, fora do save: resetar o progresso não muda. As regras ficam em global.css
// (html.lite) e as camadas da lendária nem são montadas (cardfx.jsx).
const KEY = 'put-modo-leve';
let on = false;
try { on = window.localStorage.getItem(KEY) === '1'; } catch (e) { /* sem localStorage */ }
const apply = () => { if (typeof document !== 'undefined') document.documentElement.classList.toggle('lite', on); };
apply();

export const isLite = () => on;
export function setLite(value) {
  on = !!value;
  try { window.localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) { /* idem */ }
  apply();
}
