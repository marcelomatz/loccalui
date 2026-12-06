<script setup lang="ts">
import { Menubar } from "@loccal/vue"
const menus = [{ label: "Arquivo", items: [{ label: "Novo", value: "novo" }, { label: "Abrir", value: "abrir" }] }, { label: "Editar", items: [{ label: "Copiar", value: "copiar" }] }]
</script>

<template>
  <Menubar :menus="menus" />
</template>
