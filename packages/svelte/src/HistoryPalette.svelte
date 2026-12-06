<script lang="ts">
  import { HISTORY_PALETTE_LABELS, historyToCommandItem, resolveLabels } from "@loccal/core"
  import Command from "./Command.svelte"
  import Dialog from "./Dialog.svelte"
  import { useLocale } from "./reactive.svelte.ts"
  import type { HistoryPaletteProps } from "./types.ts"

  let { open = $bindable(false), query = $bindable(""), onQueryChange, items, onInsert, onRun, now, labels, locale }: HistoryPaletteProps = $props()
  const loc = useLocale(() => locale)
  const l = $derived(resolveLabels(HISTORY_PALETTE_LABELS, loc.current, labels))
  const commandItems = $derived(items.map((x) => historyToCommandItem(x, now ?? Date.now(), loc.current)))
  $effect(() => {
    if (!open) {
      query = ""
      onQueryChange?.("")
    }
  })
</script>

<Dialog bind:open title={l.title} description={l.description}>
  <Command items={commandItems} filter={false} bind:query {onQueryChange} placeholder={l.placeholder} labels={{ empty: l.empty, label: l.title }} onSelect={(item, { run }) => {
    const x = items.find((i) => i.id === item.id)
    if (!x) return
    if (run) onRun?.(x)
    else onInsert(x)
    open = false
  }} />
  {#snippet footer()}Enter {l.insert}  Ctrl+Enter {l.run}  Esc{/snippet}
</Dialog>
