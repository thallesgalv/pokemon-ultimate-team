// Deslizar entre abas: quando troca, para que lado, e as pontas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { swipeTarget } from '../src/swipe-tabs.js';

test('para a esquerda avança, para a direita volta', () => {
  assert.equal(swipeTarget(-80, 500, 1, 3), 2);
  assert.equal(swipeTarget(80, 500, 1, 3), 0);
});
test('movimento curto e lento não troca; curto e rápido troca', () => {
  assert.equal(swipeTarget(-40, 500, 1, 3), 1);
  assert.equal(swipeTarget(-40, 80, 1, 3), 2);
  assert.equal(swipeTarget(-15, 10, 1, 3), 1);
});
test('nas pontas fica onde está', () => {
  assert.equal(swipeTarget(200, 200, 0, 3), 0);
  assert.equal(swipeTarget(-200, 200, 2, 3), 2);
});
