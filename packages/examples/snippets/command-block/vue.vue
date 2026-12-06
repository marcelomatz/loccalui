<script setup lang="ts">
import { CommandBlock, CommandBlockCommand, CommandBlockHeader, CommandBlockOutput, CommandBlockPrompt, CommandBlockStatus } from "@loccal/vue"
</script>

<template>
  <CommandBlock>
    <CommandBlockHeader><CommandBlockPrompt>$</CommandBlockPrompt><CommandBlockCommand>npm test</CommandBlockCommand><CommandBlockStatus state="success">0</CommandBlockStatus></CommandBlockHeader>
    <CommandBlockOutput>66 testes passaram</CommandBlockOutput>
  </CommandBlock>
</template>
