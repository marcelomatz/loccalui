<script setup lang="ts">
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@loccal/vue"
</script>

<template>
  <Collapsible>
    <CollapsibleTrigger>Mais detalhes</CollapsibleTrigger>
    <CollapsibleContent>Texto escondido até abrir.</CollapsibleContent>
  </Collapsible>
</template>
