# Estrutura do repositório

Este repositório tem **um site** (Next.js, na raiz), **uma biblioteca React** publicada como `@loccal/ui` e **pacotes vanilla** (núcleo, custom elements e adaptadores). A regra: o que é código-fonte de componente vive uma vez e é consumido por quem precisa.

```text
app/                  rotas do site (App Router): /docs, /blocks, /templates
components/
  ui/                 componentes React (fonte do pacote @loccal/ui) e ícones
  blocks/             blocos de página (header, hero, shells, páginas completas)
  templates/          modelos completos da galeria /templates
  demos/              uma demonstração por entrada do registro
  site/               componentes só do site (navegação, busca, matriz, blocos de código)
lib/                  lógica pura (testada) e dados do site; parte vai para @loccal/ui
docs/                 documentos do repositório (este arquivo e CONTRIBUINDO)
scripts/              geradores: ícones, auditoria de componentes, matriz de suporte
public/               ícones do app e tokens para designers (design-tokens/)
.changeset/           changesets do @loccal/ui
packages/
  ui/                 @loccal/ui: build, contrato (contract/api.json), docs publicadas, custom elements (wc/)
  core/               @loccal/core: máquinas headless, a11y, i18n, ícones e tokens CSS
  react/ vue/ svelte/ adaptadores finos sobre o core, mesmo markup dos custom elements
  angular/            @loccal/angular: componentes standalone sobre os custom elements (toolchain próprio)
  tokens/             tokens W3C, build e testes (fonte das variáveis de cor)
  examples/           exemplos Vite (html, react, vue, svelte), Angular, Next e snippets testados
  snippets/           teste dos snippets: HTML, CSS, Vue, Svelte, Angular e Next renderizam de verdade
```

## O que gera o quê

| Fonte | Gerado | Comando |
| --- | --- | --- |
| `lib/icon-data.ts` | `components/ui/icons.tsx`, `icons-compat.tsx` | `npm run icons:gen` |
| `lib/registry.ts` + código | `lib/component-audit.json` | `npm run audit:components` |
| registro, contrato, adaptadores, código | `lib/support-matrix.json` | `npm run matrix` |
| `packages/tokens/src` | `packages/tokens/dist`, `public/design-tokens` | `npm run tokens:build` |
| `components/ui` + `lib` | `packages/ui/dist` e `contract/api.json` | `node packages/ui/scripts/build.mjs`, `contract.mjs update` |
| `packages/ui/wc` + core | `packages/ui/dist-wc`, `dist-cdn` | `node packages/ui/scripts/build-wc.mjs` |

Testes verificam que cada arquivo gerado está em dia.

## Decisões de estrutura

- **O código dos componentes React continua em `components/ui`** (raiz). `packages/ui` compila a partir dele, em vez de ter uma segunda cópia em `packages/ui/src`.
- **`lib/` mistura lógica do pacote e dados do site.** O que é do site (`registry`, `docs-structure`, `frameworks`, `support`, `markdown`, `highlight`, `foundations`, `component-status`, `patterns-copy`, `templates`, `contract-info`, `css-features`) está na lista `LIB_EXCLUDE` de `packages/ui/scripts/build.mjs`; o teste de contrato falha se algo novo vazar para a API publica.
- **Docs publicados com o pacote** ficam em `packages/ui/docs/`; docs do repositório ficam em `docs/`. Os dois são servidos pelo site, sem cópia.
- **Exemplos dentro de `packages/`** para compartilhar um único `node_modules` de vue, svelte e react com os adaptadores (evita duas cópias do mesmo framework).
- **Angular com toolchain próprio** (`packages/angular/node_modules`): exige TypeScript 6; o restante usa 5.7.
- **Um gerenciador de pacotes: npm.** Não há `pnpm-lock.yaml`.
