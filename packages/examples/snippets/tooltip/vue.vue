<script setup lang="ts">
import { Button, Tooltip } from "@loccal/vue"
</script>

<template>
  <Tooltip>
    <template #trigger="p"><Button variant="outline" v-bind="p">Salvar</Button></template>
    Salvar arquivo
  </Tooltip>
</template>
