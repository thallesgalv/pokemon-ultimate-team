// "Segura" o gold mostrado no cabeçalho enquanto uma batalha é reproduzida.
// O resultado da batalha é salvo logo no início (fechar o app no meio não desfaz),
// mas o cabeçalho não pode mostrar o prêmio antes do fim, senão entrega quem venceu.
let held = null;
export function holdGold(value) { held = value; }
export function releaseGold() { held = null; }
export function heldGold() { return held; }
