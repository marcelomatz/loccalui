<script setup lang="ts">
import { ToggleGroup, ToggleGroupItem } from "@loccal/vue"
</script>

<template>
  <ToggleGroup type="single" default-value="list">
    <ToggleGroupItem value="list">Lista</ToggleGroupItem>
    <ToggleGroupItem value="grid">Grade</ToggleGroupItem>
  </ToggleGroup>
</template>
