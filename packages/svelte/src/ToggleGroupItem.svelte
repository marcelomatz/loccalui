<script lang="ts">
  import { getChoiceItemProps } from "@loccal/core"
  import { getChoiceContext } from "./choice-context.svelte.ts"
  import { toAttrs } from "./reactive.svelte.ts"
  import type { ChoiceItemProps } from "./types.ts"

  let { value, disabled = false, children }: ChoiceItemProps = $props()
  const ctx = getChoiceContext("ToggleGroupItem")
</script>

<button {...toAttrs(getChoiceItemProps(ctx.state(), value, { disabled }))} onclick={() => ctx.select(value)}>{@render children?.()}</button>
