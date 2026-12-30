// Copa Diamante: treinadores com nome que só cabem nas primeiras rodadas têm prioridade nelas.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CUPS, GENERIC, LEADERS, TRAINER_CLASSES, cupsOf, entrants, spotlightFor } from '../src/league.js';

const ids = (phase) => spotlightFor(CUPS[7], phase).map((c) => c.id);

test('os seis líderes que só cabem na Rodada 1 estão na lista de prioridade dela', () => {
  for (const id of ['lt_surge', 'bugsy', 'falkner', 'whitney', 'pryce', 'jasmine']) assert.ok(ids(0).includes(id), id);
});

test('prioridade: sem genéricos e ninguém em duas rodadas', () => {
  const all = [...ids(0), ...ids(1), ...ids(2)];
  assert.equal(new Set(all).size, all.length);
  assert.ok(all.every((id) => !GENERIC.includes(id)));
  assert.ok(GENERIC.every((id) => TRAINER_CLASSES.some((c) => c.id === id)));
  assert.ok(LEADERS.every((l) => l.cups.includes(7)), 'todo líder alcança a Copa Diamante');
});

test('só a Copa Diamante usa a prioridade', () => {
  assert.deepEqual(CUPS.filter((c) => c.spotlight).map((c) => c.tier), [8]);
});

test('sem nome próprio não entra na Copa Diamante, mas segue nas outras', () => {
  assert.ok(entrants(CUPS[7]).every((c) => !GENERIC.includes(c.id)));
  assert.equal(entrants(CUPS[7]).length, TRAINER_CLASSES.length - GENERIC.length);
  CUPS.slice(0, 7).forEach((cup) => assert.equal(entrants(cup).length, TRAINER_CLASSES.length));
  TRAINER_CLASSES.filter((c) => GENERIC.includes(c.id)).forEach((c) => {
    assert.ok(!cupsOf(c).includes(7), c.name);
    assert.ok(cupsOf(c).length, c.name + ' ficou sem copa');
  });
});
