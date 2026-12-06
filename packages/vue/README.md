# @loccal/vue

Adaptadores Vue 3 sobre `@loccal/core`, com o mesmo markup dos custom elements.

## Instalacao

```bash
npm install @loccal/vue @loccal/core
pnpm add @loccal/vue @loccal/core
yarn add @loccal/vue @loccal/core
bun add @loccal/vue @loccal/core
```

Peer: `vue` 3.

## Uso

```vue
<script setup lang="ts">
import { Button } from "@loccal/vue"
</script>

<template>
  <Button variant="outline">Salvar</Button>
</template>
```

## Versionamento

Semver. Veja o [changelog](../ui/CHANGELOG.md) e a documentacao do Loccal UI.

## Licenca

MIT.
