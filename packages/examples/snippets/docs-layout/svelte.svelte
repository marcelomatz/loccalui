<script lang="ts">
  import { DocsLayout, DocsLayoutArticle, DocsLayoutLink, DocsLayoutNav, DocsLayoutTitle, DocsLayoutToc } from "@loccal/svelte"
</script>

<DocsLayout>
  <DocsLayoutNav><DocsLayoutLink href="#a">Introducao</DocsLayoutLink></DocsLayoutNav>
  <DocsLayoutArticle>Artigo</DocsLayoutArticle>
  <DocsLayoutToc><DocsLayoutTitle>Nesta pagina</DocsLayoutTitle><DocsLayoutLink href="#a">Introducao</DocsLayoutLink></DocsLayoutToc>
</DocsLayout>
