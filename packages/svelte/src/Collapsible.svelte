<script lang="ts">
  import { getDisclosureRootProps, reduceDisclosure, type DisclosureState } from "@loccal/core"
  import { setDisclosureContext } from "./disclosure-context.svelte.ts"
  import { toAttrs } from "./reactive.svelte.ts"
  import type { CollapsibleProps } from "./types.ts"

  let { open = $bindable(), defaultOpen = false, onOpenChange, disabled = false, children }: CollapsibleProps = $props()
  const base = $props.id()
  let inner = $state(false)
  $effect.pre(() => {
    if (open === undefined && defaultOpen) inner = true
  })
  const state = $derived<DisclosureState>({ open: (open ?? inner) ? ["root"] : [], type: "multiple", collapsible: true, disabled })
  setDisclosureContext({
    slot: "collapsible",
    state: () => state,
    base,
    toggle(v) {
      const next = reduceDisclosure(state, { type: "TOGGLE", value: v })
      if (next === state) return
      const o = next.open.length > 0
      if (open === undefined) inner = o
      else open = o
      onOpenChange?.(o)
    },
  })
</script>

<div {...toAttrs(getDisclosureRootProps("collapsible", state))}>{@render children?.()}</div>
