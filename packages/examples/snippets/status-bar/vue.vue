<script setup lang="ts">
import { StatusBar } from "@loccal/vue"

const items = [
  { id: "git", label: "git", value: "main" },
  { id: "cols", label: "cols", value: 120, align: "end" as const },
]
</script>

<template>
  <StatusBar :items="items" />
</template>
