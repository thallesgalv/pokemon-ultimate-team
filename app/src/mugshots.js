// Treinadores com foto (app/public/assets/trainers/<id>.webp, feitas por packages/data/scripts/build-mugshots.mjs).
// Quem não está aqui mostra o ícone do tipo mais comum do time.
export const MUGSHOTS = ['ash', 'brock', 'misty', 'erika', 'gary', 'giovanni', 'jessie_james', 'koga', 'lt_surge', 'oak', 'blaine', 'sabrina',
  'bruno', 'bugsy', 'chuck', 'clair', 'corey', 'falkner', 'lorelei', 'morty', 'neesha', 'pryce', 'raymond', 'agatha', 'fergus', 'lance', 'whitney', 'jasmine',
  'drake', 'rudy', 'richie', 'vincent', 'harrison', 'kimono_girl', 'tracey'];
export const mugshotOf = (id) => (MUGSHOTS.includes(id) ? 'assets/trainers/' + id + '.webp' : null);
