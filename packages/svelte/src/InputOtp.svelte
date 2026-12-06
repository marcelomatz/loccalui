<script lang="ts">
  import { bindOtp, createOtp, getOtpProps, getOtpSlots } from "@loccal/core"
  import { reactive, toAttrs } from "./reactive.svelte.ts"
  import type { InputOtpProps } from "./types.ts"

  let { length = 6, value = $bindable(), defaultValue = "", onValueChange, onComplete, pattern = "digits", groups, disabled = false, invalid = false, "aria-label": ariaLabel }: InputOtpProps = $props()
  const machine = createOtp({ length, pattern, disabled, invalid, value: value ?? defaultValue }, {
    onValueChange: (v) => {
      value = v
      onValueChange?.(v)
    },
    onComplete: (v) => onComplete?.(v),
  })
  const store = reactive(machine)
  const s = $derived(store.current)
  let input = $state<HTMLInputElement | null>(null)
  $effect(() => {
    if (value !== undefined) machine.patch({ value })
  })
  $effect(() => {
    machine.patch({ length, pattern, disabled, invalid })
  })
  $effect(() => (input ? bindOtp(input, machine) : undefined))
  const slots = $derived(getOtpSlots(s))
  const layout = $derived(groups && groups.reduce((a, b) => a + b, 0) === length ? groups : [length])
  const starts = $derived(layout.map((_, i) => layout.slice(0, i).reduce((a, b) => a + b, 0)))
</script>

<div {...toAttrs(getOtpProps(s, "root"))}>
  <input bind:this={input} {...toAttrs(getOtpProps(s, "input", undefined, ariaLabel))} value={s.value} onchange={() => {}} />
  {#each layout as n, gi}
    {#if gi > 0}<div data-part="separator" role="separator"></div>{/if}
    <div data-part="group">
      {#each slots.slice(starts[gi], starts[gi] + n) as slot}
        <div {...toAttrs(getOtpProps(s, "slot", slot))}>{slot.char}{#if slot.caret}<span data-part="caret"></span>{/if}</div>
      {/each}
    </div>
  {/each}
</div>
