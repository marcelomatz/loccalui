<script setup lang="ts">
import { TreeView } from "@loccal/vue"
const items = [{ id: "src", label: "src", children: [{ id: "app", label: "app.ts" }, { id: "util", label: "util.ts" }] }, { id: "readme", label: "README.md" }]
</script>

<template>
  <TreeView :items="items" :default-expanded="['src']" aria-label="Arquivos" />
</template>
