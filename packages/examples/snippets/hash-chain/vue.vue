<script setup lang="ts">
import { HashChain, HashChainHash, HashChainItem, HashChainLabel } from "@loccal/vue"
</script>

<template>
  <HashChain>
    <HashChainItem state="valid"><HashChainLabel>Bloco 1</HashChainLabel><HashChainHash>a3f9c2</HashChainHash></HashChainItem>
    <HashChainItem state="pending"><HashChainLabel>Bloco 2</HashChainLabel><HashChainHash>7be410</HashChainHash></HashChainItem>
  </HashChain>
</template>
