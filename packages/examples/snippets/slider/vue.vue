<script setup lang="ts">
import { Slider } from "@loccal/vue"
</script>

<template>
  <Slider :min="0" :max="100" :value="40" name="volume"></Slider>
</template>
