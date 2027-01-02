# Changelog interno

Mudanças que o jogador não vê: ferramentas, páginas locais, processo. Não aparece no jogo
nem nas notas da release. O `npm run release` move **Não lançado** para a versão lançada.

## Não lançado

## v2.19.0 — 2027-01-02

- Diretrizes de desenvolvimento em `DOCS/DIRETRIZES.md` e skill `feature`, com o processo de cada mudança: perguntas, plano, TDD, performance, mobile e prints.
- O `npm run release` e o deploy rodam os testes e param se algum falhar.
- Regras da batalha saíram de `batalhar.jsx` para `battle.js`, `cup-trainers.js` e `rewards.js`, com testes que importam os módulos em vez de recortar o texto da tela.
- Cada tela e o modal Novidades são arquivos à parte (`lazy-module.js`). Ícones de tipo em WebP. A linha de raridade e nível da carta é um componente só (`CardTier.jsx`).

## v2.16.0 — 2026-12-31

- Página `/trainers`, só no servidor local (`npm run dev`): treinadores, Pokémon que cada um pode usar, copas e rodadas em que aparecem. Lê os arquivos do jogo, então muda junto com eles. Não entra no build publicado.
