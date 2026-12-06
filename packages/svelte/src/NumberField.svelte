<script lang="ts">
  import { bindNumberField, createNumberField, getNumberFieldProps, NUMBER_FIELD_LABELS, numberFieldText, resolveLabels } from "@loccal/core"
  import Icon from "./Icon.svelte"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { NumberFieldProps } from "./types.ts"

  let { value = $bindable(), defaultValue = null, onValueChange, min, max, step = 1, fractionDigits, unit, disabled = false, invalid = false, id, "aria-label": ariaLabel, labels, locale }: NumberFieldProps = $props()
  const loc = useLocale(() => locale)
  const machine = createNumberField({ value: value === undefined ? defaultValue : value, min, max, step, fractionDigits, disabled, invalid }, (next) => {
    value = next
    onValueChange?.(next)
  })
  const store = reactive(machine)
  const s = $derived(store.current)
  let root = $state<HTMLElement | null>(null)
  $effect(() => {
    if (value !== undefined) machine.patch({ value })
  })
  $effect(() => {
    machine.patch({ min, max, step, fractionDigits, disabled, invalid })
  })
  $effect(() => (root ? bindNumberField(root, machine) : undefined))
  const l = $derived(resolveLabels(NUMBER_FIELD_LABELS, loc.current, labels))
</script>

<div bind:this={root} {...toAttrs(getNumberFieldProps(s, "root"))}>
  <button {...toAttrs(getNumberFieldProps(s, "decrease", l))}><Icon name="minus" size={12} /></button>
  <input {id} aria-label={ariaLabel} {...toAttrs(getNumberFieldProps(s, "input"))} value={numberFieldText(s)} onchange={() => {}} />
  {#if unit}<span data-part="unit">{unit}</span>{/if}
  <button {...toAttrs(getNumberFieldProps(s, "increase", l))}><Icon name="plus" size={12} /></button>
</div>
