# Loccal UI

Biblioteca de componentes para web e desktop, com acabamento de instrumento de precisao: hairlines de 1px, elevacao em camadas e um unico acento. Inclui componentes React com Tailwind 4, uma camada vanilla (custom elements e nucleo headless) e adaptadores para React, Vue, Svelte e Angular, alem de icones proprios, tokens de design e modelos de pagina.

Licenca [MIT](LICENSE).

## Pacotes

| Pacote | Descricao |
| --- | --- |
| [`@loccal/ui`](packages/ui) | Componentes React, CSS base e custom elements (`@loccal/ui/wc`) |
| [`@loccal/core`](packages/core) | Nucleo headless: maquinas de estado, teclado, ARIA, i18n e tokens CSS |
| [`@loccal/react`](packages/react) | Adaptadores React 19 / Next |
| [`@loccal/vue`](packages/vue) | Adaptadores Vue 3 |
| [`@loccal/svelte`](packages/svelte) | Componentes Svelte 5 |
| [`@loccal/angular`](packages/angular) | Componentes Angular standalone |

## Instalacao

```bash
npm install @loccal/ui
pnpm add @loccal/ui
yarn add @loccal/ui
bun add @loccal/ui
```

Instale tambem os peers: `react`, `react-dom`, `@base-ui/react` e `tailwindcss` (v4). Componentes especificos pedem peers opcionais (veja o README de cada pacote).

## Uso

React / Next:

```tsx
import "@loccal/ui/styles.css"
import { Button } from "@loccal/ui/button"

export function Exemplo() {
  return <Button>Salvar</Button>
}
```

HTML puro (vanilla):

```html
<link rel="stylesheet" href="loccal-ui.css" />
<script type="module" src="loccal-ui.min.js"></script>
<loccal-button variant="outline">Salvar</loccal-button>
```

Vue, Svelte e Angular: instale o adaptador (`@loccal/vue`, `@loccal/svelte`, `@loccal/angular`) e consulte a pagina Frameworks da documentacao, com exemplos testados para cada alvo.

## Documentacao

O site de documentacao fica neste repositorio (`npm run dev`) e cobre componentes, blocos, modelos, icones, fundamentos de design, tokens, acessibilidade e a matriz de suporte por framework.

## Versionamento

Semver rigoroso: mudanca incompativel so em versao major, com teste de contrato da API publica. Veja [packages/ui/docs/VERSIONING.md](packages/ui/docs/VERSIONING.md) e o [changelog](packages/ui/CHANGELOG.md).

## Contribuindo

Veja [docs/CONTRIBUINDO.md](docs/CONTRIBUINDO.md), o [Codigo de Conduta](CODE_OF_CONDUCT.md) e a [Politica de seguranca](SECURITY.md).

## Licenca

MIT. Veja [LICENSE](LICENSE).
