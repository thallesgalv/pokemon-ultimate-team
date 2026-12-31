// Energia: +180 às 7h e às 19h (hora local), até 540.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENERGY_MAX, energyAt, nextDrop, fullAt, dropLabel } from '../src/energy.js';

const at = (day, h, m = 0) => new Date(2027, 0, day, h, m).getTime();

test('sem save, a energia começa cheia', () => assert.equal(energyAt(null, at(1, 12)), ENERGY_MAX));

test('só recarrega nos horários fixos, 180 por vez', () => {
  const e = { v: 10, t: at(1, 8) };
  assert.equal(energyAt(e, at(1, 18, 59)), 10);
  assert.equal(energyAt(e, at(1, 19)), 190);
  assert.equal(energyAt(e, at(2, 6, 59)), 190);
  assert.equal(energyAt(e, at(2, 7)), 370);
});

test('não recebe duas vezes o mesmo horário', () => assert.equal(energyAt({ v: 189, t: at(1, 19) }, at(1, 23)), 189));

test('para no máximo, e o que passou dele (debug) não some', () => {
  assert.equal(energyAt({ v: 500, t: at(1, 8) }, at(1, 20)), 540);
  assert.equal(energyAt({ v: 0, t: at(1, 8) }, at(30, 8)), 540);
  assert.equal(energyAt({ v: 600, t: at(1, 8) }, at(3, 8)), 600);
});

test('relógio atrasado não dá nem tira energia', () => assert.equal(energyAt({ v: 50, t: at(5, 8) }, at(1, 8)), 50));

test('próxima recarga e energia cheia', () => {
  assert.equal(nextDrop(at(1, 6)), at(1, 7));
  assert.equal(nextDrop(at(1, 7)), at(1, 19));
  assert.equal(nextDrop(at(1, 20)), at(2, 7));
  assert.equal(dropLabel(at(1, 12)), '19h');
  assert.equal(fullAt(0, at(1, 8)), at(2, 19));
  assert.equal(fullAt(361, at(1, 8)), at(1, 19));
  assert.equal(fullAt(ENERGY_MAX, at(1, 8)), at(1, 8));
});
