<script lang="ts">
  import { BUTTON_LABELS, createButton, getButtonProps, resolveLabels } from "@loccal/core"
  import { toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { ButtonProps } from "./types.ts"

  let { variant, size, type, loading = false, disabled = false, pressed, labels, locale, onclick, children }: ButtonProps = $props()
  const loc = useLocale(() => locale)
  const attrs = $derived(toAttrs(getButtonProps(createButton({ loading, disabled, pressed }).state, { variant, size, type }, resolveLabels(BUTTON_LABELS, loc.current, labels))))
</script>

<button {...attrs} onclick={(e) => (loading ? e.preventDefault() : onclick?.(e))}>{@render children?.()}</button>
