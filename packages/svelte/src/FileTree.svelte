<script lang="ts">
  import { bindFileTree, createFileTree, FILE_TREE_LABELS, getFileTreeProps, resolveLabels, type FileNode } from "@loccal/core"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import FileTreeNodes from "./FileTreeNodes.svelte"
  import type { FileTreeProps } from "./types.ts"

  let { nodes, expanded = $bindable(), onExpandedChange, onExpand, selectedPath = $bindable(), onSelect, onOpen, "aria-label": ariaLabel, labels, locale }: FileTreeProps = $props()
  const loc = useLocale(() => locale)
  const ft = createFileTree({ nodes: nodes as FileNode[], expanded: expanded ?? [], selected: selectedPath ?? null }, {
    onSelect: (n) => {
      selectedPath = n.path
      onSelect?.(n)
    },
    onExpandedChange: (e) => {
      expanded = e
      onExpandedChange?.(e)
    },
    onExpand: (n) => onExpand?.(n),
    onOpen: (n) => onOpen?.(n),
  })
  $effect.pre(() => {
    ft.setNodes(nodes as FileNode[])
  })
  $effect(() => {
    if (expanded) ft.syncExpanded(expanded)
  })
  $effect(() => {
    if (selectedPath !== undefined) ft.tree.patch({ selected: selectedPath })
  })
  const store = reactive(ft.tree)
  const s = $derived(store.current)
  let root = $state<HTMLElement | null>(null)
  $effect(() => (root ? bindFileTree(root, ft) : undefined))
  const l = $derived(resolveLabels(FILE_TREE_LABELS, loc.current, labels) as Record<string, string>)
</script>

<ul bind:this={root} {...toAttrs(getFileTreeProps(ariaLabel))}>
  <FileTreeNodes {nodes} level={1} {s} {l} />
</ul>
