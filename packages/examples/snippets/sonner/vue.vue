<script setup lang="ts">
import { Button, Toaster, toast } from "@loccal/vue"
</script>

<template>
  <Toaster position="bottom-right" />
  <Button variant="outline" @click="toast.success('Alteracoes salvas', { description: 'Projeto atualizado.' })">Salvar</Button>
</template>
