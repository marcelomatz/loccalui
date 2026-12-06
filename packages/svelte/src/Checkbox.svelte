<script lang="ts">
  import { checkboxMarkSvg, getToggleIndicatorProps, getToggleInputProps, getToggleProps, reduceToggle, type CheckedValue } from "@loccal/core"
  import { toAttrs } from "./reactive.svelte.ts"
  import type { CheckableProps } from "./types.ts"

  let { checked = $bindable(), defaultChecked = false, onCheckedChange, disabled = false, required = false, name, value, size }: CheckableProps = $props()
  let inner = $state<CheckedValue>(false)
  $effect.pre(() => {
    if (checked === undefined && inner === false && defaultChecked) inner = true
  })
  const cur = $derived<CheckedValue>(checked ?? inner)
  const state = $derived({ checked: cur, disabled, required })
  const input = $derived(getToggleInputProps(state, { name, value }))
  function click(e: MouseEvent) {
    if (disabled) return e.preventDefault()
    const next = reduceToggle(state, { type: "TOGGLE" }).checked
    if (checked === undefined) inner = next
    else checked = next
    onCheckedChange?.(next === true)
  }
</script>

<button {...toAttrs(getToggleProps("checkbox", state, { size }))} onclick={click}><span {...toAttrs(getToggleIndicatorProps("checkbox", state))}>{@html "checkbox" === "checkbox" ? checkboxMarkSvg(cur) : ""}</span></button>
{#if input}<input {...toAttrs(input)} checked={cur === true} readonly />{/if}
