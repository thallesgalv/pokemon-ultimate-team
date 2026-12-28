import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { AVATARS, DEFAULT_AVATAR, avatarOf, avatarSrc } from '../src/avatars.js';

test('todo sprite do jogador tem imagem, nome e id único; o padrão é o Red', () => {
  assert.equal(new Set(AVATARS.map((a) => a[0])).size, AVATARS.length);
  AVATARS.forEach((a) => {
    assert.ok(a[1] && [4, 5].includes(a[2]) && ['char', 'class'].includes(a[3]), a[0]);
    assert.ok(existsSync(new URL('../public/' + avatarSrc(a[0]), import.meta.url)), a[0]);
  });
  // só protagonistas, rivais, parceiros e classes: nada de líderes, Elite 4, campeões e chefes de equipe
  ['Brock', 'Misty', 'Blue', 'Lance', 'Cynthia', 'Karen', 'Giovanni', 'Cheren'].forEach((n) => assert.ok(!AVATARS.some((a) => a[1] === n), n));
  assert.equal(avatarOf(null)[1], 'Red');
  assert.equal(avatarOf({ avatar: 'nao-existe' })[0], DEFAULT_AVATAR);
  assert.equal(avatarOf({ avatar: 'g5-n' })[1], 'N');
});
