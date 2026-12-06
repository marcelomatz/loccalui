<script setup lang="ts">
import { NumberField } from "@loccal/vue"
</script>

<template>
  <NumberField :default-value="8" :min="0" :max="64" :step="2" unit="px" aria-label="Espacamento" />
</template>
