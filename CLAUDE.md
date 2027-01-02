# Pokémon Ultimate Team

- O jogo fica em `app/` (React + Vite). `npm run dev` na raiz roda local.
- `app/src/screens/*.jsx` é o código das telas; edite direto aí. O
  `app/prototipo/` é o protótipo original e não está mais em sincronia (não rode
  `npm run convert`, ele sobrescreveria as telas).
- **Todo commit na `main` é uma release com tag.** Para commitar/publicar, use a
  skill `release` (`npm run release`), nunca `git commit` + `git push` direto.
  Todo commit é uma **minor** (padrão), salvo pedido explícito. Veja `DOCS/RELEASES.md`.
- Toda mudança visível ao jogador ganha um item em `app/CHANGELOG.md` → `## Não lançado`.
- **Depois de cada mudança pedida, pergunte se deve soltar uma release**
  (versão + changelog + commit + publish). Não lance nada sem o "sim" do Thalles.
  Enquanto isso, deixe o item do changelog pronto em `## Não lançado`.
- **Antes de criar, mudar ou corrigir algo no jogo, use a skill `feature`.** Os critérios
  (pilares, metas de performance, lista "Pronto quando") estão em `DOCS/DIRETRIZES.md`.
- O jogo é **só mobile**: confira em 390×844 e 360×640 e mostre os prints da UI no final.
- Dúvida que muda o resultado: pergunte antes de programar.
- Biblioteca nova no jogo só com o "sim" do Thalles, com o peso em KB gzip.
