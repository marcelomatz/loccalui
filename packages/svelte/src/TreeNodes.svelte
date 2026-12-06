<script lang="ts">
  import { getTreeGroupProps, getTreeItemProps, type TreeState } from "@loccal/core"
  import { toAttrs } from "./reactive.svelte.ts"
  import TreeNodes from "./TreeNodes.svelte"
  import type { TreeItem } from "./types.ts"

  let { items, level, s, firstId }: { items: TreeItem[]; level: number; s: TreeState; firstId: string } = $props()
</script>

{#each items as it, i (it.id)}
  {@const branch = !!it.children?.length}
  <div {...toAttrs(getTreeItemProps(s, { id: it.id, branch, level, setsize: items.length, posinset: i + 1, first: it.id === firstId }))}>
    <div data-part="row">
      <span data-part="label">{it.label}</span>
      {#if it.meta != null}<span data-part="meta">{it.meta}</span>{/if}
    </div>
    {#if branch}
      <div {...toAttrs(getTreeGroupProps(s, it.id))}>
        <TreeNodes items={it.children!} level={level + 1} {s} {firstId} />
      </div>
    {/if}
  </div>
{/each}
