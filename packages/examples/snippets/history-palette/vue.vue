<script setup lang="ts">
import { ref } from "vue"
import { HistoryPalette } from "@loccal/vue"
const open = ref(true)
const query = ref("")
const items = [{ id: "1", command: "npm test", execCount: 3, executedMs: Date.now() - 300000 }, { id: "2", command: "git status", executedMs: Date.now() - 7200000 }]
</script>

<template>
  <HistoryPalette v-model:open="open" v-model:query="query" :items="items" />
</template>
