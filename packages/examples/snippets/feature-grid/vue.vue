<script setup lang="ts">
import { FeatureGrid, FeatureGridDescription, FeatureGridIcon, FeatureGridItem, FeatureGridTitle } from "@loccal/vue"
</script>

<template>
  <FeatureGrid>
    <FeatureGridItem><FeatureGridIcon>*</FeatureGridIcon><FeatureGridTitle>Rapido</FeatureGridTitle><FeatureGridDescription>Sem runtime pesado.</FeatureGridDescription></FeatureGridItem>
    <FeatureGridItem><FeatureGridTitle>Acessivel</FeatureGridTitle><FeatureGridDescription>ARIA e teclado.</FeatureGridDescription></FeatureGridItem>
  </FeatureGrid>
</template>
