import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { MUGSHOTS, mugshotOf } from '../src/mugshots.js';
import { TRAINER_CLASSES } from '../src/league.js';

test('cada foto é de um treinador que existe e tem arquivo', () => {
  const dir = new URL('../public/assets/trainers/', import.meta.url);
  MUGSHOTS.forEach((id) => {
    assert.ok(TRAINER_CLASSES.some((c) => c.id === id), id);
    assert.ok(existsSync(new URL(id + '.webp', dir)), id);
  });
  assert.equal(readdirSync(dir).length, MUGSHOTS.length);
  assert.equal(mugshotOf('fisherman'), null);
});
