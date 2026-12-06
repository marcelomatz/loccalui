<script setup lang="ts">
import { SiteHeader, SiteHeaderActions, SiteHeaderBrand, SiteHeaderLink, SiteHeaderNav } from "@loccal/vue"
</script>

<template>
  <SiteHeader>
    <SiteHeaderBrand>Loccal UI</SiteHeaderBrand>
    <SiteHeaderNav><SiteHeaderLink href="#">Docs</SiteHeaderLink></SiteHeaderNav>
    <SiteHeaderActions>Entrar</SiteHeaderActions>
  </SiteHeader>
</template>
