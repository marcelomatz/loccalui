# @loccal/react

Adaptadores React 19 / Next (compativeis com RSC) sobre `@loccal/core`, com o mesmo markup dos custom elements.

## Instalacao

```bash
npm install @loccal/react @loccal/core
pnpm add @loccal/react @loccal/core
yarn add @loccal/react @loccal/core
bun add @loccal/react @loccal/core
```

Peers: `react` 19 e `react-dom`.

## Uso

```tsx
import { Button } from "@loccal/react"

export function Exemplo() {
  return <Button variant="outline">Salvar</Button>
}
```

## Versionamento

Semver. Veja o [changelog](../ui/CHANGELOG.md) e a documentacao do Loccal UI.

## Licenca

MIT.
