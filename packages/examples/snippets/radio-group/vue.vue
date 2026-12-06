<script setup lang="ts">
import { RadioGroup, RadioGroupItem } from "@loccal/vue"
</script>

<template>
  <RadioGroup default-value="bash">
    <RadioGroupItem value="bash">Bash</RadioGroupItem>
    <RadioGroupItem value="pwsh">PowerShell</RadioGroupItem>
    <RadioGroupItem value="cmd" disabled>Prompt</RadioGroupItem>
  </RadioGroup>
</template>
