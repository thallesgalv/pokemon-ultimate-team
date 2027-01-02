# Pokémon Ultimate Team

O jogo, em React + Vite. Progresso salvo no aparelho (localStorage).

## Rodar

    npm install
    npm run dev      # desenvolvimento
    npm run build    # gera dist/ (site estático)
    npm test         # testes das regras do jogo
    npm run test:fetch  # baixa de novo a referência da PokeAPI (tests/fixtures/)

## Estrutura

- `src/screens/` — as telas: time, batalhar, pacote, pokedex e conquistas (Perfil). É aqui que se edita.
- `src/*.js` — regras e dados, sem tela (`battle.js`, `cup-trainers.js`, `rewards.js`, `league.js`, `save.js`…).
- `src/App.jsx` — navegação por hash (#time, #batalhar, #pacote, #pokedex, #perfil); cada tela é baixada à parte.
- `tests/` — testes das regras (`node:test`).
- `public/assets/` — sprites, retratos e insígnias.
- `prototipo/` e `tools/convert.py` — o protótipo original, só como histórico. Não rode `npm run convert`:
  ele sobrescreveria as telas.

Como desenvolver: `../DOCS/DIRETRIZES.md`. Como lançar uma versão: `../DOCS/RELEASES.md`.
