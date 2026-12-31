# Pokémon Ultimate Team — Documento de Game Design

> Status: **rascunho v0.1** · Última atualização: 2026-12-20 (raridades, coleção, imunidade e conquistas conforme o jogo na v1.9.0)
>
> Números marcados com 🎚️ são **valores iniciais sugeridos** para balanceamento e devem ser ajustados com testes.
> Itens marcados com ❓ estão na seção [Decisões em aberto](#14-decisões-em-aberto).

---

## Índice

1. [Visão geral](#1-visão-geral)
2. [Acesso e área de admin](#2-acesso-e-área-de-admin)
3. [Navegação (mobile first)](#3-navegação-mobile-first)
4. [Cartas](#4-cartas)
5. [Pokédex](#5-pokédex)
6. [Pacotes](#6-pacotes)
7. [Montagem de time](#7-montagem-de-time)
8. [Simulação de batalha](#8-simulação-de-batalha)
9. [PvE: treinadores, torneios e conquistas](#9-pve-treinadores-e-torneios)
10. [Economia](#10-economia)
11. [Modelo de dados (rascunho)](#11-modelo-de-dados-rascunho)
12. [Stack proposta](#12-stack-proposta)
13. [Roadmap / MVP](#13-roadmap--mvp)
14. [Decisões em aberto](#14-decisões-em-aberto)

---

## 1. Visão geral

**Pitch:** um jogo de navegador de colecionar cartas de Pokémon no estilo *FIFA Ultimate Team*. Você abre pacotes, monta um time de 6 e enfrenta treinadores controlados pelo computador em batalhas simuladas. Vencer dá gold, e o gold compra mais pacotes.

| Item | Definição |
|---|---|
| Público | Grupo fechado de amigos. Só entra quem o admin autorizou |
| Plataforma | Navegador, pensado primeiro para celular (*mobile first*) e responsivo no desktop |
| Escopo de Pokémon | Kanto e Johto: 1ª e 2ª gerações (#001–#251) |
| Modo de jogo | PvE (contra o computador). As batalhas são simuladas: o jogador monta o time e assiste |
| Monetização | Nenhuma. O gold só se ganha jogando |

### Loop principal

```
  ┌─────────────┐     ┌──────────────┐     ┌────────────────┐
  │  Batalhar / │ ──▶ │  Ganhar gold │ ──▶ │ Abrir pacotes  │
  │  Torneios   │     └──────────────┘     └────────────────┘
  └─────────────┘                                   │
         ▲                                          ▼
         │          ┌──────────────────────────────────────┐
         └───────── │ Melhorar o time (novas cartas,       │
                    │ upgrade de raridade, montar o time)  │
                    └──────────────────────────────────────┘
```

**Pilares do design**

1. **Colecionar dá prazer:** abrir pacote tem que ser um momento especial (animação, revelação, raridade brilhando).
2. **Decidir importa:** o resultado depende das escolhas do jogador (composição, ordem e cobertura de tipos), não só de ter as cartas mais fortes.
3. **Sessões curtas:** uma batalha leva menos de 1 minuto para assistir e pode ser pulada.

---

## 2. Acesso e área de admin

### Autenticação
- Login por **link mágico no e-mail** e/ou **Google OAuth**. Nenhuma senha a guardar.
- **Allowlist:** só cria conta quem tem o e-mail na tabela `allowed_emails`. A checagem acontece **no servidor**, no momento do cadastro (um *hook* de autenticação), e não só no front.
- Quem não está na lista vê a tela "Acesso restrito. Peça um convite ao admin."

### Papéis
| Papel | Pode |
|---|---|
| `player` | Jogar normalmente |
| `admin` | Tudo o que o `player` faz, mais a área de admin |

### Área de admin (`/admin`)
- **Allowlist:** adicionar e remover e-mails e ver quem já entrou.
- **Jogadores:** ver o saldo, ajustar gold e essência (com motivo, que fica registrado em `transactions`) e banir.
- **Logs:** aberturas de pacote (para auditar as probabilidades) e batalhas.
- **Balanceamento** (fase posterior): editar as probabilidades dos pacotes, os preços, as recompensas e os times dos treinadores sem precisar publicar uma nova versão.

---

## 3. Navegação (mobile first)

Uma barra de navegação inferior com 5 abas, que cabem no polegar:

| Aba | Conteúdo |
|---|---|
| ⚔️ **Batalhar** | Batalha rápida (treinador aleatório da sua faixa), lista de torneios por tier, histórico e replays |
| 🛒 **Loja** | Pacotes à venda e a tela de abertura animada |
| 🧩 **Meu Time** | Montar o time (6 posições, arrastar para ordenar) e acessar a **Coleção** (todas as cartas, com filtros de tipo, nível e raridade) |
| 📖 **Pokédex** | Os 251 Pokémon, uma carta por espécie, com o upgrade de raridade com Essência |
| 👤 **Perfil** | 3 abas: Perfil (nível de treinador, insígnias e favoritos), Conquistas e Estatísticas (9.4) |

Diretrizes de UI:
- As cartas aparecem em **grade de 3 colunas** no celular e mais colunas no desktop. Tocar abre a carta em tela cheia.
- Botões de ação principais na metade de baixo da tela.
- Na batalha, o replay usa a tela em modo retrato, com o seu Pokémon embaixo e o do adversário em cima.

---

## 4. Cartas

Cada carta é uma **instância** que pertence a um jogador. Ela tem uma **espécie**, uma **raridade** e, a partir delas, um **OVR**. O **nível** (bronze → diamante) não é escolhido nem sorteado: ele **acompanha o OVR**.

```
espécie (ranking dos stats) + raridade  →  stats  →  OVR  →  nível (cor da carta)
```

### 4.1 Anatomia da carta

```
┌──────────────────────────┐
│ ⬢72           🔥 FOGO    │  ← OVR no selo (forma e cor do nível) + tipo(s)
│                          │
│        [ sprite ]        │
│                          │
│ CHARIZARD       #006     │
│ ◆ RUBI  ·  ◓ RARA        │  ← nível (cor da moldura, vem do OVR) · raridade (ícone de pokébola)
│──────────────────────────│
│ HP  75        ATK  56    │
│ DEF 75        VEL  84    │  ← stats de 10 a 99 (os mesmos da batalha)
└──────────────────────────┘
```

- **Espécie:** número da Pokédex, nome, tipo(s) e stats.
- **Raridade:** comum, rara ou lendária. Soma pontos aos stats (e, com eles, ao OVR) e dá um efeito visual. **Pode ser melhorada** (ver 4.3).
- **Stats:** só 4 (**HP, ATK, DEF e VEL**), de **10 a 99**, sempre com dois dígitos. Saem do **ranking** do Pokémon em cada stat, mais o bônus da raridade. São os mesmos números que a batalha usa (ver 4.4).
- **OVR (overall):** a **média ponderada dos 4 stats** (ver 4.5).
- **Nível:** a cor da moldura, definida pela dezena do OVR (ver 4.2).
- **Sem golpes:** o Pokémon ataca com o próprio tipo (ver 8.2).

A cor da carta é **só do nível**. A raridade não tem cor própria: ela aparece como um ícone de pokébola ao lado do nome da raridade (Poké Ball, Ultra Ball, Master Ball), e como brilho nas lendárias.

### 4.2 Nível = dezena do OVR

O nível (a cor da moldura) sai do OVR, em **faixas de 10 pontos** 🎚️ (`ovrMin` no `balance.json`). Dá para saber o nível só olhando o número: 6x é safira, 7x é rubi.

| # | Nível | OVR | Cor da moldura | Forma do selo de OVR |
|---|---|---|---|---|
| 1 | Bronze | 10–29 | `#B87333` | Círculo |
| 2 | Prata | 30–39 | `#C0C0C0` | Triângulo |
| 3 | Ouro | 40–49 | `#FFD700` | Quadrado |
| 4 | Esmeralda | 50–59 | `#2ECC71` | Pentágono |
| 5 | Safira | 60–69 | `#2E86DE` | Hexágono |
| 6 | Rubi | 70–79 | `#E0115F` | Heptágono |
| 7 | Ametista | 80–89 | `#9B59B6` | Octógono |
| 8 | Diamante | 90–99 | `#B9F2FF` | Eneágono (9 lados) |

O número do OVR fica dentro de um **polígono com a cor do nível**, e o número de lados sobe com o nível. Assim o nível também se lê pela forma, inclusive por quem não distingue bem as cores. Os filtros de nível da Pokédex usam as mesmas formas.

Quantas espécies caem em cada nível, por raridade:

| Nível | Comum | Rara | Lendária |
|---|---|---|---|
| Bronze | 36 | 11 | 0 |
| Prata | 69 | 25 | 11 |
| Ouro | 42 | 69 | 26 |
| Esmeralda | 38 | 43 | 69 |
| Safira | 32 | 38 | 45 |
| Rubi | 13 | 34 | 38 |
| Ametista | 10 | 15 | 37 |
| Diamante | 11 | 16 | 25 |

Cada degrau de raridade soma **+10** em todos os stats (até 99), ou seja +10 no OVR, e **sobe 1 nível**. A partir do Diamante o degrau soma só **+5** (4.3). Um Charizard comum é ametista (80) e o lendário é diamante (96). Quando um stat bate no teto de 99, a carta ganha menos e pode não subir de nível (o Charizard raro fica com 89).

#### Classe da espécie (grupo nos pacotes)

A **classe** decide **em quais pacotes a espécie aparece** (seção 6) e entra no custo do upgrade (4.3). Ela é o **nível mínimo** da espécie (`packages/data/minimum-tier.json` 🎚️, tirado da tierlist): o nível da carta **comum**. As cartas rara e lendária sobem a partir dele.

| Classe | Espécies | Exemplos |
|---|---|---|
| Bronze | 36 | Caterpie, Pidgey, Magikarp, Pichu, Togepi, Unown |
| Prata | 69 | Bulbasaur, Charmander, Pikachu, Eevee, Chikorita, Cyndaquil, Totodile |
| Ouro | 42 | Ivysaur, Charmeleon, Dratini, Larvitar, Bayleef, Heracross |
| Esmeralda | 38 | Raichu, as evoluções do Eevee, Onix, Donphan, Sneasel, Hitmontop |
| Safira | 32 | Pidgeot, Kadabra, Scyther, Dragonair, Pupitar, Blissey, Skarmory |
| Rubi | 13 | Machamp, Snorlax, Gyarados, Lapras, Arcanine, Scizor, Steelix, Kingdra |
| Ametista | 10 | Iniciais finais das duas regiões, Dragonite, Tyranitar, Gengar, Alakazam |
| Diamante | 11 | Aves e cães lendários, Lugia, Ho-Oh, Mewtwo, Mew, Celebi |

A lista completa está em `packages/data/reports/species-report.md`.

### 4.3 Raridade (comum → rara → lendária)

A raridade é **sorteada para cada carta** no momento em que o pacote é aberto (seção 6.4) e pode ser **melhorada** depois, com um custo bem alto.

**Uma carta por espécie.** O jogador tem no máximo **uma carta de cada Pokémon**, na maior raridade que já conseguiu. Tirar no pacote uma raridade **maior** que a sua troca a carta (a comum sai da coleção e fica a rara; depois, a lendária substitui a rara), e o pacote mostra "✦ Aprimorada ✦". Tirar a **mesma raridade ou uma abaixo** é repetida e vira Essência (4.6). Como o time não repete espécie (seção 7), ter várias raridades do mesmo Pokémon não servia para nada.

A raridade **soma pontos a cada um dos 4 stats** 🎚️, até o máximo de 99:

| Raridade | Stats | Ícone | Visual |
|---|---|---|---|
| Comum | +0 | Poké Ball | Carta padrão |
| Rara | +10 | Ultra Ball | Borda brilhante |
| Lendária | +10 sobre a rara | Master Ball | Holográfico animado e revelação especial na abertura do pacote |

Como o OVR é a média dos stats, ele sobe os mesmos +10 por degrau, e o nível sobe 1. **A partir do Diamante** (`rarityTopTier` 🎚️), o degrau soma só **+5**: se a carta do degrau anterior já é diamante, o próximo dá +5 em vez de +10 (o Mewtwo é 90 → 95 → 99). Os Pokémon que já são os melhores num stat batem no teto de 99 e ganham um pouco menos (o Alakazam lendário fica com 89 em vez de 92).

> Atenção para não confundir com os **Pokémon lendários** (Mewtwo, Articuno etc.). Um "Mewtwo lendário" é a carta de raridade lendária do Mewtwo, o OVR 99 do jogo. Se a confusão incomodar, dá para renomear a raridade (por exemplo, para "Mítica" ou "Master") ❓.

#### Upgrade de raridade

O jogador pode levar **qualquer carta até lendária**, um passo por vez: comum → rara → lendária. Cada passo sobe 1 nível: o Charizard vai de safira a ametista. É possível, mas só com **muito** esforço.

Cada passo custa **quatro moedas** ao mesmo tempo 🎚️:

| Passo | Cópias da mesma linha evolutiva | Essência | Pedras do tipo | Gold |
|---|---|---|---|---|
| Comum → Rara | 3 | tabela abaixo | 2 | 5 × preço do pacote da classe |
| Rara → Lendária | 7 | tabela abaixo (6× o primeiro passo) | 5 | 20 × preço do pacote da classe |
| **Total** | **10** | **tabela abaixo** | **7** | **25 × preço do pacote** |

Essência de cada passo, pelo nível da carta comum 🎚️ (`essenceByTier`): bronze e prata ficam baratos para o começo do jogo; do ouro para cima o custo sobe rápido.

| Nível da comum | Comum → Rara | Rara → Lendária | Total |
|---|---|---|---|
| Bronze | 150 | 900 | 1.050 |
| Prata | 300 | 1.800 | 2.100 |
| Ouro | 800 | 4.800 | 5.600 |
| Esmeralda | 1.500 | 9.000 | 10.500 |
| Safira | 3.000 | 18.000 | 21.000 |
| Rubi | 5.000 | 30.000 | 35.000 |
| Ametista | 8.000 | 48.000 | 56.000 |
| Diamante | 12.000 | 72.000 | 84.000 |

> **No jogo hoje (v1.9):** o upgrade custa **só a Essência** desta tabela. Cópias, pedras e gold ainda não existem como custo. O passo para lendária dobrou na v1.8 (antes era 3× o primeiro).

- **Cópias:** valem cartas de **qualquer espécie da mesma linha evolutiva**, em qualquer raridade. Charmanders e Charmeleons servem para subir um Charizard. Isso dá um caminho para os favoritos: farmar os pacotes baratos onde a pré-evolução aparece.
- **Essência:** sai das cartas repetidas nos pacotes (4.6). No custo do upgrade, a conta usa o nível da carta **comum** da espécie (a classe), que não muda durante o upgrade.
- **Pedras do tipo:** uma moeda nova, com uma pedra para cada um dos 17 tipos (Pedra de Fogo, Pedra de Água…). Valem pedras de **qualquer um dos tipos** do Pokémon: o Charizard aceita Fogo ou Voador. Fontes na seção 10.2.
- **Gold:** o preço do pacote em que a classe aparece. As classes bronze e prata usam o Pacote Novato, ouro e esmeralda o Desafiante, safira e rubi o Líder, e ametista e diamante o Mestre (seção 6.2).

Exemplo: levar um **Charizard** (classe ametista = 7, Pacote Mestre) de comum a lendária custa 10 cópias da linha do Charmander, 56.000 de Essência, 7 Pedras de Fogo ou Voador e 125 milhões de gold.

A carta mostra um indicador de upgrade (por exemplo, `▲▲` para quem subiu 2 passos), para diferenciar uma lendária "de pacote" de uma comum que foi melhorada.

### 4.4 Stats da carta (10 a 99)

A carta tem só **4 stats**, sempre de **10 a 99**. São os números que aparecem na carta **e** os que a batalha usa: o que o jogador vê é o que luta.

**Passo 1: de onde vem cada stat.** Os stats base originais do Pokémon, da geração em que ele estreou, viram 4. Na Gen 1 o Especial era um stat só; na Gen 2 ele se divide em Ataque Especial e Defesa Especial, que entram no lugar dele (ATK = maior entre Ataque e Atq. Especial; DEF = média de Defesa e Def. Especial):

| Stat da carta | Origem | Por quê |
|---|---|---|
| **HP** | HP | — |
| **ATK** | o **maior** entre Ataque e Especial | Sem golpes, não existe mais divisão entre ataque físico e especial. Sem essa regra, atacantes especiais como Alakazam (Ataque 50, Especial 135) ficariam inúteis |
| **DEF** | média de Defesa e Especial | O Especial também servia para defender, então entra na defesa |
| **VEL** | Velocidade | Define quem ataca primeiro e a chance de crítico |

**Passo 2: o ranking vira o stat da carta comum.** Em cada stat, as 251 espécies são ordenadas, e a posição de cada uma vira um número entre **10** (último lugar) e **85** (1º lugar) 🎚️ (`statScale` no `balance.json`):

```
percentil = espécies com valor menor / 250          (empates ficam com o mesmo número)
stat_comum = round( 10 + 75 × percentil )
stat_carta = mínimo( stat_comum + bônus da raridade, 99 )
```

Por exemplo, o Electrode é o 1º em velocidade: VEL **85** na comum, 95 na rara e **99** na lendária.

Por que ranking e não o valor bruto:
- **Os números ficam espalhados por igual** entre 10 e 85, em vez de todos se amontoarem no meio. Assim as faixas de nível podem ter o mesmo tamanho.
- **Os pontos fora da curva não distorcem a escala.** O HP 250 do Chansey e o Especial 154 do Mewtwo viram apenas "1º lugar", e não empurram todo o resto para baixo.
- **A raridade vale o mesmo para todos:** +10 por degrau, seja Caterpie ou Mewtwo.

O custo: o ranking apaga a distância real. Se muitos Pokémon têm valores parecidos num stat, uma diferença pequena no original pode virar 10 ou 15 pontos na carta. O Charizard, por exemplo, tem ATK 46, porque ATK/Especial entre 80 e 95 é muito comum na Gen 1.

**Passo 3: ajuste ao nível mínimo** 🎚️. Cada espécie tem um nível mínimo (`minimum-tier.json`). Se o OVR da comum ficou abaixo do nível, os 4 stats sobem **+1 juntos** até chegar no começo da faixa; se ficou acima, descem **−1 juntos** até o topo da faixa. Como todos andam juntos, a "identidade" da espécie (onde é forte e onde é fraca) não muda. O relatório mostra quanto cada espécie andou (coluna Ajuste).

**Ajuste manual** 🎚️: quando um caso ficar estranho, o `statOverrides` do `balance.json` troca o stat da carta comum de uma espécie (por exemplo, `{ "6": { "atk": 60 } }`). A raridade soma em cima do valor ajustado.

Exemplos:

| Carta | HP | ATK | DEF | VEL | OVR |
|---|---|---|---|---|---|
| Caterpie comum | 28 | 12 | 11 | 25 | 18 |
| Charizard comum | 65 | 46 | 65 | 74 | 62 |
| Charizard raro | 75 | 56 | 75 | 84 | 72 |
| Charizard lendário | 85 | 66 | 85 | 94 | 82 |
| Chansey comum | 85 | 67 | 28 | 30 | 52 |
| Mewtwo comum | 82 | 85 | 85 | 84 | 84 |
| Mewtwo lendário | 99 | 99 | 99 | 99 | 99 |

### 4.5 Overall (OVR)

O OVR é a **média ponderada dos 4 stats**, arredondada. Dá para conferir olhando a carta.

```
OVR = round( 0,20 × HP + 0,30 × ATK + 0,25 × DEF + 0,25 × VEL )      🎚️
```

O **ATK pesa mais** porque é o stat que mais decide a batalha.

Exemplo: Charizard comum, com HP 65, ATK 46, DEF 65 e VEL 74. A conta dá 61,8, e o **OVR é 62**.

#### Exemplos (OVR e nível em cada raridade)

| Pokémon | Comum | Rara | Lendária |
|---|---|---|---|
| Caterpie | 18 Bronze | 28 Bronze | 38 Prata |
| Magikarp | 23 Bronze | 33 Prata | 43 Ouro |
| Pikachu | 29 Bronze | 39 Prata | 49 Ouro |
| Eevee | 31 Prata | 41 Ouro | 51 Esmeralda |
| Snorlax | 52 Esmeralda | 62 Safira | 71 Rubi |
| Blastoise | 60 Safira | 70 Rubi | 80 Ametista |
| Charizard | 62 Safira | 72 Rubi | 82 Ametista |
| Venusaur | 64 Safira | 74 Rubi | 84 Ametista |
| Ninetales | 67 Safira | 77 Rubi | 87 Ametista |
| Jolteon | 70 Rubi | 80 Ametista | 89 Ametista |
| Gengar | 73 Rubi | 83 Ametista | 91 Diamante |
| Dragonite | 75 Rubi | 85 Ametista | 93 Diamante |
| Zapdos | 77 Rubi | 87 Ametista | 97 Diamante |
| Mewtwo | 84 Ametista | 94 Diamante | **99** Diamante |

### 4.6 Repetidas → Essência (e Pedras) 🎚️

> **No jogo hoje (v1.9):** não existe mais desmanchar carta. A Essência vem só das **repetidas** nos pacotes: uma carta da mesma raridade ou abaixo da sua vira Essência na hora, pela fórmula abaixo. As pedras ainda não existem.

A Essência depende da **raridade** e do **nível atual da carta** (o nível que vem do OVR, seção 4.2):

```
Essência = base_da_raridade × nº do nível da carta      (bronze = 1 … diamante = 8)
```

| Raridade | Base | Pedras do tipo |
|---|---|---|
| Comum | 5 | — |
| Rara | 25 | 1 |
| Lendária | 120 | 3 |

Como a raridade também sobe o nível, ela conta duas vezes. Exemplos:

| Carta | Nível | Essência |
|---|---|---|
| Weedle comum | Bronze (1) | 5 |
| Pikachu raro | Prata (2) | 50 |
| Charizard comum | Safira (5) | 25 |
| Charizard raro | Rubi (6) | 150 |
| Dragonite lendário | Diamante (8) | 960 |

As pedras (quando existirem) saem do tipo do Pokémon repetido. Se ele tiver dois tipos, o jogador escolhe qual.

---

## 5. Pokédex

- Lista os Pokémon de #001 a #251 (Kanto e Johto), **uma vez cada**, na raridade da sua carta (os que você não tem aparecem como comum, apagados).
- Filtros no topo: **Todas · Comum · Rara · Lendária** (as cartas que você tem em cada raridade), nível (bronze … diamante), posse (Todas / Tenho / Faltam) e ordem (Nº ou OVR).
- Busca (combobox) ao lado do título: por nome, nº ou tipo. Escolher um Pokémon abre a carta dele, mesmo que falte; escolher um tipo filtra a lista, junto com os outros filtros.
- No detalhe da carta dá para ver as três raridades como prévia (OVR e nível de cada uma), com ✓ na sua. O upgrade com Essência fica aí.
- Cada espécie aparece em um de três estados: **desconhecido** (silhueta preta), **visto** (já enfrentou em batalha: aparece o sprite em cinza) e **obtido** (colorido).
- A ficha da espécie mostra os tipos, os stats base, a classe, o OVR em cada raridade, a linha evolutiva (só como informação, porque cada forma é uma carta separada), **quantas cópias você tem da linha evolutiva** (útil para o upgrade) e a melhor raridade que você já tem dela.
- Há um contador de progresso: "Obtidos 47/251".
- Ideia futura: recompensas por completar a Pokédex (por exemplo, completar todos os bronze dá X gold).

### Evolução
**Cada forma é uma carta separada.** Bulbasaur, Ivysaur e Venusaur só se obtêm em pacotes, e cada um tem a própria classe. Como as formas evoluídas têm stats maiores, elas acabam naturalmente em classes mais altas e são mais raras. As pré-evoluções servem como **cópias** para o upgrade de raridade das formas finais (4.3).

---

## 6. Pacotes

Os pacotes são a **única forma de obter cartas**, e as cartas são um **recurso escasso**: cada pacote tem só **4 cartas**. O sorteio acontece **sempre no servidor**, numa transação que debita o gold e cria as cartas de uma vez só (atomicamente).

### 6.1 Estrutura do pacote: 3 cartas + 1 escolha

| Posição | O que vem |
|---|---|
| Cartas 1 a 3 | Sorteadas normalmente (classe pela tabela 6.3, raridade pela tabela 6.4) |
| **Carta 4: escolha** | O jogador vê **3 opções** e fica com **1**, como nos *barris* do Gwent antigo. As outras 2 são descartadas |

Regras da carta de escolha:
- As 3 opções são sorteadas de forma independente, com a raridade da coluna "opções" da tabela 6.4. **Não há rara garantida**: na maioria dos pacotes as 3 opções são comuns.
- Não há garantia de classe: cada carta, opções incluídas, segue só as chances de classe do pacote (6.3).
- As opções não repetem espécie entre si.
- A escolha é **obrigatória e definitiva**. Se o jogador fechar o app no meio, a escolha fica pendente e reaparece no próximo acesso (as 3 opções já estão salvas no servidor, então não dá para "re-sortear").

### 6.2 Tipos de pacote e preços 🎚️

São **8 pacotes, um por copa** (`app/src/packs.js`). Cada um custa **10 vitórias** da copa dele, então os preços crescem ×10, como os prêmios. As pontas, Novato e Campeão, custam 5. Uma campanha perfeita (18 vitórias em moedas, menos 2 de inscrição) paga cerca de 1,6 pacote da própria copa. Uma carta de classe Diamante custa em média 8,3b no Campeão, sem contar a carta de escolha.

| Pacote | Preço (gold) | Copa |
|---|---|---|
| Novato | **5** | Bronze |
| Aspirante | **50** | Prata |
| Desafiante | **500** | Ouro |
| Veterano | **5.000** | Esmeralda |
| Líder | **50.000** | Safira |
| Elite | **500.000** | Rubi |
| Mestre | **5.000.000** | Ametista |
| Campeão | **25.000.000** | Diamante |

Nenhum pacote tem garantia de classe mínima: um pacote caro pode vir todo de classes baixas.

A escala é exponencial, como num *idle game*:
- **Dá para farmar em qualquer tier já liberado**, mas subir de tier vale muito a pena: cada tier paga 10× o anterior.
- O pacote de cima sempre "assusta" no começo (500 parece impossível quando cada vitória vale 1) e fica barato depois que o jogador sobe de copa: custa 1 vitória da copa seguinte. Isso dá sensação clara de progressão.
- Os pacotes baratos continuam úteis no final do jogo, como fonte de **cópias** (pré-evoluções dos favoritos) **e Essência** para os upgrades de raridade.

Os números ficam grandes. A interface usa a notação curta dos jogos: **k** para mil, **kk** para milhão e **b** para bilhão (1,2k · 5kk · 2,5b), e no banco o gold é um `bigint`.

### 6.3 Probabilidade de classe, por carta 🎚️

O pacote sorteia a **classe** da espécie (o grupo dela nos pacotes, seção 4.2). O nível que a carta mostra depende do OVR, e portanto da raridade: um Charmander (classe bronze) comum é bronze (26), e um raro já é prata (36).

Da Copa Esmeralda para cima, a melhor **classe** do pacote é a da copa dele. Uma carta rara ou lendária ainda pode mostrar um nível acima, porque o nível sai do OVR.

| Classe | Novato | Aspirante | Desafiante | Veterano | Líder | Elite | Mestre | Campeão |
|---|---|---|---|---|---|---|---|---|
| Bronze | 88% | 84% | 80% | 60% | 40% | 33% | 26% | 15,6% |
| Prata | 10% | 13,5% | 16% | 26% | 35% | 33% | 31% | 28,3% |
| Ouro | 2% | 2,5% | 4% | 12% | 16,5% | 19,5% | 25% | 30% |
| Esmeralda | — | — | — | 2% | 7,5% | 9% | 10,5% | 12% |
| Safira | — | — | — | — | 1% | 5% | 6,5% | 8% |
| Rubi | — | — | — | — | — | 0,5% | 0,75% | 3,5% |
| Ametista | — | — | — | — | — | — | 0,25% | 2,5% |
| Diamante | — | — | — | — | — | — | — | 0,1% |

### 6.4 Probabilidade de raridade 🎚️

A raridade **depende do pacote** e é sorteada para cada carta, sem garantia mínima. Rara e lendária são **escassas** de propósito: o caminho normal para subir uma carta é a Essência (4.3).

Chance **por carta** (comum / rara / lendária):

| Pacote | Cartas 1–3 | Cada opção da carta de escolha |
|---|---|---|
| Novato | 100 / 0 / 0 | 100 / 0 / 0 |
| Aspirante | 100 / 0 / 0 | 99,2 / 0,8 / 0 |
| Desafiante e Veterano | 100 / 0 / 0 | 98,3 / 1,7 / 0 |
| Líder e Elite | 99,5 / 0,5 / 0 | 98,9 / 1 / 0,1 |
| Mestre e Campeão | 99 / 1 / 0 | 99,5 / 0,33 / 0,17 |

O que isso dá **por pacote** (pelo menos uma em 3 cartas, `1 − (1 − p)³`):

| Pacote | Rara nas cartas 1–3 | Rara entre as opções | Lendária entre as opções |
|---|---|---|---|
| Novato | 0% | 0% | 0% |
| Aspirante | 0% | 2,4% | 0% |
| Desafiante e Veterano | 0% | 5% | 0% |
| Líder e Elite | 1,5% | 3% | 0,3% |
| Mestre e Campeão | 3% | 1% | 0,5% |

Lendária só sai como **opção da carta de escolha**, do Líder para cima, e só entra na coleção se o jogador escolher essa opção. As chances de raridade andam em pares de pacotes: dentro do par, o que muda é a classe (6.3).

**Proteção contra azar** (*pity timer*) ❓: **não está no jogo**. Fica como ideia, se a lendária ficar rara demais na prática.

### 6.5 Algoritmo de abertura

1. Validar que o jogador tem saldo e debitar o gold.
2. **Cartas 1–3:** para cada uma, sortear a **classe** (6.3), sortear uma **espécie** de forma uniforme entre as espécies daquela classe, e sortear a **raridade** (6.4, coluna da esquerda).
3. **Opções da carta 4:** sortear 3 opções do mesmo jeito, com a raridade da coluna de opções (6.4), sem espécie repetida entre elas.
4. Comparar cada carta com a coleção: espécie nova entra, raridade maior substitui a sua (upgrade), mesma raridade ou abaixo vira Essência.
5. Gravar as cartas 1–3, as 3 opções (status `pending`) e a entrada em `pack_openings` (com a seed, para auditoria), junto com a transação.
6. O jogador escolhe uma opção, e só então a 4ª carta é criada.

**Abertura animada:** o pacote treme e abre. As cartas 1–3 são viradas uma a uma no toque, da pior para a melhor, ou todas com um gesto para o lado; as da melhor classe do pacote só viram no toque. Depois as 3 opções aparecem lado a lado, viradas para cima, para o jogador escolher. Cartas lendárias **brilham antes de virar**, à moda do *walkout* do FUT.

---

## 7. Montagem de time

- O time tem **6 posições ordenadas**. A ordem é a **ordem de entrada na batalha**.
- **Não pode repetir espécie** no mesmo time ❓.
- A tela mostra o **OVR do time** (média dos 6), a **cobertura de tipos** (contra quais tipos o time tem Pokémon super efetivos) e as **fraquezas** (os tipos que acertam vários membros do time).
- MVP: **1 time salvo**. Depois, até 3 times nomeados, para usar um em cada torneio.
- Montar a partir da Coleção: tocar numa posição vazia abre a coleção já filtrada. Para reordenar, basta arrastar (grátis).
- **Tirar ou trocar uma carta custa gold** 🎚️: `10^((OVR − 20) / 10)`, arredondado para 2 algarismos (mínimo 1). O preço é o da carta que **sai** e acompanha a escala ×10 por nível da economia: OVR 30 = 10, 50 = 1 mil, 70 = 100 mil, 90 = 10 mi, 99 = 79 mi. Colocar carta em posição vazia e mudar a ordem não custam nada. A ideia é que o time seja uma escolha, e não algo trocado a cada batalha.
- **Restrições por torneio** (ver 9.3): alguns torneios limitam o nível máximo das cartas. O time fica inválido para aquele torneio enquanto alguma carta passar do limite.

---

## 8. Simulação de batalha

**Formato:** batalha automática de **1 contra 1 em sequência**, como nos jogos clássicos. Cada lado entra com o primeiro Pokémon do time. Quando um desmaia, entra o próximo da ordem. **Vence quem derrubar os 6 Pokémon do adversário.**

### 8.1 Arquitetura

- O **motor** é uma função pura e **determinística**: `simulate(timeA, timeB, seed) → BattleLog`.
- Roda **no servidor**. O cliente só recebe o log e **reproduz** a batalha como animação, então não há como trapacear.
- Com a mesma seed e os mesmos times o resultado é sempre o mesmo, o que permite **replays** (basta salvar a seed e a versão do motor) e testes automatizados.
- Os números aleatórios vêm de um PRNG com seed, por exemplo o *mulberry32*. Nunca usar `Math.random()`.

**Formato do log** (exemplo):
```json
[
  { "t": 1, "type": "switch_in", "side": "A", "card": "c_123" },
  { "t": 1, "type": "switch_in", "side": "B", "card": "t_88" },
  { "t": 1, "type": "attack", "side": "A", "attackType": "fire", "damage": 54, "effectiveness": 2, "crit": false, "hpAfter": 31 },
  { "t": 1, "type": "attack", "side": "B", "attackType": "water", "missed": true },
  { "t": 2, "type": "faint", "side": "B", "card": "t_88" },
  { "t": 99, "type": "end", "winner": "A" }
]
```

### 8.2 Sem golpes: o ataque é o tipo

Os Pokémon **não têm golpes**. Cada ataque tem o **tipo do próprio Pokémon**:
- **Um tipo só** (Charmander, Fogo): todos os ataques são de Fogo.
- **Dois tipos** (Charizard, Fogo/Voador): a cada ataque, o Pokémon usa automaticamente o tipo **mais efetivo contra o adversário atual**. Isso faz os Pokémon de dois tipos valerem mais, porque cobrem mais adversários.
- **Na defesa**, os dois tipos do defensor contam, como nos jogos: Água contra Pedra/Terra = 2 × 2 = **×4**.

### 8.3 Loop de turno

```
enquanto os dois lados tiverem Pokémon de pé:
  1. ordem: quem tem maior VEL ataca primeiro (empate → sorteio pela seed)
  2. para cada atacante, na ordem:
       a. escolhe o melhor tipo de ataque contra o defensor (8.2)
       b. 5% de chance 🎚️ de errar
       c. calcula o dano (8.4) e subtrai do HP do defensor
       d. se HP ≤ 0 → desmaio → entra o próximo do time do defensor
          (quem entra NÃO ataca neste turno)
  3. turno++
```
- O Pokémon que sobrevive **mantém o HP que lhe restou** para enfrentar o próximo adversário.
- **Limite de turnos:** 300 🎚️. Se for atingido, vence quem tiver a maior soma de % de HP restante.

### 8.4 Fórmula de dano 🎚️

A fórmula usa os stats de 10 a 99 da carta (seção 4.4):

```
dano = round( ATK × 50 / (50 + DEF)
            × Efetividade   (pela tabela de tipos: 0,15 · 0,25 · 0,3 · 0,5 · 1 · 2 · 4)
            × Crítico       (1,5 com chance de VEL/240; senão 1)
            × Aleatório     (entre 0,85 e 1,00) )

dano mínimo = 1
```

- **DEF reduz o dano de forma suave.** Com DEF 50 o dano cai pela metade, com DEF 99 cai para um terço. Nunca chega a zero.
- **Crítico pela velocidade**, inspirado na Gen 1: um Pokémon rápido acerta mais críticos. Com VEL 50 a chance é de ~21%, e com VEL 99 de ~41%. Assim a VEL vale para alguma coisa além de atacar primeiro.
- **Imunidade é ×0,15, e não ×0.** O golpe contra um tipo imune causa 15% do dano normal (aparece como RESISTIU). Contra um Pokémon de dois tipos, o ×0,15 multiplica com o outro tipo, igual às resistências: Elétrico contra Quagsire (Água/Terra) dá ×2 × ×0,15 = ×0,3. O atacante continua usando o melhor dos seus tipos.
- **Sem impasse:** como todo golpe causa pelo menos um pouco de dano, a luta sempre segue até o nocaute. (Até a v1.8 havia uma regra de impasse para quando nenhum dos dois causava dano; ela saiu junto com o ×0.)

Exemplos com a tabela de tipos corrigida (sem crítico, aleatório = 1):

| Atacante → Defensor | Conta | Dano | HP do defensor |
|---|---|---|---|
| Charizard comum (ATK 46) → Venusaur comum (DEF 74), Fogo ×2 | 46 × 50/124 × 2 | 37 | 66 → **2 ataques** |
| Venusaur comum (ATK 61) → Charizard comum (DEF 65): Grama faria ×0,25, então usa Venenoso, neutro | 61 × 50/115 | 27 | 65 → **3 ataques** |
| Charizard comum (ATK 46) → Blastoise comum (DEF 74): Fogo faria ×0,5, então usa Voador, neutro | 46 × 50/124 | 19 | 66 → **4 ataques** |
| Caterpie comum (ATK 12) → Venusaur comum (DEF 74), Inseto: ×2 na Grama e ×0,5 no Venenoso = ×1 | 12 × 50/124 | 5 | 66 → **14 ataques** |
| Venusaur comum (ATK 61) → Caterpie comum (DEF 11): Grama faria ×0,5, então usa Venenoso, neutro | 61 × 50/61 | 50 | 28 → **1 ataque** |
| Mewtwo lendário (ATK 99) → Charizard lendário (DEF 85), neutro | 99 × 50/135 | 37 | 85 → **3 ataques** |
| Charizard lendário (ATK 66) → Mewtwo lendário (DEF 99), neutro | 66 × 50/149 | 22 | 99 → **5 ataques** |

A constante 50 e o divisor do crítico são pontos de partida. Vão ser calibrados no protótipo do motor, simulando milhares de batalhas.

### 8.5 Estratégia do jogador

Como a batalha é automática e não há golpes para escolher, a estratégia está toda na **montagem do time**:
- **Quais Pokémon levar:** equilíbrio entre stats e tipos.
- **Em que ordem:** quem abre, quem fecha, quem segura um adversário perigoso.
- **Cobertura de tipos:** Pokémon de dois tipos cobrem mais adversários. O time não pode ter fraquezas em comum.

Ideia futura: "táticas" por posição, como "trocar quando estiver em desvantagem de tipo".

### 8.6 Tabela de tipos

São os 17 tipos da Gen 2: Normal, Fogo, Água, Grama, Elétrico, Gelo, Lutador, Venenoso, Terra, Voador, Psíquico, Inseto, Pedra, Fantasma, Dragão, Sombrio e Aço. Os Pokémon usam os tipos da Gen 2 (Magnemite e Magneton são Elétrico/Aço; Fada não existe). A tabela fica como dados (`type_chart`), não no código.

> ❓ Usar a tabela **original da Gen 1** (com seus bugs famosos: Fantasma sem efeito em Psíquico, Psíquico quase sem fraquezas) ou a **tabela corrigida**? Recomendação: a tabela corrigida (Gen 2+, restrita aos 15 tipos), que é mais equilibrada.

### 8.7 Replay no cliente

- Animação simples com sprites: entrada, ataque (tremida e flash na cor do tipo usado), barra de HP descendo e desmaio.
- Botões: **2× velocidade** e **Pular**, que mostra direto o resultado.
- Tela final: vitória ou derrota, gold recebido e MVP da batalha (o Pokémon que causou mais dano).

---

## 9. PvE: treinadores e torneios

### 9.1 Treinadores

Um treinador é um adversário controlado pelo computador, definido **como dados**:

| Campo | Exemplo |
|---|---|
| Nome | "Caçador de Insetos Léo" |
| Avatar | Sprite ou ilustração genérica (arquétipos: Campista, Nadadora, Cientista, Montanhista…) |
| Time | 6 entradas de (espécie, raridade), em ordem. O nível de cada carta sai do OVR |
| Faixa (tier) | Bronze … Diamante |
| Fala de vitória e derrota | "Meus insetos são imbatíveis!" |

- Os treinadores são **originais**: arquétipos genéricos, sem os nomes dos personagens da franquia.
- Os times são **temáticos** (o treinador de inseto usa insetos, o de água usa água), o que dá identidade e cria quebra-cabeças de tipo para o jogador resolver.
- Cada tier tem uns 8–12 treinadores. A **força** do time do treinador acompanha o tier (OVR médio de referência na tabela 9.3).

### 9.2 Batalha rápida (farm)
- O jogador **escolhe o tier** do treinador, entre os tiers já liberados. O tier N é liberado ao vencer a Copa do tier N−1, e o bronze já começa liberado.
- O adversário é um treinador aleatório daquele tier.
- A recompensa segue a escala ×10 por tier (tabela 10.1). É o jeito principal de farmar gold para os pacotes.

### 9.3 Torneios (tiers) 🎚️

Cada torneio é uma **escada de 8 batalhas**: rodadas 1 a 4, quartas, semi, final e, por último, o "Chefe" do tier. Os adversários ficam mais fortes a cada etapa (do OVR médio da copa −5 até +4 no Chefe). Perder em qualquer fase encerra a campanha, e o jogador pode tentar de novo quando quiser. Só dá para batalhar com o **time completo (6 Pokémon)**. O **nível máximo das cartas** permitido (o nível que vem do OVR, seção 4.2) dá utilidade às cartas de nível baixo, no espírito dos desafios do FUT. Uma carta que sobe de raridade pode passar do limite e deixar de valer para as copas mais baixas.

Os prêmios seguem a mesma escala da batalha rápida: **2× a recompensa do tier por vitória** e **20× pelo título**.

| Torneio | Requisito de entrada | Nível máx. das cartas | OVR médio dos adversários | Prêmio por vitória | Prêmio do título | Libera |
|---|---|---|---|---|---|---|
| Copa Bronze | — | Prata | ~25 | 2 | 20 | Treinadores prata |
| Copa Prata | Vencer a Copa Bronze | Ouro | ~35 | 20 | 200 | Treinadores ouro |
| Copa Ouro | Vencer a Copa Prata | Esmeralda | ~45 | 200 | 2 mil | Treinadores esmeralda |
| Copa Esmeralda | Vencer a Copa Ouro | Safira | ~55 | 2 mil | 20 mil | Treinadores safira |
| Copa Safira | Vencer a Copa Esmeralda | Rubi | ~63 | 20 mil | 200 mil | Treinadores rubi |
| Copa Rubi | Vencer a Copa Safira | Ametista | ~70 | 200 mil | 2 mi | Treinadores ametista |
| Copa Ametista | Vencer a Copa Rubi | Livre | ~83 | 2 mi | 20 mi | Treinadores diamante |
| **Copa Diamante** | Vencer a Copa Ametista | Livre | ~93 | 20 mi | 200 mi + Pacote Mestre | — |

- **Pacote grátis:** todo título de torneio dá 1 pacote da própria copa (Bronze = Novato … Diamante = Campeão), aberto sozinho na Loja.
- **Primeira vitória** em cada torneio: prêmio do título em dobro e uma conquista exibida no perfil.
- Ideia futura: **torneios semanais com regra especial** ("só tipo Água", "só cartas comuns", "OVR do time ≤ 50"), com prêmio maior.

### 9.4 Conquistas e nível de treinador

A tela **Perfil** (`screens/conquistas.jsx`, `#perfil`) tem 3 abas. **Perfil:** nível de treinador, sorte, insígnias, **Favoritos** (os 6 Pokémon com mais batalhas, contadas em `stats.used`), o **Rival** (o treinador com mais vitórias contra o jogador, em `stats.trainerLosses`; empate fica com o mais recente; os desafiantes do Líder de Ginásio não contam). **Estatísticas:** winrate, torneios, pacotes, Pokédex, sequência de defesas como Campeão Mundial (atual e recorde) e shinies resgatados.

**Configurações** (`app/src/Settings.jsx`): janela aberta pela engrenagem do cabeçalho, em qualquer tela. Tem os **efeitos visuais**, um a um ou todos de uma vez (`app/src/effects.js`; são do aparelho, fora do save), manter a tela ligada e resetar o progresso.

A aba **Conquistas** lista objetivos calculados a partir do save (coleção, batalhas, torneios, loja). Um aviso desce do topo quando uma conquista fecha.

**Só treinadores com nome na Copa Diamante** (`namedOnly` em `league.js`): os 18 genéricos (Nadador, Montanhista, Recruta Rocket…) ficam nas outras copas. Vale também para a defesa do título.

**Treinadores raros na Copa Diamante** 🎚️: os treinadores com nome que só alcançam a Rodada 1, 2 ou 3 têm prioridade na última rodada em que cabem (80%, 50% e 12% dos sorteios, `spotlight` em `league.js`). Cada um aparece em cerca de 7% ou mais das campanhas, contra 2% sem isso (Lt. Surge, por exemplo).

**Essência por vitória** 🎚️: Copa Ametista 100, Copa Diamante 150, Líder de Ginásio 200, Campeão Mundial 250 (na Copa Diamante e na defesa do título, no lugar dos 150). As outras copas não rendem essência.

**Campeão Mundial:** vencer a Copa Diamante dá o status. Enquanto durar, cada vitória **na Copa Diamante** rende **250 de essência** 🎚️ além das moedas (a partir da batalha seguinte ao título), em vez de 150. Perder qualquer batalha, em qualquer copa, tira o status, e só outro título da Copa Diamante devolve.

**Defesa do título:** só para o Campeão Mundial, abaixo da Copa Diamante. Sem inscrição, sem limite de batalhas (1 de energia cada), **10kk por vitória** 🎚️ mais o bônus normal de vitória e os 250 de essência. O desafiante é sorteado ao confirmar, entre os da Copa Diamante com OVR 80+ 🎚️, e é secreto: a antessala não mostra nome, tipos nem OVR, e o seletor de cartas fica sem filtro e sem aviso de vantagem. Perder tira o título. Não conta para as insígnias, que pedem vitória nas copas.

**Líder de Ginásio:** entre a Copa Diamante e a defesa do título. Libera ao vencer a Copa Diamante e não fecha mais. Sem inscrição, sem limite de batalhas (1 de energia cada), **5kk e 200 de essência por vitória** 🎚️ mais o bônus normal. Os 6 Pokémon do jogador precisam **compartilhar um tipo**, e cada desafio sorteia um **OVR máximo** (40 a 95 🎚️, dentro do que a coleção do jogador permite montar com um tipo só). O OVR sorteado fica salvo e só muda depois de uma batalha. O seletor de cartas mostra por padrão só as com OVR a até 10 🎚️ do limite. O desafiante é secreto e tem time aleatório com OVR abaixo do sorteado (3 pontos até 69, 5 de 70 a 79, 7 de 80 a 82 e 9 de 83 para cima 🎚️, para o jogador vencer 42% ou mais em cada faixa), com **pelo menos 2 dos 6** com vantagem contra o tipo do ginásio. Perder não tira o título de Campeão Mundial, e vencer não conta para insígnias nem para conquistas que pedem uma copa mínima. Regras em `app/src/gym.js`.

**Shiny:** cada vitória no Líder de Ginásio soma 1 no contador do tipo compartilhado pelo time (nos dois, se forem dois tipos), até **100** 🎚️. O contador é o círculo em volta do ícone do tipo na antessala. Com 100, o jogador resgata o shiny de um Pokémon daquele tipo que ele tem, e o contador do tipo volta a 0. É só visual: retrato shiny do Mystery Dungeon e nome "Shiny …" nas cartas do jogador, com liga/desliga na Pokédex. Vale para a espécie em qualquer raridade; os adversários nunca aparecem shiny. Regras em `app/src/shiny.js`; retratos em `sprites-shiny.png` (`build-sprites.mjs --shiny`).

**Nível de treinador:** cada conquista feita vale **pontos** pela dificuldade: Fácil 1, Médio 2, Difícil 3, Expert 4 🎚️ (535 no total). A soma define um nível com as cores das cartas, em **metas fixas** 🎚️ (`LEVEL_POINTS`, em `app/src/luck.js`):

| Bronze | Prata | Ouro | Esmeralda | Safira | Rubi | Ametista | Diamante |
|---|---|---|---|---|---|---|---|
| 0 | 15 | 45 | 90 | 150 | 230 | 330 | 450 |

Diamante não sai sem algumas Expert. Como as metas não dependem do total, adicionar conquistas novas nunca baixa o nível de quem já jogou. O nome do nível aparece com um brilho animado na cor dele; a barra chega no símbolo de cada nível quando a meta é batida, e os símbolos ficam acesos até o nível atual.

**Sprite do treinador:** o jogador começa com o Red e troca tocando no sprite, no cartão do nível (164 opções da 4ª e da 5ª geração: protagonistas, rivais, parceiros e classes, só sprites de uma pessoa, sem líderes, Elite 4, campeões nem chefes; `app/src/avatars.js`, geradas por `build-avatars.mjs`). Fica em `avatar` no save. Na batalha, os sprites dos dois treinadores aparecem acima das Pokébolas; os 4 adversários sem sprite e o desafiante do Líder de Ginásio não mostram nada.

**Sorte nos pacotes:** o nível multiplica a chance da **melhor classe** de cada pacote (tabela 6.3), e a diferença sai do Bronze ou volta para ele. A tabela 6.3 é a do nível Esmeralda. Vale o **nível atual**: se ele baixar (por exemplo, quando uma conquista muda de critério), a sorte baixa junto. A Loja mostra as chances já com a sorte. Regras em `app/src/luck.js`.

| Bronze | Prata | Ouro | Esmeralda | Safira | Rubi | Ametista | Diamante |
|---|---|---|---|---|---|---|---|
| ×0,7 | ×0,8 | ×0,9 | ×1 | ×1,25 | ×1,5 | ×2 | ×3 |

**Recompensa:** cada conquista tem uma dificuldade e paga essência ao ser feita: **Fácil 50, Médio 100, Difícil 300, Expert 400** (210 conquistas, 46.550 no total). Só paga as feitas a partir da v1.11; as que o jogador já tinha não pagam. A tela agrupa por categoria ou por dificuldade, e a aba Incompletas mostra só as pendentes, por categoria.

Grupos principais:
- **Coleção:** espécies (10, 25, metade, todas), cartas **raras ou lendárias** (1, 10, 50, 100, todas), lendárias (1, 10, 50, 100, todas), carta de nível Ouro … Diamante (ou acima), e grupos de Pokémon em qualquer raridade: Iniciais (os 18 de Kanto e Johto), Eeveelutions (Eevee e as 5 evoluções), Mew e Mewtwo, Colecionador (pássaros lendários e Lugia), Pseudolendários (Dragonite e Tyranitar), Torre Queimada (cães lendários e Ho-Oh), Rota 1 (Pidgey, Rattata, Hoothoot e Sentret), Caçador de insetos (as linhas de Caterpie e Weedle), Choque do trovão (Pichu, Pikachu e Raichu), A revolta do Magikarp (Magikarp e Gyarados), Verdadeiro Rocket (Ekans, Arbok, Koffing, Weezing e Meowth), Pataquada (Farfetch’d, Psyduck e Golduck), Jurassic Park (os fósseis e Aerodactyl), Faixa preta (Tyrogue e os Hitmon), Lendas de Kanto e Johto (os 11 lendários), Time clássico do Ash, Família Nido (as 6 espécies) e Berçário (os 8 bebês de Johto). Também aprimorar cartas com essência (1, 5, 10 e 50).
- **Coleção por nível:** todos os Pokémon cuja carta **comum** é Bronze, Prata, Ouro, Esmeralda, Safira, Rubi ou Ametista (Diamante são os 11 lendários, já em Lendas de Kanto e Johto). Vale a espécie em qualquer raridade, para o aprimoramento não desfazer a conquista.
- **Coleção por tipo:** metade (Aprendiz) e todos (Mestre) os Pokémon de cada um dos 17 tipos, em qualquer raridade.
- **Pokédex regional:** metade e todas de Kanto e de Johto.
- **Batalha:** vitórias, sequências, vitória sem perder ninguém, e turmas de treinadores: **LHPC** (Careca, Borracha, Mureta, Potro, Jake e Garra), **CAP** (Careca, Caioshow e Luquinhas), **Ilha do Mewtwo** (Neesha, Fergus, Corey e Raymond), **Ilhas Laranja** (Tracey, Drake e Rudy), **Ash e seus amigos** (Ash, Misty, Brock, Gary, Tracey e Professor Carvalho) e **Equipe Rocket** (Jessie & James e Giovanni), cada um na maior dificuldade dele; **Por um fio** (vencer com 1 de pé), **Davi contra Golias** (vencer um time com OVR 5+ acima), **Dá um tempo, viciado!** (zerar a energia uma vez), **Carecofobia** (vencer o Careca 10 vezes), **Verdadeiro protagonista** (vencer o Ash 10 vezes), **Decolando de novo!** (vencer Jessie & James 5 vezes), **Rostos conhecidos** (vencer 20 treinadores diferentes), **Primeira vitória**, **Acontece nas melhores famílias** (perder 1 batalha), **Mas nada aconteceu…** (batalhar com um Magikarp), **Melhor amigo** (50 batalhas com o mesmo Pokémon), **Ash Ketchum** (perder 10 finais) e **Batalha do século** (derrubar um Metapod com um Metapod).
- **À moda:** vencer com um time fixo de 6 Pokémon ligado a um treinador (Careca, Borracha, Potro, Garra, Jake, Caioshow, Luquinhas, Mureta, Neesha, Fergus, Corey, Lorelei, Bruno, Agatha e Lance), na Copa Diamante. Os 6 aparecem na descrição. **Eu escolho você!** é o time clássico do Ash, a partir da Copa Ouro. **Ash em Johto** (Pikachu, Cyndaquil, Totodile, Bayleef, Noctowl e Heracross) também vale a partir da Ouro.
- **Um tipo só / Um nível só:** vencer com os 6 do mesmo tipo (na Copa Ametista ou acima) ou da mesma cor de carta.
- **Seu ginásio:** 1, 5, 50, 100 e 300 desafios vencidos no modo Líder de Ginásio (`stats.gymWins`), e obter 1 shiny.
- **Líderes de Ginásio:** a insígnia de cada líder, vencendo-o na maior dificuldade dele (as 16 aparecem no resumo da tela, em silhueta até serem ganhas), e **Ginásios de Kanto**, **Ginásios de Johto**, **Elite 4: Kanto** (Lorelei, Bruno, Agatha e Lance) e **Elite 4: Johto** (Will, Koga, Bruno e Karen): todos vencidos na **maior dificuldade** de cada um, isto é, a copa mais alta em que o treinador pode aparecer (quase sempre a Copa Diamante; a Whitney vai só até a Copa Ametista).
- **Torneios:** vencer cada copa e defender o título de Campeão Mundial: **O cinturão fica** (1 vez), **Aqui não, desafiante** (3 seguidas), **Dono do trono** (5) e **Lenda invicta** (10). Qualquer derrota zera a sequência.
- **Loja** (pacotes abertos até 5k, moedas acumuladas até 500kk).

O jogo guarda, por treinador, quantas vezes e em quais copas ele foi vencido (`trainerWins`, `trainerCups`). Isso começou na v1.9; antes só os Líderes de Ginásio eram registrados (`leaderWins`).

---

## 10. Economia

### 10.1 Escala de recompensas 🎚️

A economia é **exponencial**: as recompensas crescem ×10 por tier de treinador e os pacotes também (ver 6.2).

| Tier do treinador | Vitória na batalha rápida | Derrota |
|---|---|---|
| Bronze | 1 | 0 |
| Prata | 10 | 1 |
| Ouro | 100 | 10 |
| Esmeralda | 1 mil | 100 |
| Safira | 10 mil | 1 mil |
| Rubi | 100 mil | 10 mil |
| Ametista | 1 mi | 100 mil |
| Diamante | 10 mi | 1 mi |

A derrota paga 10% da vitória (exceto no bronze), para não punir quem tenta subir de tier.

### 10.2 Fontes e sumidouros 🎚️

| Fontes (ganhar) | Valor |
|---|---|
| Conta nova | **3 Pacotes Novato grátis** (12 cartas, o suficiente para o primeiro time de 6) |
| Bônus diário (login) | 5× a vitória do maior tier liberado. 7 dias seguidos dão 1 pacote do tier atual |
| Batalha rápida | Tabela 10.1 |
| Torneio | Tabela 9.3 |
| Desmanchar carta | Essência, e pedras se for rara ou lendária (tabela 4.6) |
| **Pedras do tipo** | Vitória contra treinador: 10% de chance de 1 pedra do tipo temático dele. Título de torneio: 3 pedras dos tipos do Chefe. Desmanche de raras e lendárias |

| Sumidouros (gastar) | |
|---|---|
| Pacotes | Gold |
| Upgrade de raridade | Cópias da linha evolutiva + Essência + Pedras do tipo + Gold (tabela 4.3) |

O upgrade de raridade é o grande **sumidouro de longo prazo**: ele consome as quatro moedas ao mesmo tempo. Assim, o gold não perde valor quando o jogador já não precisa mais de pacotes baixos.

### 10.3 Metas de progressão (para calibrar os números)

- **Dia 1:** terminar a Copa Bronze.
- **Semana 1:** ter um time ouro competitivo e chegar à Copa Esmeralda.
- **Mês 1:** chegar à Copa Rubi ou Ametista.
- **Longo prazo:** completar a Pokédex e montar um time diamante. Isso deve levar meses.

> Como há poucos jogadores, o **admin pode ajustar a economia em tempo real** (seção 2). Vale registrar tudo em `transactions` para entender para onde o gold está indo.

---

## 11. Modelo de dados (rascunho)

Banco relacional (Postgres). Abaixo, só as colunas principais.

### Dados estáticos (seed / admin)
| Tabela | Colunas principais |
|---|---|
| `species` | `id` (nº da dex), `name`, `type1`, `type2`, `hp`, `atk`, `def`, `spe` (já convertidos pela regra 4.4), `class_tier` (1–8, classe = grupo nos pacotes, pelo ranking das comuns), `gen1_stats` (originais, para referência), `evolves_from`, `sprite_url` |
| `type_chart` | `attack_type`, `defend_type`, `multiplier` |
| `packs` | `id`, `name`, `price_gold`, `card_count`, `guarantee` (jsonb), `active` |
| `pack_odds` | `pack_id`, `kind` (`tier`/`rarity`), `value`, `weight` |
| `trainers` | `id`, `name`, `archetype`, `avatar`, `tier`, `quotes` (jsonb) |
| `trainer_cards` | `trainer_id`, `slot` (1–6), `species_id`, `rarity` |
| `tournaments` | `id`, `name`, `order`, `max_card_tier`, `requires_tournament_id`, `rewards` (jsonb) |
| `tournament_stages` | `tournament_id`, `stage` (1–4), `trainer_pool` / `trainer_id` |

### Dados de jogador
| Tabela | Colunas principais |
|---|---|
| `allowed_emails` | `email`, `invited_by`, `created_at` |
| `profiles` | `user_id`, `display_name`, `role`, `gold` (bigint), `essence`, `highest_tier_unlocked`, `last_daily_claim`, `daily_streak` |
| `type_stones` | `user_id`, `type`, `amount` |
| `cards` | `id`, `owner_id`, `species_id`, `rarity` (atual), `rarity_upgrades` (0–2), `obtained_from`, `created_at`. O OVR e o nível são **derivados** (calculados, não salvos) |
| `teams` | `id`, `owner_id`, `name` |
| `team_slots` | `team_id`, `slot` (1–6), `card_id` |
| `pack_openings` | `id`, `user_id`, `pack_id`, `seed`, `card_ids`, `choice_options` (jsonb com as 3 opções), `choice_status` (`pending`/`chosen`), `chosen_index`, `created_at` |
| `pack_pity` | `user_id`, `pack_id`, `packs_since_legendary` |
| `battles` | `id`, `user_id`, `trainer_id`, `tournament_run_id`, `seed`, `engine_version`, `team_snapshot` (jsonb), `result`, `log` (jsonb), `created_at` |
| `tournament_runs` | `id`, `user_id`, `tournament_id`, `current_stage`, `status` (`active`/`won`/`lost`) |
| `transactions` | `id`, `user_id`, `currency` (`gold`/`essence`), `amount` (±), `reason`, `ref_id`, `created_at` |
| `pokedex_entries` | `user_id`, `species_id`, `status` (`seen`/`owned`) |

> O `team_snapshot` da batalha guarda os stats das cartas **no momento da luta**. Assim o replay continua correto mesmo que a carta seja desmanchada ou passe por upgrade depois.

---

## 12. Stack proposta

> Esta stack é uma **proposta**, escolhida para ter pouca infraestrutura, custo zero numa escala de amigos e uma única linguagem do front ao back.

| Camada | Escolha | Por quê |
|---|---|---|
| Front + back | **Next.js (App Router) + TypeScript** | Uma linguagem só. Server Actions e Route Handlers fazem a lógica de servidor (abrir pacote, batalhar) |
| UI | **Tailwind CSS** (+ shadcn/ui) e **Framer Motion** | Desenvolvimento rápido mobile first. Framer Motion cuida das animações de pacote e batalha |
| Banco + Auth | **Supabase** (Postgres + Auth + RLS) | Link mágico e Google prontos. A allowlist sai com um *auth hook* ou um trigger que checa `allowed_emails`. O RLS garante que cada jogador só vê as próprias cartas |
| Lógica crítica | **Funções Postgres (RPC)** para pacote, upgrade e desmanche | Débito de gold e criação de cartas na mesma transação, sem condição de corrida |
| Motor de batalha | **Pacote TS puro** (`/packages/engine`), sem dependências | É determinístico e testável com Vitest. Roda no servidor |
| Dados dos Pokémon | **PokéAPI** (stats e tipos) e **PMDCollab** (sprites provisórios), importados **uma única vez** por script (`packages/data`) | Depois disso, nada depende dessas fontes em tempo de execução |
| Deploy | **Vercel** (app) + **Supabase** (banco), nos planos gratuitos | Bastam para um grupo pequeno |
| PWA | Manifest + ícone | "Adicionar à tela inicial" no celular |

**Alternativa enxuta:** SvelteKit + PocketBase (um único binário, auto-hospedado). É mais simples de operar, mas tem um ecossistema menor.

### Estrutura de pastas sugerida
```
pokemon-ultimate-team/
├── DOCS/                 ← este documento
├── apps/web/             ← Next.js
├── packages/engine/      ← motor de batalha + cálculo de stats (TS puro, testado)
├── packages/data/        ← scripts de seed (PokéAPI → JSON → banco), tabela de níveis base
└── supabase/             ← migrations, funções SQL, políticas RLS
```

---

## 13. Roadmap / MVP

| Fase | Entrega | Pronto quando… |
|---|---|---|
| **0. Dados** | Script de seed: 151 espécies (com os 4 stats), tabela de tipos, níveis base | Os dados estão no banco e revisados |
| **1. Base** | Auth + allowlist + admin de e-mails, layout mobile com as 5 abas, Pokédex (somente leitura) | Um amigo convidado consegue logar e navegar pela Pokédex |
| **2. Cartas** | Loja, abertura de pacotes animada, Coleção, carteira de gold | Dá para comprar e abrir pacotes e ver as cartas |
| **3. Batalha** | Motor (com testes), montagem de time, batalha rápida com replay | Dá para batalhar contra um treinador e ganhar gold |
| **4. Torneios** | Treinadores por tier, as 8 copas, restrição de nível | O loop completo funciona |
| **5. Profundidade** | Upgrade de raridade, desmanche, essência e pedras, bônus diário | O jogo tem progressão de médio prazo |
| **6. Polimento** | PWA, sons, conquistas, torneios semanais, painel de balanceamento | — |

**MVP jogável = fases 0 a 4.**

---

## 14. Decisões em aberto

| # | Decisão | Recomendação |
|---|---|---|
| 1 | **150 ou 151 Pokémon?** (incluir o Mew) | 151, com o Mew diamante |
| 2 | **Custo do upgrade de raridade** (tabela 4.3) | Valores 🎚️ de 4.3. Calibrar depois de ver quanto tempo leva para ter a primeira lendária melhorada |
| 2b | **Ajustes manuais de stats** (4.4): o ranking deixa alguns casos estranhos (Charizard e Blastoise com ATK 46, Tentacruel entre os 10 melhores, Snorlax derrubado pela VEL) | Corrigir espécie por espécie no `statOverrides`. Alternativas: ATK = média de Ataque e Especial, ou DEF só com a Defesa |
| 3 | **Nome da raridade "Lendária"**, que confunde com os Pokémon lendários | Manter, ou trocar para "Mítica"/"Master" |
| 4 | **Repetir espécie no time?** | Não permitir |
| 5 | **Tabela de tipos**: Gen 1 original ou corrigida | Corrigida |
| 6 | **Habilidades passivas** por espécie (ex.: "+10% de dano quando o HP está baixo"), para dar personalidade sem voltar aos golpes | Fase 6, se o jogo ficar raso demais |
| 7 | **Nomes e tema dos torneios** | "Copa <Nível>", de Bronze a Diamante (originais) |
| 8 | **Probabilidades e preços dos pacotes** | Valores 🎚️ deste documento, ajustados pelos logs |
| 8b | ~~Quantos pacotes?~~ | **Decidido:** 8, um por copa, preço ×10 (6.2) |
| 8c | **Pity timer** (lendária garantida a cada 20 pacotes) | Não implementado. As chances de raridade ficaram baixas de propósito (6.4); reavaliar se a lendária ficar rara demais |
| 9 | **Arte das cartas**: sprites oficiais (PokéAPI) ou arte própria | Sprites oficiais, aceitáveis **só porque o jogo é privado entre amigos**. Não publicar abertamente nem monetizar, porque Pokémon é marca registrada da Nintendo/Game Freak/The Pokémon Company |
| 10 | **Limite diário de batalhas ou energia?** | Não no MVP. Avaliar se a economia inflar |
| 11 | **Ranking entre amigos** (quem tem a melhor coleção, mais títulos) | Fase 6. Agrega muito num grupo fechado |
| 12 | **Troca de cartas entre amigos** | Fora do escopo por enquanto (complica a economia) |
