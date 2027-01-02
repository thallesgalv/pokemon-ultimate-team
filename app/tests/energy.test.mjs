// Energia: +100 às 7h e às 19h (hora local), até 400.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENERGY_MAX, energyAt, nextDrop, fullAt, dropLabel } from '../src/energy.js';

const at = (day, h, m = 0) => new Date(2027, 0, day, h, m).getTime();

test('sem save, a energia começa cheia', () => assert.equal(energyAt(null, at(1, 12)), ENERGY_MAX));

test('só recarrega nos horários fixos, 100 por vez', () => {
  const e = { v: 10, t: at(1, 8) };
  assert.equal(energyAt(e, at(1, 18, 59)), 10);
  assert.equal(energyAt(e, at(1, 19)), 110);
  assert.equal(energyAt(e, at(2, 6, 59)), 110);
  assert.equal(energyAt(e, at(2, 7)), 210);
});

test('não recebe duas vezes o mesmo horário', () => assert.equal(energyAt({ v: 189, t: at(1, 19) }, at(1, 23)), 189));

test('nunca passa do máximo, nem com save de quando ele era 540', () => {
  assert.equal(energyAt({ v: 350, t: at(1, 8) }, at(1, 20)), 400);
  assert.equal(energyAt({ v: 0, t: at(1, 8) }, at(30, 8)), 400);
  assert.equal(energyAt({ v: 540, t: at(1, 8) }, at(1, 9)), 400);
  assert.equal(energyAt({ v: 540, t: at(5, 8) }, at(1, 8)), 400); // relógio atrasado
});

test('relógio atrasado não dá nem tira energia', () => assert.equal(energyAt({ v: 50, t: at(5, 8) }, at(1, 8)), 50));

test('próxima recarga e energia cheia', () => {
  assert.equal(nextDrop(at(1, 6)), at(1, 7));
  assert.equal(nextDrop(at(1, 7)), at(1, 19));
  assert.equal(nextDrop(at(1, 20)), at(2, 7));
  assert.equal(dropLabel(at(1, 12)), '19h');
  assert.equal(fullAt(0, at(1, 8)), at(3, 7));
  assert.equal(fullAt(301, at(1, 8)), at(1, 19));
  assert.equal(fullAt(ENERGY_MAX, at(1, 8)), at(1, 8));
});
