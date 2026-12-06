<script setup lang="ts">
import { Resizable } from "@loccal/vue"
</script>

<template>
  <Resizable :panels="2" :default-sizes="[30, 70]" style="height: 8rem">
    <template #panel-0>Lateral</template>
    <template #panel-1>Conteudo</template>
  </Resizable>
</template>
