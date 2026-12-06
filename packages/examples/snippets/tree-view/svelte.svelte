<script lang="ts">
  import { TreeView } from "@loccal/svelte"
  const items = [{ id: "src", label: "src", children: [{ id: "app", label: "app.ts" }, { id: "util", label: "util.ts" }] }, { id: "readme", label: "README.md" }]
</script>

<TreeView {items} defaultExpanded={["src"]} aria-label="Arquivos" />
