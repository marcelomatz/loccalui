<script setup lang="ts">
import { DocsLayout, DocsLayoutArticle, DocsLayoutLink, DocsLayoutNav, DocsLayoutTitle, DocsLayoutToc } from "@loccal/vue"
</script>

<template>
  <DocsLayout>
    <DocsLayoutNav><DocsLayoutLink href="#a">Introducao</DocsLayoutLink></DocsLayoutNav>
    <DocsLayoutArticle>Artigo</DocsLayoutArticle>
    <DocsLayoutToc><DocsLayoutTitle>Nesta pagina</DocsLayoutTitle><DocsLayoutLink href="#a">Introducao</DocsLayoutLink></DocsLayoutToc>
  </DocsLayout>
</template>
