<script lang="ts">
  import { allState, bindDataTable, cellText, createDataTable, DATA_TABLE_LABELS, dataTableOrder, dataTableSelectedText, getDataTableProps, resolveLabels, rowIdOf, sortedDataRows, type CheckState } from "@loccal/core"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { DataTableProps } from "./types.ts"

  let { rows, columns, rowId = "id", selectable = false, selected, onSelectedChange, sort, onSortChange, onActivate, maxHeight, caption, labels, locale }: DataTableProps = $props()
  const loc = useLocale(() => locale)
  const machine = createDataTable({}, {
    onSortChange: (s) => onSortChange?.(s),
    onSelectedChange: (s) => onSelectedChange?.(s),
    onActivate: (r) => onActivate?.(r),
  })
  const patch = () =>
    machine.patch({ rows, columns, selectable, ...(typeof rowId === "function" ? { rowId } : { rowKey: rowId, rowId: undefined }), ...(sort !== undefined ? { sort } : {}), ...(selected !== undefined ? { selected } : {}) } as never)
  patch()
  $effect(() => {
    patch()
  })
  const store = reactive(machine)
  const s = $derived(store.current)
  let root = $state<HTMLElement | null>(null)
  $effect(() => (root ? bindDataTable(root, machine as never) : undefined))
  const l = $derived(resolveLabels(DATA_TABLE_LABELS, loc.current, labels))
  const list = $derived(sortedDataRows(s))
  const all = $derived(allState(dataTableOrder(s), s.selected))
</script>

{#snippet check(state: CheckState, label: string, id?: string)}
  <button {...toAttrs(getDataTableProps(s, "check", { state, label, id }))}><span data-part="check-box" data-state={state}></span></button>
{/snippet}

<div bind:this={root} {...toAttrs(getDataTableProps(s, "root"))}>
  <div {...toAttrs(getDataTableProps(s, "scroller"))} style={maxHeight ? `max-height:${maxHeight}` : undefined}>
    <table {...toAttrs(getDataTableProps(s, "table"))}>
      {#if caption}<caption data-part="caption">{caption}</caption>{/if}
      <thead>
        <tr data-part="head-row">
          {#if s.selectable}<th data-part="th" data-kind="check" scope="col">{@render check(all, l.selectAll)}</th>{/if}
          {#each s.columns as c (c.key)}
            <th {...toAttrs(getDataTableProps(s, "th", { column: c }))} style={c.width ? `width:${c.width}` : undefined}>
              {#if c.sortable}
                <button {...toAttrs(getDataTableProps(s, "sort", { column: c }))}>
                  <span data-part="th-label">{c.header}</span>
                  {#if s.sort?.key === c.key}<span data-part="sort-icon" data-dir={s.sort.dir} role="img" aria-label={s.sort.dir === "asc" ? l.sortedAsc : l.sortedDesc}>{s.sort.dir === "asc" ? "↑" : "↓"}</span>{/if}
                </button>
              {:else}
                <span data-part="th-label">{c.header}</span>
              {/if}
            </th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#if !list.length}
          <tr><td data-part="empty" colspan={s.columns.length + (s.selectable ? 1 : 0)}>{l.empty}</td></tr>
        {:else}
          {#each list as row, i (rowIdOf(s, row))}
            {@const id = rowIdOf(s, row)}
            <tr {...toAttrs(getDataTableProps(s, "row", { index: i, id }))}>
              {#if s.selectable}<td data-part="cell" data-kind="check">{@render check(s.selected.has(id) ? "all" : "none", l.selectRow, id)}</td>{/if}
              {#each s.columns as c (c.key)}
                <td data-part="cell" data-align={c.align ?? "left"} data-mono={c.mono ? "" : undefined}>{cellText(c, row)}</td>
              {/each}
            </tr>
          {/each}
        {/if}
      </tbody>
    </table>
  </div>
  {#if s.selectable && s.selected.size > 0}<div {...toAttrs(getDataTableProps(s, "footer"))}>{dataTableSelectedText(l, s.selected.size)}</div>{/if}
</div>
