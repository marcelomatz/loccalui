<script setup lang="ts">
import { SiteFooter, SiteFooterBrand, SiteFooterColumn, SiteFooterColumns, SiteFooterLegal, SiteFooterLink, SiteFooterTitle } from "@loccal/vue"
</script>

<template>
  <SiteFooter>
    <SiteFooterBrand>Loccal UI</SiteFooterBrand>
    <SiteFooterColumns>
      <SiteFooterColumn><SiteFooterTitle>Produto</SiteFooterTitle><SiteFooterLink href="#">Recursos</SiteFooterLink></SiteFooterColumn>
    </SiteFooterColumns>
    <SiteFooterLegal>2026 Loccal</SiteFooterLegal>
  </SiteFooter>
</template>
