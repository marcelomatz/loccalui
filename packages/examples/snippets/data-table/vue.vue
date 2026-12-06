<script setup lang="ts">
import { DataTable } from "@loccal/vue"
const columns = [{ key: "name", header: "Nome", sortable: true }, { key: "size", header: "Tamanho", sortable: true, align: "right" as const, mono: true }]
const rows = [{ id: "1", name: "notas.md", size: 1200 }, { id: "2", name: "app.ts", size: 8400 }, { id: "3", name: "leia-me.txt", size: 300 }]
</script>

<template>
  <DataTable :rows="rows" :columns="columns" selectable caption="Arquivos" @activate="(row) => console.log('abrir', row.name)" />
</template>
