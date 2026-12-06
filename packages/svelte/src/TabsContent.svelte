<script lang="ts">
  import { getTabsProps } from "@loccal/core"
  import { toAttrs } from "./reactive.svelte.ts"
  import { getTabsContext } from "./tabs-context.svelte.ts"
  import type { TabsContentProps } from "./types.ts"

  let { value, children }: TabsContentProps = $props()
  const ctx = getTabsContext()
</script>

<div {...toAttrs(getTabsProps(ctx.state(), "panel", ctx.base, value))}>{@render children?.()}</div>
