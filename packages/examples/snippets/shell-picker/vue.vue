<script setup lang="ts">
import { ShellPicker } from "@loccal/vue"
</script>

<template>
  <ShellPicker :shells="['/bin/bash', '/bin/zsh']" auto-label="Automatico" />
</template>
