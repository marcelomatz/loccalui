<script setup lang="ts">
import { HoverCard } from "@loccal/vue"
</script>

<template>
  <HoverCard :open-delay="200">
    <template #trigger="p"><a href="#" v-bind="p">@loccal</a></template>
    Biblioteca de componentes. Fica aberto com o ponteiro sobre o cartao.
  </HoverCard>
</template>
