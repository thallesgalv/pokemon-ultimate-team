// Treinadores com sprite de corpo inteiro (app/public/assets/trainer-sprites/<id>.webp, 88×88, feitos por
// packages/data/scripts/build-trainer-sprites.mjs). Aparecem em Em andamento e em Antes da batalha.
// ANIMATED: os que se mexem, todos de HeartGold/SoulSilver. STILL: os que só têm versão parada.
export const ANIMATED = ['brock', 'misty', 'lt_surge', 'erika', 'koga', 'sabrina', 'blaine', 'giovanni', 'gary',
  'falkner', 'bugsy', 'whitney', 'morty', 'chuck', 'jasmine', 'pryce', 'clair', 'will', 'bruno', 'karen', 'lance',
  'ash']; // Ash usa o Red
export const STILL = ['oak', 'fisherman', 'sailor', 'hiker', 'black_belt', 'swimmer', 'breeder', 'scientist', 'beauty', 'rocket',
  'youngster', 'guitarist', 'fire_breather', 'skier', 'channeler', 'gardener', 'farmer', 'ruin_maniac', 'beast_tamer',
  'lorelei', 'agatha', // FireRed/LeafGreen
  // sem sprite próprio nesses jogos: usam o de outra classe ou personagem
  'corey', 'neesha', 'fergus', 'potro', 'garra', 'careca', 'borracha', 'luquinhas', 'mureta', 'caioshow', 'kimono_girl'];
export const trainerSpriteOf = (id) => (ANIMATED.includes(id) || STILL.includes(id) ? 'assets/trainer-sprites/' + id + '.webp' : null);
