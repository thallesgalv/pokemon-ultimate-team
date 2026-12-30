// Grade de cartas: só as fileiras na tela (e a folga) são montadas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STRIDE, rowsOf, windowRows } from '../src/grid-window.js';

test('em qualquer posição, tudo o que está na tela está montado, e pouco além disso', () => {
  const rows = rowsOf(251), H = 844;
  assert.equal(rows, 84);
  for (let y = -300; y <= rows * STRIDE; y += 37) {
    const [a, b] = windowRows(-y, H, rows);
    for (let r = 0; r < rows; r++) {
      const visible = (r + 1) * STRIDE > y && r * STRIDE < y + H;
      if (visible) assert.ok(r >= a && r < b, 'fileira ' + r + ' em ' + y);
    }
    assert.ok(b - a <= 11);
  }
});
test('lista vazia ou menor que a tela', () => {
  assert.deepEqual(windowRows(300, 844, 0), [0, 0]);
  assert.deepEqual(windowRows(300, 844, 2), [0, 2]);
});
