<script setup lang="ts">
import { Dropzone } from "@loccal/vue"
</script>

<template>
  <Dropzone accept=".png,.jpg" :max-size-mb="5" />
</template>
