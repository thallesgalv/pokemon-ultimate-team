// Prêmios da batalha: essência, bônus de moedas e consolação. Só contas; quem grava no save é a tela.
import { CUPS } from './league.js';

// Campeão Mundial: status de quem vence a Copa Diamante. Rende mais essência por vitória na Copa Diamante
// e na defesa do título, no lugar da essência normal da copa (CUPS[i].essence). Uma derrota em qualquer copa tira o status.
// A vitória que dá o título ainda rende a essência normal: a de campeão vale a partir da batalha seguinte.
export const CHAMPION_ESSENCE = 250;
export const CHAMPION_MIN_CUP = 7; // índice em CUPS: 7 = Diamante
// essência por vitória numa copa (ou na defesa do título)
export function winEssence(cupIndex, champion) { return champion && cupIndex >= CHAMPION_MIN_CUP ? CHAMPION_ESSENCE : CUPS[cupIndex].essence || 0; }
// Líder de Ginásio
export const GYM_WIN = 5000000;
export const GYM_ESSENCE = 200; // por vitória, com ou sem o título de Campeão Mundial

// Bônus de vitória, no máximo 50% das moedas por vitória da copa, somando três partes:
// - OVR do time alto (times fortes farmam mais): até 20%, cheio quando o time está no limite da copa,
//   zero 10 pontos abaixo (copa sem limite ou já vencida: compara com o OVR médio dos adversários);
// - sequência de vitórias: +5% por vitória seguida, até 15%;
// - pouco dinheiro: até 15% com saldo até 1× o prêmio por vitória, caindo até zero com 10× ou mais.
export function winBonus(cup, cupWon, teamOvr, streak, gold) {
  const ref = cup.maxOvr >= 99 || cupWon ? cup.target : cup.maxOvr;
  const strong = 20 * Math.max(0, Math.min(1, (teamOvr - (ref - 10)) / 10));
  const seq = Math.min(15, 5 * Math.max(0, streak));
  const ratio = cup.win > 0 ? Math.max(1, (gold || 0) / cup.win) : 10;
  const poor = 15 * Math.max(0, Math.min(1, 1 - Math.log10(ratio)));
  const pct = Math.min(50, Math.round(strong + seq + poor));
  const coins = Math.floor(cup.win * pct / 100);
  const why = [];
  if (strong >= 1) why.push('time forte');
  if (seq) why.push('sequência ×' + streak);
  if (poor >= 1) why.push('poucas moedas');
  return { pct, coins, why: why.join(', ') };
}

// Prêmio de consolação (1x por dia): quando uma batalha leva a energia a 0.
// Dinheiro para 3 pacotes + essência, pela copa mais forte já vencida (índice em CUPS; -1 = nenhuma).
const CONSOLATION = [
  { upTo: 1, pack: 'Novato', price: 5, essence: 300 },        // nenhuma, Bronze ou Prata
  { upTo: 4, pack: 'Desafiante', price: 500, essence: 500 },  // Ouro, Esmeralda ou Safira
  { upTo: 6, pack: 'Líder', price: 50000, essence: 700 },     // Rubi ou Ametista
  { upTo: 7, pack: 'Mestre', price: 5000000, essence: 1000 }, // Copa Diamante
];
export function consolationFor(won) {
  const best = won.lastIndexOf(true);
  const c = CONSOLATION.find((x) => best <= x.upTo);
  return { pack: c.pack, packs: 3, gold: c.price * 3, essence: c.essence };
}

// Defesa do título vencida, nas estatísticas do save: seguidas (zera ao perder o título) e recorde.
export function addDefenseWin(s) {
  s.defenseStreak = (s.defenseStreak || 0) + 1;
  s.bestDefenseStreak = Math.max(s.bestDefenseStreak || 0, s.defenseStreak);
}
