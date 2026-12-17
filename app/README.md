# Pokémon Ultimate Team

Versão React + Vite do protótipo validado no canvas. Progresso salvo no aparelho (localStorage).

## Rodar

    npm install
    npm run dev      # desenvolvimento
    npm run build    # gera dist/ (site estático)

## Estrutura

- `prototipo/` — as 5 telas do protótipo (.dc.html), fonte da verdade da lógica e do layout.
- `tools/convert.py` — converte o protótipo em componentes React (`npm run convert`).
- `src/screens/` — telas geradas: time, batalhar, pacote, pokedex, conquistas.
- `src/App.jsx` — navegação por hash (#time, #batalhar, #pacote, #pokedex, #conquistas).
- `public/assets/` — sprites e ícones de tipo.

Para mudar algo no jogo: edite direto o .jsx em `src/screens/`. As telas já foram
alteradas depois da conversão, então não rode `npm run convert` (ele sobrescreveria
essas mudanças). Para lançar uma versão, veja `../DOCS/RELEASES.md`.
