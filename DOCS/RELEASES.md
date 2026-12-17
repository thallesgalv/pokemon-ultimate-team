# Releases

**Regra: todo commit na `main` é uma release**, com a tag `vX.Y.Z` da versão do
jogo. O site só é publicado a partir dessas tags.

## Como lançar

1. Faça as mudanças.
2. Em `app/CHANGELOG.md`, na seção **Não lançado**, escreva um item por mudança
   visível, pensando no jogador (é isso que aparece no jogo).
3. Rode, na raiz do projeto:

   ```
   npm run release -- patch    # correção:           1.1.0 → 1.1.1
   npm run release -- minor    # novidade:           1.1.0 → 1.2.0
   npm run release -- major    # mudança grande/quebra save: 1.1.0 → 2.0.0
   ```

   Use `--dry-run` para só ver o que seria feito.

O script sobe a versão em `app/package.json`, transforma **Não lançado** em
`## vX.Y.Z — data`, roda o build, faz **um commit** `release: vX.Y.Z` com tudo o
que mudou, cria a tag e envia a `main` e a tag juntas.

Não use `git commit` / `git push` direto na `main`: o commit ficaria sem tag.

## O que acontece depois do push

- **Deploy GitHub Pages** (`.github/workflows/pages.yml`) roda com a tag:
  confere que a tag bate com `app/package.json`, gera o build, publica em
  https://thallesgalv.github.io/pokemon-ultimate-team/ e cria a release no GitHub
  com as notas do changelog.
- **Release check** (`.github/workflows/release-check.yml`) roda em todo push na
  `main` e falha se o commit não tiver a tag da versão.

## No jogo

A versão (`app/package.json`) aparece no cabeçalho fixo. Tocar nela abre o
modal **Novidades**, que lê `app/CHANGELOG.md`. A seção **Não lançado** não
aparece no jogo.

## Qual número subir

| Mudou…                                         | Use     |
|------------------------------------------------|---------|
| Só correção, texto, ajuste visual              | `patch` |
| Tela, função, carta, torneio novos             | `minor` |
| Algo que zera ou quebra o progresso salvo      | `major` |
