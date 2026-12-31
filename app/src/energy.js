// Energia: cada batalha gasta 1. Ela volta em blocos, em horários fixos do aparelho, até o máximo.
// Blocos grandes e espaçados de propósito: não adianta ficar online esperando. 540 = ~3h de batalha seguidas.
export const ENERGY_MAX = 540;
export const ENERGY_DROP = 180;
export const DROP_HOURS = [7, 19]; // hora local, em ordem

// primeiro horário de recarga depois de t (ms)
export function nextDrop(t) {
  const d = new Date(t);
  for (let day = 0; ; day++) {
    for (const h of DROP_HOURS) {
      const at = new Date(d.getFullYear(), d.getMonth(), d.getDate() + day, h).getTime();
      if (at > t) return at;
    }
  }
}
// energia agora, a partir do save { v, t }: v pontos no instante t. Sem save = cheia.
export function energyAt(e, now) {
  if (!e) return ENERGY_MAX;
  if (!(e.t <= now)) return e.v; // relógio do aparelho voltou no tempo
  let v = e.v; // acima do máximo só pelo botão de debug
  for (let at = nextDrop(e.t); at <= now && v < ENERGY_MAX; at = nextDrop(at)) v = Math.min(ENERGY_MAX, v + ENERGY_DROP);
  return v;
}
// instante em que a energia v chega ao máximo
export function fullAt(v, now) {
  let at = now;
  for (; v < ENERGY_MAX; v += ENERGY_DROP) at = nextDrop(at);
  return at;
}
// "19h": horário da próxima recarga
export function dropLabel(now) { return new Date(nextDrop(now)).getHours() + 'h'; }
// duração por extenso: "3h 05min 10s"
export function hms(ms) {
  const t = Math.max(0, Math.ceil(ms / 1000));
  return Math.floor(t / 3600) + 'h ' + String(Math.floor(t / 60) % 60).padStart(2, '0') + 'min ' + String(t % 60).padStart(2, '0') + 's';
}
