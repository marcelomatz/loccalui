<script setup lang="ts">
import { ref } from "vue"
import { FileTree } from "@loccal/vue"
const expanded = ref(["src"])
const nodes = [
  { path: "src", name: "src", isDir: true, children: [{ path: "src/main.ts", name: "main.ts", isDir: false, sizeLabel: "2 KB", gitStatus: "modified" as const }, { path: "src/app.css", name: "app.css", isDir: false }] },
  { path: "node_modules", name: "node_modules", isDir: true },
  { path: "README.md", name: "README.md", isDir: false },
]
</script>

<template>
  <FileTree :nodes="nodes" v-model:expanded="expanded" aria-label="Arquivos" @open="(n) => console.log('abrir', n.path)" />
</template>
