<script lang="ts">
  import { bindChoice, getChoiceRootProps, reduceChoice, syncChoiceRoving, type ChoiceState } from "@loccal/core"
  import { setChoiceContext } from "./choice-context.svelte.ts"
  import { toAttrs } from "./reactive.svelte.ts"
  import type { ToggleGroupProps } from "./types.ts"

  let { type = "multiple", value = $bindable(), defaultValue, onValueChange, disabled = false, orientation = "horizontal", children }: ToggleGroupProps = $props()
  let inner = $state<string[]>([])
  $effect.pre(() => {
    if (value === undefined && defaultValue && inner.length === 0) inner = defaultValue
  })
  const state = $derived<ChoiceState>({ kind: "toggle-group", value: value ?? inner, type, disabled, orientation })
  let el = $state<HTMLElement | null>(null)
  $effect(() => (el ? bindChoice(el, "toggle-group") : undefined))
  $effect(() => {
    void state
    if (el) syncChoiceRoving(el, "toggle-group")
  })
  setChoiceContext({
    state: () => state,
    select(v) {
      const next = reduceChoice(state, { type: "SELECT", value: v })
      if (next === state) return
      if (value === undefined) inner = next.value
      else value = next.value
      onValueChange?.(next.value)
    },
  })
</script>

<div bind:this={el} {...toAttrs(getChoiceRootProps(state))}>{@render children?.()}</div>
