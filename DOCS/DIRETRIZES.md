# Diretrizes de desenvolvimento

Como construir uma feature no Pokémon Ultimate Team. O passo a passo que o Claude segue
está na skill `feature` (`.claude/skills/feature/SKILL.md`); aqui ficam os critérios.
Regras do jogo: [GAME_DESIGN.md](GAME_DESIGN.md). Publicação: [RELEASES.md](RELEASES.md).

🎚️ = número inicial, para ajustar com o uso.

## Os 8 pilares

| # | Pilar | A pergunta que ele responde |
|---|---|---|
| 1 | Valor para o jogador | Isso deixa o jogo melhor, e dá para explicar em uma frase? |
| 2 | Só mobile | Funciona com um polegar, numa tela pequena? |
| 3 | Código limpo | Quem abrir o arquivo daqui a 6 meses entende? |
| 4 | Testes | Se a regra quebrar, um teste avisa? |
| 5 | Performance | Roda liso num celular simples? |
| 6 | Peso e stack | Vale cada KB que o jogador baixa? |
| 7 | Progresso protegido | Quem já joga continua com tudo o que tinha? |
| 8 | Acessibilidade e consistência | Parece parte do mesmo jogo, e todos conseguem usar? |

Se dois pilares brigarem, a ordem é: **progresso protegido → funcionar certo → fluidez →
clareza do código → efeito visual**.

## 1. Valor para o jogador

- Antes do código, escreva em uma frase o que muda para o jogador. Ela vira o item do changelog.
- Faça a menor versão que entrega o valor. O resto vira sugestão, não código.
- Mudou uma regra ou um número do jogo? Atualize o `GAME_DESIGN.md` na mesma entrega.
- Dúvida que muda o resultado (regra, economia, visual) é pergunta **antes** de programar.
  O que tem padrão óbvio se decide e se avisa.

## 2. Só mobile

O jogo é usado apenas no celular, em pé, muitas vezes instalado (PWA). Não se desenha para desktop.

- **Telas de referência:** 390×844 (base do layout) e 360×640 (pequena). Tem que funcionar nas duas.
- **Polegar:** ação principal na metade de baixo; alvo de toque de pelo menos 44×44 px.
- **Nada depende de hover.** Todo gesto (deslizar, arrastar, segurar) tem um botão equivalente.
- **Área segura:** respeite `env(safe-area-inset-*)`. Só o miolo da tela rola; topo e menu ficam parados.
- **Modais** sobem de baixo, no padrão `sheet-bg` do `global.css`, e cabem na tela baixa.
- Gesto lateral não pode atrapalhar a rolagem vertical (`touch-action`).
- Pense em conexão ruim, app em segundo plano e volta depois de horas (energia, versão nova).

## 3. Código limpo

- **Responsabilidade única:** regra de jogo em módulo puro (`app/src/*.js`), sem React nem DOM.
  A tela (`app/src/screens/*.jsx`) só mostra estado e repassa ações. Ex.: `grid-window.js` faz
  as contas e `PagedGrid.jsx` desenha.
- **DRY:** antes de criar, procure o que já existe (`cards.js`, `types.js`, `save.js`, `cardfx.jsx`…).
  Regra de jogo nunca tem duas cópias. Semelhança casual de layout pode esperar a terceira repetição.
- **Simples primeiro:** sem abstração, opção ou parâmetro para um futuro que ninguém pediu.
- Números de balanceamento são constantes com nome, no topo do módulo.
- Comentário explica o **porquê** (limite do aparelho, decisão de design), não o que a linha faz.
- Apague código morto. Refatoração grande é entrega separada da feature.
- **Regra do escoteiro:** `batalhar.jsx` ainda mistura regra e tela (o motor, os adversários e os prêmios já
  saíram para `battle.js`, `cup-trainers.js` e `rewards.js`). Ao mexer numa regra de lá, leve o trecho para um
  módulo testado, sem reescrever o resto.

## 4. Testes

Ferramenta: `node:test`, em `app/tests/*.test.mjs`. Rodar: `npm test` dentro de `app/`.

- **TDD para regra de jogo:** teste que falha → código mínimo que passa → limpeza.
- **Correção de bug** começa por um teste que reproduz o bug.
- Visual não precisa de TDD: a prova é o print nas duas telas de referência.

| O que mudou | O que testar |
|---|---|
| Regra ou conta | caso normal, limites (0, máximo, vazio) e valor inválido |
| Sorteio, pacotes, batalha | semente fixa; em probabilidade, amostra grande com margem |
| Save | save vazio, save antigo, save estragado e rodar duas vezes |
| Dados (Pokémon, treinadores) | invariantes: existe, não repete, o arquivo de imagem está lá |
| Tempo (energia, recarga) | relógio passado como parâmetro, virada de dia e fuso |

- O teste importa o módulo. Nunca recorta o texto de uma tela.
- Teste o **comportamento**, não a implementação: refatorar não deve quebrar teste.
- Teste que falha às vezes é bug. Não repita até passar e não afrouxe o teste para ficar verde.

## 5. Performance

Meça antes e depois. Sem número, não é otimização.

**Metas** 🎚️

| Métrica | Meta |
|---|---|
| Rolagem e animação | 60 fps; nenhum travamento visível com CPU 4× mais lenta |
| Resposta ao toque (INP) | até 200 ms |
| Conteúdo principal visível (LCP) | até 2,5 s em 4G |
| Layout pulando (CLS) | até 0,1 |
| JS inicial (gzip) | até 145 KB (código comum + a primeira tela) |
| Crescimento por feature | até 5 KB gzip; acima disso, justificar |

Referência: 135 KB gzip para abrir em Meu Time (eram 259 KB na v2.18.0, com tudo num arquivo só) e CSS de 2,9 KB.

**Renderização (React)**
- Estado no componente mais baixo possível; uma parte que muda muito não redesenha a tela toda.
- `memo`/`useMemo` onde a medição mostrou ganho, com props estáveis. Não por hábito.
- Lista longa de cartas usa `PagedGrid`; lista longa simples, `content-visibility: auto`.
- `key` estável (id), nunca o índice em lista que muda de ordem.
- Limpe timers, listeners e `requestAnimationFrame` ao sair da tela.
- Conta pesada fora do render, com cache.

**Efeitos visuais**
- Anime só `transform` e `opacity`. Nada de animar `filter`, `box-shadow` ou `background-position`.
- Evite `mix-blend-mode` e `backdrop-filter` em algo que se repete ou se move.
- Efeito contínuo nas cartas entra em `effects.js` (o jogador pode desligar), para durante a
  rolagem e respeita `prefers-reduced-motion`.

**Carregamento**
- Na abertura, só o necessário para a primeira tela. O resto depois, em segundo plano (`preload.js`).
- Cada tela e modal pesado é um arquivo à parte, com `lazyModule` (`lazy-module.js`): baixa quando precisa, o
  resto vem com o app ocioso e a troca não pisca. Não importe uma tela direto de outro módulo.
- Imagem: WebP (ou PNG de paleta em pixel art), no tamanho em que aparece, com `width`/`height`
  e `loading="lazy"` fora da primeira tela. Muitas imagens pequenas juntas: folha de sprites.

**Cache**
- O service worker guarda imagens. Mudou o conteúdo de uma folha? Suba o `?v=` em todos os usos.
- Cache de cálculo só para função pura, com limite de tamanho e regra clara de quando invalidar.

## 6. Peso e stack

**Stack atual:** React 18 + Vite 5, JavaScript, `localStorage`, GitHub Pages, `node:test`.
Só duas dependências no jogo: `react` e `react-dom`. Isso é uma vantagem a proteger.
(A stack da seção 12 do `GAME_DESIGN.md` é proposta para uma versão com servidor.)

Ordem de escolha: **navegador/CSS → código próprio pequeno → biblioteca**. Para uma biblioteca entrar:

1. Resolve algo difícil de acertar por conta própria?
2. Quantos KB gzip soma de verdade (build antes e depois)?
3. Importa só o que usa e pode carregar sob demanda?
4. Está mantida, sem falha conhecida e com licença compatível?
5. Dá para trocar depois sem reescrever telas?

Biblioteca nova no jogo e troca de stack sempre passam pelo Thalles, com peso e alternativa na mesa.

## 7. Progresso protegido

O save vive só no aparelho. Se estragar, não há cópia.

- Nunca renomeie nem mude o sentido de um campo do save sem migração em `migrate.js` e teste.
- Campo novo tem valor padrão: save antigo abre sem erro.
- Migração roda duas vezes sem efeito extra e nunca tira carta, gold, essência ou conquista.
- Leitura e escrita do progresso passam por `save.js`, sempre tolerando falha do `localStorage`.
- Preferência do aparelho (efeitos, filtros) fica em chave própria, fora do save.

## 8. Acessibilidade e consistência

- Contraste mínimo 4,5:1 no texto. Cor nunca é o único sinal: some forma, ícone ou texto.
- Botão é `<button>`, com `aria-label` se só tiver ícone. Modal tem `role="dialog"` e como fechar.
- Texto novo com pelo menos 11 px; leitura corrida, 13 px ou mais. 🎚️
- Reaproveite cores, raios, fontes e componentes das telas atuais.
- Toda tela nova prevê: vazio, carregando, erro/offline, bloqueado e cheio (coleção completa, número grande).
- Textos em português simples, com os mesmos nomes do resto do jogo.

## Processo

| Etapa | Saída |
|---|---|
| 1. Entender | frase de valor, critérios de aceite e perguntas respondidas |
| 2. Planejar | o que reaproveitar, módulos tocados, riscos (save, peso, rolagem) |
| 3. Construir | regra com TDD, depois a tela |
| 4. Verificar | testes, build, peso comparado, prints nas duas telas |
| 5. Revisar | diff lido contra a lista abaixo |
| 6. Entregar | resumo, prints, changelog e a pergunta sobre a release |

O tamanho do processo acompanha o da mudança:

- **Pequena** (texto, cor, ajuste de número): faça, verifique e mostre.
- **Média** (comportamento ou componente novo): todas as etapas, com plano de poucas linhas.
- **Grande** (tela nova, economia, save, biblioteca): plano aprovado antes do código.

## Pronto quando

- [ ] Faz o que foi pedido, e cada critério de aceite foi conferido
- [ ] `npm test` passa, com testes novos para regra nova
- [ ] `npm run build` passa e o peso foi comparado
- [ ] Prints em 390×844 e 360×640 conferidos, incluindo estado vazio e cheio quando fizer sentido
- [ ] Save antigo continua abrindo (se mexeu no save)
- [ ] Rolagem e animação conferidas (se mexeu em lista ou efeito)
- [ ] Sem duplicação, código morto ou `console.log`
- [ ] `app/CHANGELOG.md` e `GAME_DESIGN.md` atualizados quando couber
- [ ] O que não foi verificado está dito no resumo
