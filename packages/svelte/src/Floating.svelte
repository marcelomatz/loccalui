<script lang="ts">
  import { bindFloating, createFloating, getFloatingProps, getMenuItemProps } from "@loccal/core"
  import { reactive, toAttrs } from "./reactive.svelte.ts"
  import type { FloatingProps } from "./types.ts"

  let { kind, open = $bindable(), defaultOpen = false, onOpenChange, trigger, side, align, offset, disabled = false, openDelay, closeDelay, closeOnEscape = true, closeOnOutside = true, items, onSelect, children }: FloatingProps & { kind: "popover" | "tooltip" | "hover-card" | "menu" | "context-menu" } = $props()
  const base = $props.id()
  const machine = createFloating({ kind, open: open ?? defaultOpen, ...(side && { side }), ...(align && { align }), ...(offset !== undefined && { offset }), disabled, ...(openDelay !== undefined && { openDelay }), ...(closeDelay !== undefined && { closeDelay }), closeOnEscape, closeOnOutside }, (next) => {
    open = next
    onOpenChange?.(next)
  })
  const store = reactive(machine)
  const s = $derived(store.current)
  let anchor = $state<HTMLElement | null>(null)
  let content = $state<HTMLElement | null>(null)

  $effect(() => {
    if (open !== undefined) machine.patch({ open })
  })
  $effect(() => {
    const d = createFloating({ kind }).state
    machine.patch({ side: side ?? d.side, align: align ?? d.align, offset: offset ?? d.offset, disabled, openDelay: openDelay ?? d.openDelay, closeDelay: closeDelay ?? d.closeDelay, closeOnEscape, closeOnOutside })
  })
  $effect(() => {
    const triggerEl = anchor?.firstElementChild as HTMLElement | null
    return triggerEl && content ? bindFloating({ trigger: triggerEl, content, onSelect: (item) => onSelect?.(item.getAttribute("data-value") ?? "") }, machine) : undefined
  })
  const ids = $derived({ content: `${base}-content` })
</script>

<span bind:this={anchor} style="display: contents">{@render trigger?.(toAttrs(getFloatingProps(s, "trigger", ids)))}</span>
<div bind:this={content} {...toAttrs(getFloatingProps(s, "content", ids))}>{#each items ?? [] as it}{#if it.separator}<div {...toAttrs(getMenuItemProps(it))}></div>{:else}<button type="button" {...toAttrs(getMenuItemProps(it))}>{it.label}</button>{/if}{/each}{@render children?.()}</div>
