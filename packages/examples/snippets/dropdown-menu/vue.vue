<script setup lang="ts">
import { Button, DropdownMenu } from "@loccal/vue"
const items = [{ label: "Novo", value: "novo" }, { label: "Abrir", value: "abrir" }, { label: "Sair", value: "sair", destructive: true }]
</script>

<template>
  <DropdownMenu :items="items">
    <template #trigger="p"><Button variant="outline" v-bind="p">Acoes</Button></template>
  </DropdownMenu>
</template>
