<script lang="ts">
  import { bindTabs, getTabsProps } from "@loccal/core"
  import { toAttrs } from "./reactive.svelte.ts"
  import { getTabsContext } from "./tabs-context.svelte.ts"
  import type { TabsListProps } from "./types.ts"

  let { children }: TabsListProps = $props()
  const ctx = getTabsContext()
  let el = $state<HTMLElement | null>(null)
  $effect(() => (el ? bindTabs(el, ctx.machine, getComputedStyle(el).direction === "rtl") : undefined))
</script>

<div bind:this={el} {...toAttrs(getTabsProps(ctx.state(), "list", ctx.base, undefined, ctx.labels().tabs))}>{@render children?.()}</div>
