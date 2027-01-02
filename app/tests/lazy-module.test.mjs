// Telas baixadas sob demanda (src/lazy-module.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { lazyModule, warmUp } from '../src/lazy-module.js';

test('baixa uma vez só, e depois responde na hora', async () => {
  let calls = 0;
  const m = lazyModule(async () => { calls++; return { default: 'tela' }; });
  assert.equal(m.get(), null);
  await Promise.all([m.load(), m.load()]);
  await m.load();
  assert.deepEqual([m.get(), calls], ['tela', 1]);
});
test('se falhar, avisa e a próxima chamada tenta de novo', async () => {
  let calls = 0;
  const m = lazyModule(async () => { if (++calls === 1) throw new Error('sem internet'); return { default: 'tela' }; });
  await assert.rejects(m.load());
  assert.equal(m.get(), null);
  assert.equal(await m.load(), 'tela');
});
test('em segundo plano, uma falha não impede as outras', async () => {
  const bad = lazyModule(async () => { throw new Error('sem internet'); }), good = lazyModule(async () => ({ default: 'tela' }));
  await warmUp([bad, good], async () => {});
  assert.deepEqual([bad.get(), good.get()], [null, 'tela']);
});
