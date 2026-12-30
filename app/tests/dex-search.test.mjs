// Busca da Pokédex: nome, nº e tipo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchDex } from '../src/dex-search.js';
import { DATA } from '../src/species-data.js';

const TYPES = { bug: 'Inseto', water: 'Água', psychic: 'Psíquico' };
const names = (q) => searchDex(q, DATA, TYPES).map((o) => o.name);

test('campo vazio mostra os tipos e todos os Pokémon', () => assert.equal(names(' ').length, 3 + DATA.length));
test('ignora acentos, maiúsculas e pontuação', () => {
  assert.equal(names('agua')[0], 'Água');
  assert.equal(names('PSÍQ')[0], 'Psíquico');
  assert.equal(searchDex('farfetchd', DATA, TYPES)[0].id, 83);
  assert.equal(searchDex("farfetch'd", DATA, TYPES)[0].id, 83);
});
test('quem começa com o texto vem primeiro', () => assert.deepEqual(names('mew'), ['Mewtwo', 'Mew']));
test('busca pelo nº', () => {
  assert.equal(names('25')[0], 'Pikachu');
  assert.deepEqual(names('#025'), ['Pikachu']);
});
test('sem resultado', () => { assert.deepEqual(names('xyzxyz'), []); assert.deepEqual(names('??'), []); });
