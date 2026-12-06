<script setup lang="ts">
import { ref } from "vue"
import { Calendar } from "@loccal/vue"
const date = ref<string | null>("2026-12-05")
</script>

<template>
  <Calendar v-model="date" aria-label="Escolha uma data" />
</template>
