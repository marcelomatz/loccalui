# @loccal/core

Nucleo headless do Loccal UI: maquinas de estado, teclado, ARIA, foco, i18n e tokens CSS. Sem dependencias e sem acesso a DOM no import.

## Instalacao

```bash
npm install @loccal/core
pnpm add @loccal/core
yarn add @loccal/core
bun add @loccal/core
```

Nenhum peer necessario. O nucleo e usado pelos adaptadores `@loccal/react`, `@loccal/vue`, `@loccal/svelte` e pelos custom elements de `@loccal/ui/wc`.

## Uso

```ts
import { createDialog } from "@loccal/core/machines/dialog"
import "@loccal/core/tokens.css"

const dialog = createDialog({ open: false }, (open) => console.log("aberto:", open))
dialog.send({ type: "OPEN" })
```

Cada componente e um subpath, sem barrel.

## Versionamento

Semver. Veja o [changelog](../ui/CHANGELOG.md) e a documentacao do Loccal UI.

## Licenca

MIT.
