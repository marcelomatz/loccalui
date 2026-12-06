# @loccal/ui

Componentes React (Tailwind 4) e camada vanilla (custom elements) do Loccal UI, versionados e publicados como pacote.

## Instalacao

```bash
npm install @loccal/ui --save-exact
pnpm add @loccal/ui --save-exact
yarn add @loccal/ui --exact
bun add @loccal/ui --save-exact
```

Instale tambem os peers: `react`, `react-dom`, `@base-ui/react`, `tailwindcss` (v4) e `tw-animate-css`. Componentes especificos pedem peers opcionais (por exemplo `cmdk` para `command`, `@xterm/xterm` para `terminal-view`, `recharts` para `chart`).

## Uso

```tsx
// ponto de entrada CSS do app (Tailwind 4):
import "@loccal/ui/styles.css"

import { Button } from "@loccal/ui/button"
import { cn } from "@loccal/ui/lib/utils"
```

Cada componente e um subpath (`@loccal/ui/<componente>`); nao existe import pela raiz. Sem `moduleResolution` `bundler` ou `node16`, o TypeScript nao resolve `exports`.

## Sem React (camada vanilla)

Button, dialog, select, tabs, terminal-tabs e status-bar tambem existem como custom elements em `@loccal/ui/wc` (Light DOM, CSS puro em `@loccal/ui/wc/styles.css`, bundle `@loccal/ui/cdn`), com adaptadores para Vue, Svelte e Angular. A matriz de suporte por componente e framework fica no site de documentacao, em `/docs/frameworks/matrix`.

## Versao e estabilidade

Semver rigoroso; mudanca incompativel so em major; teste de contrato da API publica. Veja [docs/VERSIONING.md](docs/VERSIONING.md).

## Licenca

MIT.
