<script setup lang="ts">
import { Command } from "@loccal/vue"
const items = [{ id: "open", label: "Abrir arquivo", group: "Arquivo" }, { id: "save", label: "Salvar tudo", group: "Arquivo" }, { id: "theme", label: "Alternar tema" }]
</script>

<template>
  <Command :items="items" aria-label="Comandos" placeholder="Buscar comando" />
</template>
