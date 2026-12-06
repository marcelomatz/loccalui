<script setup lang="ts">
import { Button, Dialog } from "@loccal/vue"
</script>

<template>
  <Dialog title="Confirmar" description="Foco preso no dialogo; ESC fecha e devolve o foco.">
    <template #trigger="p"><Button variant="outline" v-bind="p">Abrir</Button></template>
    <input placeholder="Primeiro campo" />
  </Dialog>
</template>
