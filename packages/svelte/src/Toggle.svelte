<script lang="ts">
  import { createButton, getTogglePressedProps } from "@loccal/core"
  import { toAttrs } from "./reactive.svelte.ts"
  import type { ToggleProps } from "./types.ts"

  let { pressed = $bindable(), defaultPressed = false, onPressedChange, variant, size, disabled = false, children }: ToggleProps = $props()
  let inner = $state(false)
  $effect.pre(() => {
    if (pressed === undefined && defaultPressed) inner = true
  })
  const cur = $derived(pressed ?? inner)
  function click() {
    if (disabled) return
    const m = createButton({ pressed: cur })
    m.send({ type: "PRESS" })
    const next = m.state.pressed === true
    if (pressed === undefined) inner = next
    else pressed = next
    onPressedChange?.(next)
  }
</script>

<button {...toAttrs(getTogglePressedProps(cur, { variant, size, disabled }))} onclick={click}>{@render children?.()}</button>
