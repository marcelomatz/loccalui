<script lang="ts">
  import { bindCommand, COMMAND_LABELS, createCommand, getCommandProps, resolveLabels, visibleCommandItems, type CommandItem } from "@loccal/core"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { CommandProps } from "./types.ts"

  let { items, query = $bindable(), onQueryChange, onSelect, filter = true, placeholder, "aria-label": ariaLabel, labels, locale }: CommandProps = $props()
  const base = $props.id()
  const loc = useLocale(() => locale)
  const machine = createCommand({ items, query: query ?? "", filter }, {
    onSelect: (i, o) => onSelect?.(i, o),
    onQueryChange: (q) => {
      query = q
      onQueryChange?.(q)
    },
  })
  const store = reactive(machine)
  const s = $derived(store.current)
  let root = $state<HTMLElement | null>(null)
  $effect(() => {
    machine.patch({ filter })
  })
  $effect(() => {
    machine.send({ type: "SET_ITEMS", items })
  })
  $effect(() => {
    if (query !== undefined && query !== machine.state.query) machine.send({ type: "SET_QUERY", query })
  })
  $effect(() => (root ? bindCommand(root, machine) : undefined))
  const l = $derived(resolveLabels(COMMAND_LABELS, loc.current, labels))
  const label = $derived(ariaLabel ?? l.label)
  const visible = $derived(visibleCommandItems(s))
  const groups = $derived.by(() => {
    const out: { group?: string; items: CommandItem[] }[] = []
    for (const it of visible) {
      const last = out[out.length - 1]
      if (last && last.group === it.group) last.items.push(it)
      else out.push({ group: it.group, items: [it] })
    }
    return out
  })
</script>

{#snippet option(item: CommandItem)}
  <div {...toAttrs(getCommandProps(s, "option", base, { item }))}>
    <span data-part="label" data-mono={item.mono ? "" : undefined}>{item.label}</span>
    {#if item.meta}<span data-part="meta">{item.meta}</span>{/if}
  </div>
{/snippet}

<div bind:this={root} {...toAttrs(getCommandProps(s, "root", base))}>
  <input {...toAttrs(getCommandProps(s, "input", base, { label, placeholder: placeholder ?? l.placeholder }))} value={s.query} onchange={() => {}} />
  <div {...toAttrs(getCommandProps(s, "list", base, { label }))}>
    {#if !visible.length}<div {...toAttrs(getCommandProps(s, "empty", base))}>{l.empty}</div>{/if}
    {#each groups as g}
      {#if g.group}
        <div {...toAttrs(getCommandProps(s, "group", base, { group: g.group }))}>
          <div data-part="group-label" aria-hidden="true">{g.group}</div>
          {#each g.items as item (item.id)}{@render option(item)}{/each}
        </div>
      {:else}
        {#each g.items as item (item.id)}{@render option(item)}{/each}
      {/if}
    {/each}
  </div>
</div>
