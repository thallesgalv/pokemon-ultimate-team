// Ajustes no save de versões anteriores. Roda uma vez ao abrir o jogo, antes das telas.
const SAVE_KEY = 'put-prototipo-v1';

// conquistas renomeadas: sem trocar o nome no save, quem já fez receberia o toast e a essência de novo
const RENAMED = { 'Planalto Indigo': 'Elite 4: Kanto', 'Pokédex lendária completa': 'Pokédex épica completa' };

export function migrateSave(s) {
  const patch = {};
  // quem já tinha vencido a Copa Diamante antes de o status existir começa como Campeão Mundial
  if (s.worldChampion === undefined && s.cups && Array.isArray(s.cups.won)) patch.worldChampion = !!s.cups.won[7];
  if (Array.isArray(s.achSeen) && s.achSeen.some((n) => RENAMED[n])) patch.achSeen = s.achSeen.map((n) => RENAMED[n] || n);
  return Object.keys(patch).length ? Object.assign({}, s, patch) : s;
}

try {
  const s = JSON.parse(window.localStorage.getItem(SAVE_KEY) || '{}') || {};
  const next = migrateSave(s);
  if (next !== s) window.localStorage.setItem(SAVE_KEY, JSON.stringify(next));
} catch (e) { /* sem localStorage */ }
