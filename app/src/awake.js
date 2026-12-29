// Tela sempre ligada (Screen Wake Lock) enquanto o jogo está aberto na frente do jogador, em qualquer tela.
// - o navegador solta a trava ao sair do app: ao voltar, o jogo pede de novo;
// - pedido recusado (ex.: economia de bateria) ou trava que caiu: tenta de novo no próximo toque;
// - sem nenhum toque por IDLE_MS, solta, para não gastar bateria à toa. Durante a batalha não conta: ela anda sozinha.
// É preferência do aparelho, fora do save (como o modo leve): resetar o progresso não muda.
const KEY = 'put-tela-ligada';
export const IDLE_MS = 5 * 60 * 1000;
const RETRY_MS = 5000; // trava que caiu com o jogo aberto: espera isto antes de pedir de novo sem toque

export function createAwake({ nav, doc, store, now = Date.now, later = setTimeout, cancel = clearTimeout }) {
  let on = true, lock = null, pending = false, refused = false, battle = false;
  let last = now(), idle = 0, retry = 0;
  const subs = new Set();
  try { on = store.getItem(KEY) !== '0'; } catch (e) { /* sem localStorage */ }
  const supported = !!(nav && nav.wakeLock);
  const wanted = () => on && doc.visibilityState === 'visible' && (battle || now() - last < IDLE_MS);
  // off | unsupported | refused | on (ligada, ou esperando resposta/toque)
  const status = () => (!on ? 'off' : !supported ? 'unsupported' : refused ? 'refused' : 'on');
  let told = status();
  const tell = () => { const s = status(); if (s !== told) { told = s; subs.forEach((f) => f(s)); } };

  function sync() {
    cancel(idle); cancel(retry);
    if (supported && !wanted() && lock) { const w = lock; lock = null; Promise.resolve(w.release()).catch(() => {}); }
    if (supported && wanted() && !lock && !pending) {
      pending = true;
      Promise.resolve().then(() => nav.wakeLock.request('screen')).then((w) => {
        pending = false; refused = false; lock = w;
        w.addEventListener('release', () => {
          if (lock !== w) return; // solta por nós, ou já há outra
          lock = null;
          if (wanted()) retry = later(sync, RETRY_MS);
        });
        if (!wanted()) sync();
      }, () => { pending = false; refused = doc.visibilityState === 'visible'; }).then(tell);
    }
    if (on && !battle && doc.visibilityState === 'visible') {
      const left = IDLE_MS - (now() - last);
      if (left > 0) idle = later(sync, left);
    }
    tell();
  }
  const touch = () => { last = now(); if (!lock) sync(); else { cancel(idle); idle = battle ? 0 : later(sync, IDLE_MS); } };
  doc.addEventListener('pointerdown', touch, { capture: true, passive: true });
  doc.addEventListener('click', touch, { capture: true, passive: true }); // alguns navegadores só aceitam o pedido no fim do toque
  doc.addEventListener('visibilitychange', () => { if (doc.visibilityState === 'visible') last = now(); sync(); });
  sync();

  return {
    status,
    isOn: () => on,
    held: () => !!lock,
    set(value) { on = !!value; refused = false; last = now(); try { store.setItem(KEY, on ? '1' : '0'); } catch (e) { /* idem */ } sync(); },
    setBattle(value) { battle = !!value; last = now(); sync(); },
    subscribe(f) { subs.add(f); return () => subs.delete(f); }
  };
}

let store = null;
try { store = window.localStorage; } catch (e) { /* sem localStorage */ }
export const awake = typeof document === 'undefined' ? null : createAwake({ nav: navigator, doc: document, store });
