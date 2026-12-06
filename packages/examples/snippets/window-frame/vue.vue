<script setup lang="ts">
import { WindowFrame, WindowFrameBody, WindowFrameTitle, WindowFrameTitlebar } from "@loccal/vue"
</script>

<template>
  <WindowFrame>
    <WindowFrameTitlebar><WindowFrameTitle>Terminal</WindowFrameTitle></WindowFrameTitlebar>
    <WindowFrameBody>conteúdo</WindowFrameBody>
  </WindowFrame>
</template>
