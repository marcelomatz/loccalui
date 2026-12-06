<script setup lang="ts">
import { Button, Popover } from "@loccal/vue"
</script>

<template>
  <Popover side="bottom">
    <template #trigger="p"><Button variant="outline" v-bind="p">Detalhes</Button></template>
    <p>Conteudo do popover.</p>
    <input placeholder="Primeiro campo" />
  </Popover>
</template>
