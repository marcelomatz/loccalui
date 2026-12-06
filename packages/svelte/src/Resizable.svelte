<script lang="ts">
  import { bindResizable, createResizable, equalSizes, getResizableGroupProps, getResizableHandleProps, getResizablePanelProps, getResizablePanelStyle } from "@loccal/core"
  import { reactive, toAttrs } from "./reactive.svelte.ts"
  import type { ResizableProps } from "./types.ts"

  let { orientation = "horizontal", panels, sizes = $bindable(), defaultSizes, onSizesChange, min = 10, step = 5 }: ResizableProps = $props()
  const base = $props.id()
  const machine = createResizable({ sizes: sizes ?? defaultSizes ?? equalSizes(panels.length), orientation, min, step }, (next) => {
    sizes = next
    onSizesChange?.(next)
  })
  const store = reactive(machine)
  const s = $derived(store.current)
  let group = $state<HTMLElement | null>(null)
  $effect(() => {
    if (sizes) machine.patch({ sizes })
  })
  $effect(() => {
    machine.patch({ orientation, min, step })
  })
  $effect(() => (group ? bindResizable(group, machine) : undefined))
  const style = (i: number) => Object.entries(getResizablePanelStyle(s, i)).map(([k, v]) => `${k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}: ${typeof v === "number" ? v : v}`).join("; ")
</script>

<div bind:this={group} {...toAttrs(getResizableGroupProps(s))}>
  {#each panels as panel, i}
    <div {...toAttrs(getResizablePanelProps(s, i, `${base}-p${i}`))} style={style(i)}>{@render panel()}</div>
    {#if i < panels.length - 1}<div {...toAttrs(getResizableHandleProps(s, i, `${base}-p${i}`))}></div>{/if}
  {/each}
</div>
