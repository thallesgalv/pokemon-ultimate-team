import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { ANIMATED, STILL, trainerSpriteOf } from '../src/trainer-sprites.js';
import { TRAINER_CLASSES } from '../src/league.js';

test('cada sprite é de um treinador que existe, tem arquivo, e os animados têm quadros', () => {
  const dir = new URL('../public/assets/trainer-sprites/', import.meta.url);
  const all = ANIMATED.concat(STILL);
  assert.deepEqual(readdirSync(dir).sort(), all.map((id) => id + '.webp').sort());
  all.forEach((id) => {
    assert.ok(TRAINER_CLASSES.some((c) => c.id === id), id);
    assert.equal(readFileSync(new URL(id + '.webp', dir)).includes('ANMF'), ANIMATED.includes(id), id);
  });
  assert.equal(trainerSpriteOf('jessie_james'), null);
});
