"use client"
import { useEffect, useRef, useState } from "react"
import { allState, bindDataTable, createDataTable, DATA_TABLE_LABELS, dataTableOrder, dataTableSelectedText, cellText, getDataTableProps, resolveLabels, rowIdOf, sortedDataRows, type CheckState, type DataTableColumn, type DataTableLabels, type Locale, type SortState } from "@loccal/core"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export interface DataTableProps<T = any> {
  rows: readonly T[]
  columns: readonly DataTableColumn<T>[]
  /** Campo-id (padrao "id") ou funcao que devolve o id da linha. */
  rowId?: string | ((row: T) => string)
  selectable?: boolean
  selected?: ReadonlySet<string>
  onSelectedChange?: (selected: Set<string>) => void
  sort?: SortState
  onSortChange?: (sort: SortState) => void
  /** Enter ou duplo clique em uma linha. */
  onActivate?: (row: T) => void
  maxHeight?: string
  caption?: string
  labels?: Partial<DataTableLabels>
  locale?: Locale
}

export function DataTable<T = any>({ rows, columns, rowId, selectable = false, selected, onSelectedChange, sort, onSortChange, onActivate, maxHeight, caption, labels, locale: localeProp }: DataTableProps<T>) {
  const l = resolveLabels(DATA_TABLE_LABELS, useLocale(localeProp), labels)
  const latest = useRef({ onSelectedChange, onSortChange, onActivate })
  latest.current = { onSelectedChange, onSortChange, onActivate }
  const [machine] = useState(() => createDataTable<T>({}, { onSortChange: (s) => latest.current.onSortChange?.(s), onSelectedChange: (s) => latest.current.onSelectedChange?.(s), onActivate: (r) => latest.current.onActivate?.(r) }))
  const patch = { rows, columns, selectable, ...(typeof rowId === "function" ? { rowId } : { rowKey: rowId ?? "id", rowId: undefined }), ...(sort !== undefined ? { sort } : {}), ...(selected !== undefined ? { selected } : {}) }
  const synced = useRef(false)
  if (!synced.current) {
    machine.patch(patch as never)
    synced.current = true
  }
  useEffect(() => {
    machine.patch(patch as never)
  })
  const s = useMachine(machine)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => bindDataTable(root.current!, machine as never), [machine])
  const list = sortedDataRows(s)
  const all = allState(dataTableOrder(s), s.selected)
  const check = (state: CheckState, label: string, id?: string) => (
    <button {...toReactProps(getDataTableProps(s, "check", { state, label, id }))}>
      <span data-part="check-box" data-state={state} />
    </button>
  )
  return (
    <div ref={root} {...toReactProps(getDataTableProps(s, "root"))}>
      <div {...toReactProps(getDataTableProps(s, "scroller"))} style={maxHeight ? { maxHeight } : undefined}>
        <table {...toReactProps(getDataTableProps(s, "table"))}>
          {caption ? <caption data-part="caption">{caption}</caption> : null}
          <thead>
            <tr data-part="head-row">
              {s.selectable ? <th data-part="th" data-kind="check" scope="col">{check(all, l.selectAll)}</th> : null}
              {s.columns.map((c) => (
                <th key={c.key} {...toReactProps(getDataTableProps(s, "th", { column: c }))} style={c.width ? { width: c.width } : undefined}>
                  {c.sortable ? (
                    <button {...toReactProps(getDataTableProps(s, "sort", { column: c }))}>
                      <span data-part="th-label">{c.header}</span>
                      {s.sort?.key === c.key ? <span data-part="sort-icon" data-dir={s.sort.dir} role="img" aria-label={s.sort.dir === "asc" ? l.sortedAsc : l.sortedDesc}>{s.sort.dir === "asc" ? "↑" : "↓"}</span> : null}
                    </button>
                  ) : (
                    <span data-part="th-label">{c.header}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {!list.length ? (
              <tr><td data-part="empty" colSpan={s.columns.length + (s.selectable ? 1 : 0)}>{l.empty}</td></tr>
            ) : (
              list.map((row, i) => {
                const id = rowIdOf(s, row)
                return (
                  <tr key={id} {...toReactProps(getDataTableProps(s, "row", { index: i, id }))}>
                    {s.selectable ? <td data-part="cell" data-kind="check">{check(s.selected.has(id) ? "all" : "none", l.selectRow, id)}</td> : null}
                    {s.columns.map((c) => (
                      <td key={c.key} data-part="cell" data-align={c.align ?? "left"} data-mono={c.mono ? "" : undefined}>{cellText(c, row)}</td>
                    ))}
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
      {s.selectable && s.selected.size > 0 ? <div {...toReactProps(getDataTableProps(s, "footer"))}>{dataTableSelectedText(l, s.selected.size)}</div> : null}
    </div>
  )
}
