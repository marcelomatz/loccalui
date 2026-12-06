<script lang="ts">
  import { bindChoice, getChoiceRootProps, reduceChoice, syncChoiceRoving, type ChoiceState } from "@loccal/core"
  import { setChoiceContext } from "./choice-context.svelte.ts"
  import { toAttrs } from "./reactive.svelte.ts"
  import type { RadioGroupProps } from "./types.ts"

  let { value = $bindable(), defaultValue, onValueChange, disabled = false, orientation = "horizontal", children }: RadioGroupProps = $props()
  let inner = $state("")
  $effect.pre(() => {
    if (value === undefined && defaultValue !== undefined && inner === "") inner = defaultValue
  })
  const state = $derived<ChoiceState>({ kind: "radio-group", value: (value ?? inner) === "" ? [] : [value ?? inner], type: "single", disabled, orientation })
  let el = $state<HTMLElement | null>(null)
  $effect(() => (el ? bindChoice(el, "radio-group") : undefined))
  $effect(() => {
    void state
    if (el) syncChoiceRoving(el, "radio-group")
  })
  setChoiceContext({
    state: () => state,
    select(v) {
      const next = reduceChoice(state, { type: "SELECT", value: v })
      if (next === state) return
      if (value === undefined) inner = v
      else value = v
      onValueChange?.(v)
    },
  })
</script>

<div bind:this={el} {...toAttrs(getChoiceRootProps(state))}>{@render children?.()}</div>
