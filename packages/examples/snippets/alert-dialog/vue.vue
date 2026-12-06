<script setup lang="ts">
import { Button, AlertDialog } from "@loccal/vue"
</script>

<template>
  <AlertDialog title="Excluir sessão?" description="Esta ação não pode ser desfeita.">
    <template #trigger="p"><Button variant="outline" v-bind="p">Abrir</Button></template>
    <input placeholder="Primeiro campo" />
  </AlertDialog>
</template>
