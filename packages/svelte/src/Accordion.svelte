<script lang="ts">
  import { bindDisclosureKeys, getDisclosureRootProps, reduceDisclosure, type DisclosureState } from "@loccal/core"
  import { setDisclosureContext } from "./disclosure-context.svelte.ts"
  import { toAttrs } from "./reactive.svelte.ts"
  import type { AccordionProps } from "./types.ts"

  let { type = "multiple", collapsible = false, value = $bindable(), defaultValue, onValueChange, disabled = false, children }: AccordionProps = $props()
  const base = $props.id()
  let inner = $state<string[]>([])
  $effect.pre(() => {
    if (value === undefined && defaultValue && inner.length === 0) inner = defaultValue
  })
  const state = $derived<DisclosureState>({ open: value ?? inner, type, collapsible: type === "single" ? collapsible : true, disabled })
  let el = $state<HTMLElement | null>(null)
  $effect(() => (el ? bindDisclosureKeys(el) : undefined))
  setDisclosureContext({
    slot: "accordion",
    state: () => state,
    base,
    toggle(v) {
      const next = reduceDisclosure(state, { type: "TOGGLE", value: v })
      if (next === state) return
      if (value === undefined) inner = next.open
      else value = next.open
      onValueChange?.(next.open)
    },
  })
</script>

<div bind:this={el} {...toAttrs(getDisclosureRootProps("accordion", state))}>{@render children?.()}</div>
