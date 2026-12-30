// Opções da busca da Pokédex: tipos e Pokémon que combinam com o texto, sem ligar para acentos, maiúsculas ou pontuação.
// Quem começa com o texto vem antes de quem só o contém. Só dígitos (com ou sem #) buscam pelo nº.
const norm = (s) => s.normalize('NFD').replace(/♀/g, ' f').replace(/♂/g, ' m').toLowerCase().replace(/[^a-z0-9]/g, '');

export function searchDex(text, data, typeNames) {
  const all = Object.keys(typeNames).map((type) => ({ type, name: typeNames[type] })).concat(data.map((d) => ({ id: d[0], name: d[1], d })));
  if (!text.trim()) return all;
  const q = norm(text);
  if (!q) return [];
  if (/^\d+$/.test(q)) {
    const n = String(Number(q));
    return all.filter((o) => o.id && (q[0] === '0' ? String(o.id).padStart(3, '0') : String(o.id)).startsWith(q))
      .sort((a, b) => (b.id === Number(n)) - (a.id === Number(n)) || a.id - b.id);
  }
  const hits = all.map((o) => ({ o, at: norm(o.name).indexOf(q) })).filter((x) => x.at >= 0);
  return hits.filter((x) => x.at === 0).concat(hits.filter((x) => x.at > 0)).map((x) => x.o);
}
