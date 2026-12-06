<script setup lang="ts">
import { NavigationMenu } from "@loccal/vue"
const items = [
  { id: "docs", label: "Docs", links: [{ label: "Inicio", href: "/docs", description: "Primeiros passos" }, { label: "Componentes", href: "/docs/components" }] },
  { id: "blog", label: "Blog", href: "/blog" },
]
</script>

<template>
  <NavigationMenu :items="items" aria-label="Principal" />
</template>
