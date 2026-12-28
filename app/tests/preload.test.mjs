import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { SPRITE_SHEET } from '../src/preload.js';

test('a folha de retratos pré-carregada é a mesma que as telas usam', () => {
  const dir = new URL('../src/screens/', import.meta.url);
  readdirSync(dir).forEach((f) => {
    const urls = readFileSync(new URL(f, dir), 'utf8').match(/assets\/sprites\.png[^)]*/g) || [];
    urls.forEach((u) => assert.equal(u, SPRITE_SHEET, f));
  });
});
