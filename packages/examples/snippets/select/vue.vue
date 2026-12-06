<script setup lang="ts">
import { ref } from "vue"
import { Select } from "@loccal/vue"

const shell = ref<string>()
const shells = [
  { value: "pwsh", label: "PowerShell" },
  { value: "bash", label: "Bash" },
  { value: "zsh", label: "Zsh" },
]
</script>

<template>
  <Select v-model="shell" :options="shells" placeholder="Shell" />
</template>
