<script setup lang="ts">
import { Button, Drawer } from "@loccal/vue"
</script>

<template>
  <Drawer side="bottom" title="Detalhes" description="Gaveta inferior com o mesmo foco e teclado.">
    <template #trigger="p"><Button variant="outline" v-bind="p">Abrir</Button></template>
    <input placeholder="Primeiro campo" />
  </Drawer>
</template>
