# Releases

**Regra: todo commit na `main` é uma release**, com a tag `vX.Y.Z` da versão do
jogo. O site só é publicado a partir dessas tags.

## Como lançar

1. Faça as mudanças.
2. Em `app/CHANGELOG.md`, na seção **Não lançado**, escreva um item por mudança
   visível, pensando no jogador (é isso que aparece no jogo).
3. Rode, na raiz do projeto:

   ```
   npm run release             # padrão: minor, 0.1.0 → 0.2.0
   ```

   **Todo commit é uma minor**, a não ser que o Thalles peça outra coisa:

   ```
   npm run release -- patch    # 0.2.0 → 0.2.1
   npm run release -- major    # 0.2.0 → 1.0.0
   npm run release -- 1.0.0    # versão exata
   ```

   Use `--dry-run` para só ver o que seria feito.

O script roda os testes (se algum falhar, para sem alterar nada), sobe a versão em `app/package.json`, transforma **Não lançado** em
`## vX.Y.Z — data`, roda o build, faz **um commit** `release: vX.Y.Z` com tudo o
que mudou, cria a tag e envia a `main` e a tag juntas.

Não use `git commit` / `git push` direto na `main`: o commit ficaria sem tag.

## O que acontece depois do push

- **Deploy GitHub Pages** (`.github/workflows/pages.yml`) roda com a tag:
  confere que a tag bate com `app/package.json`, roda os testes, gera o build, publica em
  https://thallesgalv.github.io/pokemon-ultimate-team/ e cria a release no GitHub
  com as notas do changelog.
- **Release check** (`.github/workflows/release-check.yml`) roda em todo push na
  `main` e falha se o commit não tiver a tag da versão.

## No jogo

A versão (`app/package.json`) aparece no cabeçalho fixo. Tocar nela abre o
modal **Novidades**, que lê `app/CHANGELOG.md`. A seção **Não lançado** não
aparece no jogo.

## Mudanças internas

O que o jogador não vê (ferramentas, páginas locais, processo) vai em
`DOCS/CHANGELOG_INTERNO.md`, também em **Não lançado**. Não aparece no jogo nem
nas notas da release; o `npm run release` só move os itens para a versão. A
release continua precisando de pelo menos um item em `app/CHANGELOG.md`.

**`/trainers`** (`app/trainers.html`): catálogo dos treinadores, só com
`npm run dev`. Não entra no build publicado.

## Numeração

A primeira versão foi a `v0.0.1`. Daí em diante cada release sobe a minor
(`v0.1.0`, `v0.2.0`, …). `patch` e `major` só quando pedido explicitamente.

## Atualização no app instalado (PWA)

- O build publica `version.json` com a versão do site.
- O jogo aberto confere esse arquivo ao voltar para a tela, ao ganhar foco e a
  cada 5 minutos. Se a versão no ar for outra, aparece a faixa **Nova versão
  disponível** com o botão **Atualizar** (recarrega o jogo).
- O service worker busca sempre na rede primeiro, então abrir ou recarregar já
  traz a versão nova; o cache só é usado offline.
- Na primeira abertura depois de atualizar, o modal **Novidades** abre sozinho
  uma vez.
- O progresso do jogador (localStorage) não é afetado pela atualização.
