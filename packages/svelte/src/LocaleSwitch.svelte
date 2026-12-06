<script lang="ts">
  import { bindLocaleSwitch, getLocaleOptionProps, getLocaleSwitchProps, LOCALES, LOCALE_SWITCH_LABELS, resolveLabels } from "@loccal/core"
  import { toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { LocaleSwitchProps } from "./types.ts"

  let { label, locale }: LocaleSwitchProps = $props()
  const current = useLocale(() => undefined)
  const own = useLocale(() => locale)
  let root = $state<HTMLElement | null>(null)
  $effect(() => (root ? bindLocaleSwitch(root) : undefined))
</script>

<div bind:this={root} {...toAttrs(getLocaleSwitchProps(label ?? resolveLabels(LOCALE_SWITCH_LABELS, own.current, undefined).label))}>
  {#each LOCALES as item (item.id)}
    <button {...toAttrs(getLocaleOptionProps(current.current, item))}>{item.short}</button>
  {/each}
</div>
