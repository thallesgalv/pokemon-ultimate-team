// Abertura de pacotes (1, ou 2 no pacote duplo). Regras puras, sem tela nem save.
// Cada pacote: { drawn: [3 cartas], options: [3 cartas], revealed: [3], picked: null | 0–2 }.
// A abertura em andamento fica em save.opening ({ at, pack, stage, packs }) até a última escolha: fechar o app não perde nada.

// Marca as repetidas na ordem em que as cartas saem: primeiro as 3 de cada pacote, depois as escolhas.
// owned(id) = raridade que o jogador já tem (−1 = nenhuma).
// c.dup = já tem nessa raridade ou acima (vira essência); c.from = raridade que ele tinha, se a carta sobe.
export function markPacks(packs, owned) {
  const top = {};
  const mark = (c) => {
    const mine = Math.max(owned(c.id), c.id in top ? top[c.id] : -1);
    const dup = mine >= c.rarity;
    return Object.assign({}, c, { dup, from: !dup && mine >= 0 ? mine : null });
  };
  const take = (c) => { if (!c.dup) top[c.id] = c.rarity; };
  const drawn = packs.map((p) => p.drawn.map((c) => { const m = mark(c); take(m); return m; }));
  return packs.map((p, i) => {
    const options = p.options.map(mark);
    if (p.picked !== null) take(options[p.picked]);
    return Object.assign({}, p, { drawn: drawn[i], options });
  });
}

// posição da opção que rende mais essência
export const bestOption = (options, essence) => options.reduce((b, c, k) => (essence(c) > essence(options[b]) ? k : b), 0);

// Pacote duplo: onde as 3 opções são repetidas, já vem marcada a de maior essência (dá para trocar).
export const preselect = (packs, essence) => (packs.length < 2 ? packs : packs.map((p) => (p.picked === null && p.options.every((c) => c.dup)
  ? Object.assign({}, p, { picked: bestOption(p.options, essence) }) : p)));

// todas as cartas que entram na coleção
export const gotCards = (packs) => packs.flatMap((p) => p.drawn.concat(p.picked === null ? [] : [p.options[p.picked]]));
