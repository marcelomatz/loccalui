<script lang="ts">
  import { createTabs, getTabsProps, resolveLabels, TABS_LABELS } from "@loccal/core"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import { setTabsContext } from "./tabs-context.svelte.ts"
  import type { TabsProps } from "./types.ts"

  let { value = $bindable(), defaultValue, onValueChange, orientation = "horizontal", activation = "automatic", labels, locale, children }: TabsProps = $props()
  const base = $props.id()
  const loc = useLocale(() => locale)
  const machine = createTabs({ value: value ?? defaultValue, orientation, activation }, (v) => {
    value = v
    onValueChange?.(v)
  })
  const store = reactive(machine)
  const s = $derived(store.current)
  let root = $state<HTMLElement | null>(null)

  setTabsContext({ machine, state: () => store.current, base, labels: () => resolveLabels(TABS_LABELS, loc.current, labels) })

  // Descobre as abas pelo DOM a cada atualizacao; so notifica a maquina se mudou.
  let seen = ""
  $effect(() => {
    void s
    const tabs = Array.from(root?.querySelectorAll<HTMLElement>("[data-part=tab]") ?? []).map((t) => ({ value: t.dataset.value ?? "", disabled: t.hasAttribute("disabled") }))
    const k = JSON.stringify(tabs)
    if (k === seen) return
    seen = k
    machine.send({ type: "SET_TABS", tabs })
    if (value !== undefined) machine.patch({ value, focused: value })
  })
  $effect(() => {
    if (value !== undefined) machine.patch({ value, focused: value })
  })
  $effect(() => {
    machine.patch({ orientation, activation })
  })
</script>

<div bind:this={root} {...toAttrs(getTabsProps(s, "root", base))}>{@render children?.()}</div>
