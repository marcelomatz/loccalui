<script lang="ts">
  import { getTabsProps } from "@loccal/core"
  import { toAttrs } from "./reactive.svelte.ts"
  import { getTabsContext } from "./tabs-context.svelte.ts"
  import type { TabsTriggerProps } from "./types.ts"

  let { value, disabled = false, children }: TabsTriggerProps = $props()
  const ctx = getTabsContext()
  const attrs = $derived(toAttrs(getTabsProps(ctx.state(), "tab", ctx.base, value)))
</script>

<button {...attrs} disabled={disabled || attrs.disabled === true}>{@render children?.()}</button>
