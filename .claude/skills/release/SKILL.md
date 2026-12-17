---
name: release
description: Commit, tag e deploy do Pokémon Ultimate Team. Use SEMPRE que for commitar, fazer push, publicar, lançar versão ou fazer deploy neste repositório — todo commit na main é uma release com tag vX.Y.Z, feita só pelo `npm run release`.
---

# Release do Pokémon Ultimate Team

Todo commit na `main` é uma release com tag `vX.Y.Z`. Nunca rode `git commit` ou
`git push` direto na `main`. Detalhes em `DOCS/RELEASES.md`.

**Só lance com autorização.** Depois de cada mudança pedida, pergunte ao
usuário se deve soltar a release (versão, changelog, commit e publish). Só siga
os passos abaixo depois do "sim".

## Passos

1. Confira o que mudou (`git status`, `git diff`).
2. Edite `app/CHANGELOG.md`, seção `## Não lançado`: um item `- ` por mudança
   visível, em português, escrito para o jogador (aparece no modal Novidades do
   jogo). Nada de nomes de arquivo ou jargão técnico.
3. Nível: **todo commit é `minor`** (o padrão do script). Use `patch`, `major`
   ou uma versão exata só se o usuário pedir explicitamente.
4. Rode na raiz, com `--dry-run` primeiro para conferir:

   ```
   npm run release -- --dry-run
   npm run release -- --trailer "Co-Authored-By: <linha de atribuição>"
   ```

   Passe cada linha de atribuição de commit exigida na sessão como um
   `--trailer`.
5. Acompanhe o deploy: `gh run list -L 2` e `gh run watch <id> --exit-status`.
   Confirme que o site respondeu com a versão nova.

## Se der errado

- "nenhum item em Não lançado": escreva o changelog antes.
- "atrás do origin": `git pull --rebase` e rode de novo.
- Build falhou: o script para antes de commitar; arrume e rode de novo.
- Deploy recusou a tag: o ambiente `github-pages` precisa aceitar tags `v*`
  (Settings → Environments → github-pages).
