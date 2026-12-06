<script lang="ts">
  import { getAccordionItemProps } from "@loccal/core"
  import { getDisclosureContext, setItemValue } from "./disclosure-context.svelte.ts"
  import { toAttrs } from "./reactive.svelte.ts"
  import type { Snippet } from "svelte"

  let { value, children }: { value: string; children?: Snippet } = $props()
  const ctx = getDisclosureContext("AccordionItem")
  setItemValue(value)
</script>

<div {...toAttrs(getAccordionItemProps(ctx.state(), value))}>{@render children?.()}</div>
