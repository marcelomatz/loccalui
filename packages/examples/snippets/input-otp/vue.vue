<script setup lang="ts">
import { InputOtp } from "@loccal/vue"
</script>

<template>
  <InputOtp :length="6" :groups="[3, 3]" aria-label="Codigo de verificacao" />
</template>
