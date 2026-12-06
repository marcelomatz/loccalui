<script lang="ts">
  import { formatItemValue, getStatusBarProps, normalizeItems, resolveLabels, STATUS_BAR_LABELS } from "@loccal/core"
  import { toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { StatusBarProps } from "./types.ts"

  let { items, labels, locale, onitemclick }: StatusBarProps = $props()
  const loc = useLocale(() => locale)
  const l = $derived(resolveLabels(STATUS_BAR_LABELS, loc.current, labels))
  const model = $derived(normalizeItems(items))
  const groups = $derived([
    ["start", model.start],
    ["end", model.end],
  ] as const)
</script>

<div {...toAttrs(getStatusBarProps("root", { labels: l }))}>
  {#each groups as [align, list] (align)}
    <div {...toAttrs(getStatusBarProps("group", { align }))}>
      {#each list as it (it.id)}
        <span
          {...toAttrs(getStatusBarProps("item", { item: it }))}
          onclick={it.interactive ? () => onitemclick?.(it.id) : undefined}
          onkeydown={it.interactive ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onitemclick?.(it.id)) : undefined}
        >
          {#if it.label}<span data-part="item-label">{it.label}</span>{/if}
          <span data-part="item-value">{formatItemValue(it.value, loc.current)}</span>
        </span>
      {/each}
    </div>
  {/each}
</div>
