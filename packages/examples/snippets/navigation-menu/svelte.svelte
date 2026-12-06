<script lang="ts">
  import { NavigationMenu } from "@loccal/svelte"
  const items = [
    { id: "docs", label: "Docs", links: [{ label: "Inicio", href: "/docs", description: "Primeiros passos" }, { label: "Componentes", href: "/docs/components" }] },
    { id: "blog", label: "Blog", href: "/blog" },
  ]
</script>

<NavigationMenu {items} aria-label="Principal" />
