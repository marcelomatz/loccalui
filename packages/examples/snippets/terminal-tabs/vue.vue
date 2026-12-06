<script setup lang="ts">
import { ref } from "vue"
import { TerminalTabs } from "@loccal/vue"

const tabs = ref([
  { id: "1", title: "pwsh" },
  { id: "2", title: "bash" },
])
const active = ref("1")
</script>

<template>
  <TerminalTabs :tabs="tabs" :active-id="active" @select="active = $event" @close="tabs = tabs.filter((t) => t.id !== $event)" />
</template>
