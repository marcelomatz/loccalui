<script lang="ts">
  import { FileTree } from "@loccal/svelte"
  let expanded = $state(["src"])
  const nodes = [
    { path: "src", name: "src", isDir: true, children: [{ path: "src/main.ts", name: "main.ts", isDir: false, sizeLabel: "2 KB", gitStatus: "modified" as const }, { path: "src/app.css", name: "app.css", isDir: false }] },
    { path: "node_modules", name: "node_modules", isDir: true },
    { path: "README.md", name: "README.md", isDir: false },
  ]
</script>

<FileTree {nodes} bind:expanded aria-label="Arquivos" onOpen={(n) => console.log("abrir", n.path)} />
