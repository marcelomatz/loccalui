<script lang="ts">
  import { bindNavigationMenu, createNavigationMenu, getNavigationMenuProps, hasPanel, NAVIGATION_MENU_LABELS, resolveLabels } from "@loccal/core"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { NavigationMenuProps } from "./types.ts"

  let { items, onOpenChange, "aria-label": ariaLabel, labels, locale }: NavigationMenuProps = $props()
  const base = $props.id()
  const loc = useLocale(() => locale)
  const machine = createNavigationMenu({ items })
  $effect(() => {
    machine.send({ type: "SET_ITEMS", items })
  })
  const store = reactive(machine)
  const s = $derived(store.current)
  let root = $state<HTMLElement | null>(null)
  $effect(() => (root ? bindNavigationMenu(root, machine) : undefined))
  let last: string | null = null
  $effect(() => {
    const open = s.open
    if (open !== last) {
      last = open
      onOpenChange?.(open)
    }
  })
  const l = $derived(resolveLabels(NAVIGATION_MENU_LABELS, loc.current, labels))
</script>

<nav bind:this={root} {...toAttrs(getNavigationMenuProps(s, "root", base, { label: ariaLabel ?? l.label }))}>
  <ul {...toAttrs(getNavigationMenuProps(s, "list", base))}>
    {#each s.items as item (item.id)}
      <li {...toAttrs(getNavigationMenuProps(s, "item", base, { item }))}>
        {#if hasPanel(item)}
          <button {...toAttrs(getNavigationMenuProps(s, "trigger", base, { item }))}>{item.label}<span data-part="chevron" aria-hidden="true">▾</span></button>
          <div {...toAttrs(getNavigationMenuProps(s, "panel", base, { item }))}>
            {#if item.title}<div data-part="panel-title">{item.title}</div>{/if}
            {#each item.links ?? [] as link (link.href)}
              <a {...toAttrs(getNavigationMenuProps(s, "panel-link", base, { link }))}>
                <span data-part="panel-link-label">{link.label}</span>
                {#if link.description}<span data-part="panel-link-description">{link.description}</span>{/if}
              </a>
            {/each}
          </div>
        {:else}
          <a {...toAttrs(getNavigationMenuProps(s, "link", base, { item }))}>{item.label}</a>
        {/if}
      </li>
    {/each}
  </ul>
</nav>
