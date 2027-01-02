// Prêmios da batalha (src/rewards.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { CUPS } from '../src/league.js';
import { winBonus, consolationFor, addDefenseWin } from '../src/rewards.js';

const cup = { maxOvr: 60, target: 50, win: 1000 };
const RICH = 1e9;

test('bônus: zero sem nenhum motivo, e cada parte sozinha no máximo dela', () => {
  assert.deepEqual(winBonus(cup, false, 50, 0, RICH), { pct: 0, coins: 0, why: '' });
  assert.deepEqual(winBonus(cup, false, 60, 0, RICH), { pct: 20, coins: 200, why: 'time forte' });
  assert.deepEqual(winBonus(cup, false, 50, 9, RICH), { pct: 15, coins: 150, why: 'sequência ×9' });
  assert.deepEqual(winBonus(cup, false, 50, 0, 0), { pct: 15, coins: 150, why: 'poucas moedas' });
});
test('bônus: tudo junto para em 50%, e copa já vencida compara com o OVR dos adversários', () => {
  assert.equal(winBonus(cup, false, 99, 99, 0).pct, 50);
  assert.equal(winBonus(cup, true, 50, 0, RICH).pct, 20);
});
test('consolação: sobe com a copa mais forte vencida, e vale para qualquer progresso', () => {
  const won = (best) => CUPS.map((c, i) => i === best);
  assert.deepEqual(consolationFor([]), { pack: 'Novato', packs: 3, gold: 15, essence: 300 });
  assert.deepEqual([-1, 1, 2, 4, 5, 6, 7].map((i) => consolationFor(won(i)).pack), ['Novato', 'Novato', 'Desafiante', 'Desafiante', 'Líder', 'Líder', 'Mestre']);
});
test('defesa do título: soma na sequência, e o recorde só sobe', () => {
  const s = { defenseStreak: 6, bestDefenseStreak: 7 };
  addDefenseWin(s);
  addDefenseWin(s);
  assert.deepEqual(s, { defenseStreak: 8, bestDefenseStreak: 8 });
  s.defenseStreak = 0; // perdeu o título
  addDefenseWin(s);
  assert.deepEqual(s, { defenseStreak: 1, bestDefenseStreak: 8 });
});
