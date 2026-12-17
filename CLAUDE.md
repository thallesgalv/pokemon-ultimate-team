# Pokémon Ultimate Team

- O jogo fica em `app/` (React + Vite). `npm run dev` na raiz roda local.
- `app/src/screens/*.jsx` é o código das telas; edite direto aí. O
  `app/prototipo/` é o protótipo original e não está mais em sincronia (não rode
  `npm run convert`, ele sobrescreveria as telas).
- **Todo commit na `main` é uma release com tag.** Para commitar/publicar, use a
  skill `release` (`npm run release`), nunca `git commit` + `git push` direto.
  Todo commit é uma **minor** (padrão), salvo pedido explícito. Veja `DOCS/RELEASES.md`.
- Toda mudança visível ao jogador ganha um item em `app/CHANGELOG.md` → `## Não lançado`.
