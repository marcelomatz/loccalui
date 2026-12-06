<script setup lang="ts">
import { ContextMenu } from "@loccal/vue"
const items = [{ label: "Novo", value: "novo" }, { label: "Abrir", value: "abrir" }, { label: "Sair", value: "sair", destructive: true }]
</script>

<template>
  <ContextMenu :items="items">
    <template #trigger="p"><div v-bind="p" tabindex="0" style="padding: 2rem; border: 1px dashed currentColor">Clique com o botao direito aqui</div></template>
  </ContextMenu>
</template>
