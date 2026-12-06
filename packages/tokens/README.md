# @loccal/tokens

Fonte unica dos design tokens do Loccal UI, no formato W3C Design Tokens (`src/*.tokens.json`).

- `src/core.tokens.json`: raio, fontes, espacamento, bordas, sombras, movimento, z-index, breakpoints, densidade.
- `src/themes/{light,dark,high-contrast}.tokens.json` e `src/brands.tokens.json`: cores por tema e acento.
- `src/contrast.json`: pares de contraste verificados e excecoes documentadas.

Build (reproduzivel, sem dependencias): `node scripts/build.mjs` (ou `npm run tokens:build` na raiz). Saidas em `dist/`: `tokens.css`, `tailwind.css`, `tokens.ts`, `figma/*.json`, `CONTRAST.md`, `contrast.json`. `--check` falha se `dist/` estiver defasado.

Nao edite `dist/`. Cores existentes nao mudam de nome nem de valor: o teste de paridade compara com `app/globals.css`.

## Licenca

MIT.
