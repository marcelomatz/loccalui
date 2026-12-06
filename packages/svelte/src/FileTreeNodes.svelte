<script lang="ts">
  import { FILE_KIND_GLYPH, fileKind, getFileTreeRowProps, getTreeGroupProps, getTreeItemProps, GIT_STATUS_LETTER, type TreeState } from "@loccal/core"
  import { toAttrs } from "./reactive.svelte.ts"
  import FileTreeNodes from "./FileTreeNodes.svelte"
  import type { FileTreeNode } from "./types.ts"

  let { nodes, level, s, l }: { nodes: FileTreeNode[]; level: number; s: TreeState; l: Record<string, string> } = $props()
</script>

{#each nodes as node, i (node.path)}
  {@const open = node.isDir && s.expanded.includes(node.path)}
  {@const kind = fileKind(node.name, node.isDir)}
  <li {...toAttrs(getTreeItemProps(s, { id: node.path, branch: node.isDir, level, setsize: nodes.length, posinset: i + 1, first: s.focused === null && level === 1 && i === 0 }))}>
    <div {...toAttrs(getFileTreeRowProps(node, level - 1))}>
      <span data-part="chevron" aria-hidden="true">{node.isDir ? "›" : ""}</span>
      <span data-part="icon" data-kind={kind} aria-hidden="true">{node.isDir && open ? "▱" : FILE_KIND_GLYPH[kind]}</span>
      <span data-part="name">{node.name}</span>
      {#if node.sizeLabel}<span data-part="size">{node.sizeLabel}</span>{/if}
      {#if node.gitStatus}<span data-part="status" data-git={node.gitStatus} title={l[node.gitStatus]} aria-label={l[node.gitStatus]}>{GIT_STATUS_LETTER[node.gitStatus]}</span>{/if}
    </div>
    {#if node.isDir}
      <ul {...toAttrs(getTreeGroupProps(s, node.path))}>
        {#if open}
          {#if node.children === undefined}<li data-part="placeholder" role="none">{l.loading}</li>
          {:else if !node.children.length}<li data-part="placeholder" role="none">{l.empty}</li>
          {:else}<FileTreeNodes nodes={node.children} level={level + 1} {s} {l} />{/if}
        {/if}
      </ul>
    {/if}
  </li>
{/each}
