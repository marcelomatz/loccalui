<script lang="ts">
  import { getDisclosureContentProps } from "@loccal/core"
  import { getDisclosureContext, getItemValue } from "./disclosure-context.svelte.ts"
  import { toAttrs } from "./reactive.svelte.ts"
  import type { Snippet } from "svelte"

  let { children }: { children?: Snippet } = $props()
  const ctx = getDisclosureContext("CollapsibleContent")
  const value = getItemValue()
</script>

<div {...toAttrs(getDisclosureContentProps(ctx.slot, ctx.state(), value, ctx.base))}>{@render children?.()}</div>
