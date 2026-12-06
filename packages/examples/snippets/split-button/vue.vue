<script setup lang="ts">
import { Button, SplitButton } from "@loccal/vue"
</script>

<template>
  <SplitButton>
    <Button>Executar</Button>
    <Button aria-label="Mais opcoes" data-part="trigger">v</Button>
  </SplitButton>
</template>
