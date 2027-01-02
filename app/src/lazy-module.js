// Parte do jogo baixada só quando precisa (as telas e as Novidades). Depois de baixada, get() responde na hora,
// então trocar de tela não pisca. Se falhar (sem internet), a próxima chamada tenta de novo.
export function lazyModule(load) {
  let value = null, pending = null;
  return {
    get: () => value,
    load() {
      if (!pending) pending = load().then((m) => (value = m.default), (e) => { pending = null; throw e; });
      return pending;
    }
  };
}
// Com a tela atual pronta, baixa o resto em segundo plano, um por vez. Falhou? Fica para quando o jogador abrir.
export async function warmUp(parts, idle) {
  for (const p of parts) {
    await idle();
    await p.load().catch(() => {});
  }
}
// Safari não tem requestIdleCallback
export const whenIdle = () => new Promise((done) => (window.requestIdleCallback ? window.requestIdleCallback(done, { timeout: 2000 }) : setTimeout(done, 200)));
