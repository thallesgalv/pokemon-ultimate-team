// "Segura" os valores do cabeçalho (gold e essência) enquanto uma batalha é reproduzida.
// O resultado da batalha é salvo logo no início (fechar o app no meio não desfaz),
// mas o cabeçalho não pode mostrar o prêmio antes do fim, senão entrega quem venceu.
let held = null;
export function holdWallet(values) { held = Object.assign({}, values); }
export function releaseWallet() { held = null; }
export function heldWallet() { return held; }
