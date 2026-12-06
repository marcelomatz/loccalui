<script lang="ts">
  import { bindTree, createTree, getTreeProps } from "@loccal/core"
  import { reactive, toAttrs } from "./reactive.svelte.ts"
  import TreeNodes from "./TreeNodes.svelte"
  import type { TreeItem, TreeViewProps } from "./types.ts"

  let { items, defaultExpanded = [], expanded = $bindable(), selectedId = $bindable(), defaultSelectedId, onSelect, "aria-label": label }: TreeViewProps = $props()
  const find = (list: TreeItem[], id: string): TreeItem | undefined => {
    for (const it of list) {
      if (it.id === id) return it
      const hit = it.children && find(it.children, id)
      if (hit) return hit
    }
  }
  const machine = createTree({ expanded: expanded ?? defaultExpanded, selected: selectedId ?? defaultSelectedId ?? null }, {
    onSelect: (id) => {
      selectedId = id
      const it = find(items, id)
      if (it) onSelect?.(it)
    },
    onExpandedChange: (ids) => {
      expanded = ids
    },
  })
  const store = reactive(machine)
  const s = $derived(store.current)
  let root = $state<HTMLElement | null>(null)
  $effect(() => {
    if (expanded) machine.patch({ expanded })
  })
  $effect(() => {
    if (selectedId !== undefined) machine.patch({ selected: selectedId })
  })
  $effect(() => (root ? bindTree(root, machine) : undefined))
</script>

<div bind:this={root} {...toAttrs(getTreeProps(label))}>
  <TreeNodes {items} level={1} {s} firstId={items[0]?.id ?? ""} />
</div>
