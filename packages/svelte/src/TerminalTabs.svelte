<script lang="ts">
  import { bindTabList, createTabList, getTabListProps, resolveLabels, TERMINAL_TABS_LABELS } from "@loccal/core"
  import Icon from "./Icon.svelte"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { TerminalTabsProps } from "./types.ts"

  // Controlado: `tabs` e `activeId` pertencem ao pai.
  let props: TerminalTabsProps = $props()
  const base = $props.id()
  const loc = useLocale(() => props.locale)
  const machine = createTabList(
    { tabs: props.tabs, activeId: props.activeId ?? props.tabs[0]?.id },
    {
      onSelect: (id) => props.onselect?.(id),
      onClose: (id) => props.onclose?.(id),
      onRename: (id, title) => props.onrename?.(id, title),
      onReorder: (tabs) => props.onreorder?.(tabs),
      controlled: () => ({ tabs: props.tabs, activeId: props.activeId }),
    },
  )
  const store = reactive(machine)
  const s = $derived(store.current)
  let list = $state<HTMLElement | null>(null)
  let newBtn = $state<HTMLElement | null>(null)

  $effect(() => {
    machine.send({ type: "SET_TABS", tabs: props.tabs })
    if (props.activeId !== undefined) machine.patch({ activeId: props.activeId })
  })
  $effect(() => (list ? bindTabList({ list, newButton: newBtn, onNew: () => props.onnew?.() }, machine, getComputedStyle(list).direction === "rtl") : undefined))

  const l = $derived(resolveLabels(TERMINAL_TABS_LABELS, loc.current, props.labels))
</script>

<div {...toAttrs(getTabListProps(s, "root", base))}>
  <div bind:this={list} {...toAttrs(getTabListProps(s, "list", base, undefined, l))}>
    {#each s.tabs as t (t.id)}
      <div {...toAttrs(getTabListProps(s, "tab", base, t.id))}>
        <span data-part="status" data-status={t.status ?? "running"}></span>
        {#if s.editingId === t.id}
          <input {...toAttrs(getTabListProps(s, "rename-input", base, t.id, l))} />
        {:else}
          <span data-part="title">{t.title}</span>
        {/if}
        <button {...toAttrs(getTabListProps(s, "close", base, t.id, l))}><Icon name="x" size={12} /></button>
      </div>
    {/each}
  </div>
  <button bind:this={newBtn} {...toAttrs(getTabListProps(s, "new", base, undefined, l))}><Icon name="plus" size={14} /></button>
  {@render props.trailing?.()}
</div>
