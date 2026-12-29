// Tela sempre ligada: quando pede, quando solta e quando tenta de novo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createAwake, IDLE_MS } from '../src/awake.js';

const flush = () => new Promise((r) => setImmediate(r));
function setup({ refuse = false, saved = null, support = true } = {}) {
  let t = 0, id = 0; const timers = new Map(), on = {}, locks = [], data = { 'put-tela-ligada': saved };
  const env = { refuse, data, locks };
  const doc = { visibilityState: 'visible', addEventListener: (k, f) => { (on[k] ??= []).push(f); } };
  const request = async () => {
    if (env.refuse) throw new Error('NotAllowedError');
    const w = { live: true, subs: [], addEventListener: (k, f) => w.subs.push(f), release: async () => { if (w.live) { w.live = false; w.subs.forEach((f) => f()); } } };
    locks.push(w); return w;
  };
  const fire = (k) => (on[k] || []).forEach((f) => f());
  env.a = createAwake({ nav: support ? { wakeLock: { request } } : {}, doc, store: { getItem: (k) => data[k], setItem: (k, v) => { data[k] = v; } },
    now: () => t, later: (f, ms) => { timers.set(++id, [t + ms, f]); return id; }, cancel: (i) => timers.delete(i) });
  env.live = () => locks.filter((w) => w.live).length;
  env.touch = async () => { fire('pointerdown'); fire('click'); await flush(); };
  env.show = async (v) => { doc.visibilityState = v ? 'visible' : 'hidden'; if (!v) for (const w of locks) await w.release(); fire('visibilitychange'); await flush(); };
  env.pass = async (ms) => { t += ms; for (const [i, [at, f]] of [...timers]) if (at <= t) { timers.delete(i); f(); } await flush(); };
  return env;
}

test('liga ao abrir o jogo e nunca acumula travas', async () => {
  const e = setup(); await flush();
  assert.equal(e.live(), 1);
  await e.touch(); await e.touch();
  assert.equal(e.live(), 1); assert.equal(e.locks.length, 1);
});
test('sai do app e volta: pede de novo', async () => {
  const e = setup(); await flush();
  await e.show(false); assert.equal(e.live(), 0);
  await e.show(true); assert.equal(e.live(), 1);
});
test('5 minutos sem toque: solta; o próximo toque religa', async () => {
  const e = setup(); await flush();
  await e.pass(IDLE_MS - 1000); await e.touch();
  await e.pass(IDLE_MS - 1000); assert.equal(e.live(), 1);
  await e.pass(1000); assert.equal(e.live(), 0);
  await e.touch(); assert.equal(e.live(), 1);
});
test('na batalha não solta por falta de toque; depois dela, volta a contar', async () => {
  const e = setup(); await flush();
  e.a.setBattle(true); await e.pass(IDLE_MS * 3); assert.equal(e.live(), 1);
  e.a.setBattle(false); await e.pass(IDLE_MS - 1000); assert.equal(e.live(), 1);
  await e.pass(1000); assert.equal(e.live(), 0);
});
test('recusado: avisa e tenta de novo no toque', async () => {
  const e = setup({ refuse: true }); const seen = []; e.a.subscribe((s) => seen.push(s)); await flush();
  assert.equal(e.a.status(), 'refused');
  e.refuse = false; await e.touch();
  assert.equal(e.live(), 1); assert.deepEqual(seen, ['refused', 'on']);
});
test('trava que caiu sozinha volta sem precisar de toque', async () => {
  const e = setup(); await flush();
  await e.locks[0].release(); assert.equal(e.live(), 0);
  await e.pass(5000); assert.equal(e.live(), 1);
});
test('desligada na opção: solta, guarda a escolha e o toque não religa', async () => {
  const e = setup(); await flush();
  e.a.set(false); await flush(); await e.touch();
  assert.equal(e.live(), 0); assert.equal(e.data['put-tela-ligada'], '0');
  const f = setup({ saved: '0' }); await flush(); await f.touch(); assert.equal(f.locks.length, 0);
  f.a.set(true); await flush(); assert.equal(f.live(), 1);
});
test('desligar com o pedido ainda no ar não deixa trava presa', async () => {
  const e = setup(); e.a.set(false); await flush(); await flush();
  assert.equal(e.live(), 0);
});
test('sem suporte: não quebra', async () => {
  const e = setup({ support: false }); await e.touch(); assert.equal(e.a.status(), 'unsupported');
});
