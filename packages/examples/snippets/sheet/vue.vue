<script setup lang="ts">
import { Button, Sheet } from "@loccal/vue"
</script>

<template>
  <Sheet side="left" title="Filtros" description="Painel lateral: foco preso e ESC fecha.">
    <template #trigger="p"><Button variant="outline" v-bind="p">Abrir</Button></template>
    <input placeholder="Primeiro campo" />
  </Sheet>
</template>
