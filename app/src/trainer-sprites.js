// Treinadores com sprite de corpo inteiro (app/public/assets/trainer-sprites/<id>.webp, 88×88, feitos por
// packages/data/scripts/build-trainer-sprites.mjs). Aparecem em Em andamento e em Antes da batalha.
// ANIMATED: os que se mexem, de HeartGold/SoulSilver e Black 2/White 2. STILL: os que só têm versão parada.
export const ANIMATED = ['brock', 'misty', 'lt_surge', 'erika', 'koga', 'sabrina', 'blaine', 'giovanni', 'gary',
  'falkner', 'bugsy', 'whitney', 'morty', 'chuck', 'jasmine', 'pryce', 'clair', 'will', 'bruno', 'karen', 'lance',
  // Black 2/White 2 (borracha: Cyrus, de Platinum). Alguns usam o sprite de outra classe
  'careca', 'beauty', 'black_belt', 'borracha', 'breeder', 'corey', 'fisherman', 'hiker',
  'jake', 'luquinhas', 'neesha', 'potro', 'raymond', 'scientist', 'swimmer', 'youngster',
  'agatha', 'lorelei']; // artes de fã (CREDITS.md)
export const STILL = ['oak', 'sailor', 'rocket',
  'guitarist', 'fire_breather', 'skier', 'channeler', 'gardener', 'farmer', 'ruin_maniac',
  'beast_tamer', // Tamer, com o chicote: FireRed/LeafGreen
  // sem sprite próprio nesses jogos: usam o de outra classe ou personagem
  'fergus', 'garra', 'mureta', 'caioshow', 'kimono_girl',
  'jessie_james', 'ash', 'richie', 'tracey']; // artes de fã (CREDITS.md)
export const trainerSpriteOf = (id) => (ANIMATED.includes(id) || STILL.includes(id) ? 'assets/trainer-sprites/' + id + '.webp' : null);
