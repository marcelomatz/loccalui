<script setup lang="ts">
import { Alert, AlertDescription, AlertTitle } from "@loccal/vue"
</script>

<template>
  <Alert variant="destructive">
    <AlertTitle>Falha ao salvar</AlertTitle>
    <AlertDescription>Tente novamente em instantes.</AlertDescription>
  </Alert>
</template>
