<script lang="ts">
  import { getDisclosureTriggerProps } from "@loccal/core"
  import { getDisclosureContext, getItemValue } from "./disclosure-context.svelte.ts"
  import { toAttrs } from "./reactive.svelte.ts"
  import type { Snippet } from "svelte"

  let { children }: { children?: Snippet } = $props()
  const ctx = getDisclosureContext("CollapsibleTrigger")
  const value = getItemValue()
</script>

<button {...toAttrs(getDisclosureTriggerProps(ctx.slot, ctx.state(), value, ctx.base))} onclick={() => ctx.toggle(value)}>{@render children?.()}</button>
