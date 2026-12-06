<script lang="ts">
  import { bindSelect, createSelect, getSelectProps, resolveLabels, selectedLabel, SELECT_LABELS } from "@loccal/core"
  import Icon from "./Icon.svelte"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { SelectProps } from "./types.ts"

  let { options, value = $bindable(), defaultValue, onValueChange, onOpenChange, placeholder, name, disabled = false, labels, locale }: SelectProps = $props()
  const base = $props.id()
  const loc = useLocale(() => locale)
  const machine = createSelect(
    { options, value: value ?? defaultValue, disabled },
    (v) => {
      value = v
      onValueChange?.(v)
    },
    (o) => onOpenChange?.(o),
  )
  const store = reactive(machine)
  const s = $derived(store.current)
  let trigger = $state<HTMLElement | null>(null)
  let listbox = $state<HTMLElement | null>(null)

  $effect(() => {
    machine.send({ type: "SET_OPTIONS", options })
    if (value !== undefined) machine.patch({ value })
  })
  $effect(() => {
    if (value !== undefined) machine.patch({ value })
  })
  $effect(() => {
    machine.patch({ disabled })
  })
  $effect(() => (trigger && listbox ? bindSelect({ trigger, listbox }, machine) : undefined))

  const l = $derived(resolveLabels(SELECT_LABELS, loc.current, labels))
  const ids = $derived({ trigger: `${base}-trigger`, listbox: `${base}-listbox`, option: `${base}-opt` })
</script>

<div {...toAttrs(getSelectProps(s, "root", ids))}>
  <button bind:this={trigger} {...toAttrs(getSelectProps(s, "trigger", ids))}>
    <span data-part="value">{selectedLabel(s) ?? placeholder ?? l.placeholder}</span>
    <Icon name="chevron-down" />
  </button>
  <div bind:this={listbox} {...toAttrs(getSelectProps(s, "listbox", ids))}>
    {#each s.options as o, i (o.value)}
      <div {...toAttrs(getSelectProps(s, "option", ids, { index: i }))}>
        <span data-part="option-label">{o.label}</span>
        <Icon name="check" size={14} />
      </div>
    {/each}
    {#if s.options.length === 0}<div data-part="empty">{l.empty}</div>{/if}
  </div>
  <input {...toAttrs(getSelectProps(s, "input", ids, { name }))} readonly />
</div>
