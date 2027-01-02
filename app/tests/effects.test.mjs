// Efeitos ligados e desligados um a um (src/effects.js).
import test from 'node:test';
import assert from 'node:assert/strict';

let n = 0;
async function load(saved) {
  const data = new Map(Object.entries(saved || {}));
  globalThis.window = { localStorage: { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, v), removeItem: (k) => data.delete(k) } };
  return Object.assign({ data }, await import('../src/effects.js?n=' + n++));
}

test('sem nada salvo, todos os efeitos ligados', async () => {
  assert.deepEqual((await load()).effectsOff(), []);
});
test('quem usava o modo leve começa com tudo desligado, e a escolha nova vale mais que a antiga', async () => {
  const m = await load({ 'put-modo-leve': '1' });
  assert.deepEqual(m.effectsOff(), m.EFFECT_IDS);
  m.setEffect('aura', true);
  const again = await load(Object.fromEntries(m.data));
  assert.deepEqual(again.effectsOff(), m.EFFECT_IDS.filter((id) => id !== 'aura'));
  again.setAllEffects(true);
  assert.deepEqual((await load(Object.fromEntries(again.data))).effectsOff(), []);
});
test('desligar um não mexe nos outros e avisa quem está ouvindo', async () => {
  const m = await load(); let told = 0;
  const stop = m.onEffects(() => told++);
  m.setEffect('foil', false); m.setEffect('shine', false); m.setEffect('foil', false);
  assert.deepEqual(m.effectsOff(), ['shine', 'foil']);
  stop(); m.setAllEffects(false);
  assert.equal(told, 3);
  assert.equal(m.effectsOff().length, m.EFFECT_IDS.length);
});
test('valor salvo estragado ou id desconhecido não quebra', async () => {
  assert.deepEqual((await load({ 'put-efeitos-desligados': '{x' })).effectsOff(), []);
  assert.deepEqual((await load({ 'put-efeitos-desligados': '["sumiu","foil"]' })).effectsOff(), ['foil']);
});
test('raios, que saíram do jogo: a preferência antiga é ignorada e as outras ficam', async () => {
  assert.deepEqual((await load({ 'put-efeitos-desligados': '["zap","aura"]' })).effectsOff(), ['aura']);
});
