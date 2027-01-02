---
name: feature
description: Processo de desenvolvimento do Pokémon Ultimate Team. Use SEMPRE que for criar, mudar ou corrigir algo no jogo (tela, regra, balanceamento, efeito visual, asset, biblioteca, performance, bug ou refatoração em app/), antes de escrever código. Cobre perguntas, plano, TDD, mobile, performance, prints da UI e entrega.
---

# Feature no Pokémon Ultimate Team

Leia `DOCS/DIRETRIZES.md` antes de começar: lá estão os critérios e as metas. Aqui está a
ordem do trabalho. Mudança pequena (texto, cor, número) pula o plano, mas não a verificação.

## 1. Entender

- Leia o trecho do `DOCS/GAME_DESIGN.md` e o código envolvidos.
- Escreva a frase de valor e os critérios de aceite.
- Dúvida que muda o resultado (regra, economia, visual): pergunte antes de programar, tudo de
  uma vez e com uma recomendação. O resto, decida e avise.

## 2. Planejar

- Procure o que já existe para reaproveitar.
- Diga em poucas linhas: módulos tocados, testes, e riscos para save, peso e rolagem.
- Espere o "sim" do Thalles se houver tela nova, mudança de economia ou de formato do save,
  biblioteca nova ou troca de stack.

## 3. Construir

1. Regra em módulo puro em `app/src/`, com TDD em `app/tests/` (bug: primeiro o teste que o reproduz).
2. Tela em `app/src/screens/`, só com exibição e ações. Nunca rode `npm run convert`.
3. Mudou o save: migração em `migrate.js` e teste com save antigo.

## 4. Verificar

Testes, build e prints não dependem um do outro: rode em paralelo.

- **Testes:** `npm test` em `app/`.
- **Build e peso:** `npm run build` em `app/`. Compare o gzip do JS e do CSS com o de antes da mudança.
- **Prints** das telas alteradas, em 390×844 e 360×640. Suba `npx vite --port 5199 --strictPort`
  em `app/`, em segundo plano, e para cada tela e tamanho:

  ```
  npx -y playwright@1.66.1 screenshot --viewport-size=390,844 --load-storage=<save.json> \
    --wait-for-timeout=2500 "http://localhost:5199/#time" <pasta-temporária>/time-390.png
  ```

  - Telas: `#time`, `#batalhar`, `#pacote`, `#pokedex`, `#perfil`.
  - Save de exemplo (a chave de `own` é `número:raridade`, com raridade 0 a 2; a porta tem que ser a mesma):

    ```json
    {"cookies":[],"origins":[{"origin":"http://localhost:5199","localStorage":[{"name":"put-prototipo-v1","value":"{\"gold\":98765,\"essence\":5000,\"own\":{\"25:2\":1,\"6:1\":1,\"1:0\":1},\"team\":[{\"id\":25,\"rarity\":2},{\"id\":6,\"rarity\":1},{\"id\":1,\"rarity\":0},null,null,null]}"}]}]}
    ```

  - Salve prints e save **fora do repositório**: a release commita tudo que estiver na pasta.
  - Falta o navegador? `npx playwright@1.66.1 install chromium`.
  - Estado que exige toque (modal, batalha): use um script temporário do Playwright, também fora do repositório.
  - **Abra cada print e olhe:** corte, sobreposição, texto estourado, botão fora do alcance.
  - Encerre só o servidor que você abriu.
- **Lista ou efeito visual:** confira a rolagem com CPU 4× mais lenta. Print não prova fluidez; se
  não mediu, diga.

## 5. Revisar

Leia o próprio diff contra a lista "Pronto quando" das diretrizes e corrija antes de entregar.

## 6. Entregar

- Item em `app/CHANGELOG.md` → `## Não lançado` se o jogador percebe a mudança; senão, em
  `DOCS/CHANGELOG_INTERNO.md`.
- Resumo curto: o que mudou, resultado dos testes, peso antes → depois, e o que ficou sem verificar.
- Mostre os prints, com o caminho completo de cada um.
- Sugira no máximo 3 melhorias que ficaram de fora.
- Pergunte se deve soltar a release. Com o "sim", use a skill `release`.
