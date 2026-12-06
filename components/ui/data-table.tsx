"use client"

import * as React from "react"

import { ArrowDownIcon, ArrowUpIcon, CheckIcon, MinusIcon } from "@/components/ui/icons"
import { allState, nextSort, selectRange, sortRows, toggleSelected, type SortState } from "@/lib/table-sort"
import { cn } from "@/lib/utils"

type DataTableLabels = { empty: string; selectAll: string; selectRow: string; sortedAsc: string; sortedDesc: string; selected: (n: number) => string }
const DEFAULT_LABELS: DataTableLabels = {
  empty: "Nenhum item",
  selectAll: "Selecionar tudo",
  selectRow: "Selecionar linha",
  sortedAsc: "ordem crescente",
  sortedDesc: "ordem decrescente",
  selected: (n) => `${n} selecionado${n === 1 ? "" : "s"}`,
}

type DataTableColumn<T> = {
  key: string
  header: React.ReactNode
  /** Valor usado para ordenar; padrao: row[key]. */
  value?: (row: T) => unknown
  cell?: (row: T) => React.ReactNode
  sortable?: boolean
  align?: "left" | "right" | "center"
  /** Largura CSS (ex.: "8rem", "30%"). Sem largura a coluna divide o espaco restante. */
  width?: string
  /** Aplica fonte mono e algarismos tabulares (ids, tamanhos, datas). */
  mono?: boolean
}

type DataTableProps<T> = {
  rows: readonly T[]
  columns: readonly DataTableColumn<T>[]
  rowId: (row: T) => string
  /** Habilita checkboxes e selecao multipla (Shift+clique seleciona intervalo). */
  selectable?: boolean
  selected?: ReadonlySet<string>
  onSelectedChange?: (selected: Set<string>) => void
  sort?: SortState
  onSortChange?: (sort: SortState) => void
  /** Enter ou duplo clique em uma linha. */
  onActivate?: (row: T) => void
  /** Altura da area rolavel (CSS). Sem valor a tabela cresce com o conteudo. */
  maxHeight?: string
  caption?: string
  labels?: Partial<DataTableLabels>
  className?: string
}

const alignClass = { left: "text-left", right: "text-right", center: "text-center" } as const

/**
 * Tabela densa para apps desktop: linhas de 28px, cabecalho fixo, ordenacao por clique,
 * selecao multipla e navegacao por teclado (setas, Home/End, Espaco seleciona, Enter ativa).
 * Controlada ou nao: ordenacao e selecao mantem estado interno quando as props nao sao passadas.
 */
function DataTable<T>({ rows, columns, rowId, selectable, selected: selectedProp, onSelectedChange, sort: sortProp, onSortChange, onActivate, maxHeight, caption, labels, className }: DataTableProps<T>) {
  const l = { ...DEFAULT_LABELS, ...labels }
  const [sortState, setSortState] = React.useState<SortState>(null)
  const [selState, setSelState] = React.useState<Set<string>>(new Set())
  const sort = sortProp === undefined ? sortState : sortProp
  const selected = selectedProp ?? selState
  const setSort = (s: SortState) => (onSortChange ? onSortChange(s) : setSortState(s))
  const setSelected = (s: Set<string>) => (onSelectedChange ? onSelectedChange(s) : setSelState(s))

  const byKey = React.useMemo(() => new Map(columns.map((c) => [c.key, c])), [columns])
  const sorted = React.useMemo(
    () => sortRows(rows, sort, (row, key) => {
      const col = byKey.get(key)
      return col?.value ? col.value(row) : (row as Record<string, unknown>)[key]
    }),
    [rows, sort, byKey]
  )
  const order = React.useMemo(() => sorted.map(rowId), [sorted, rowId])

  const [active, setActive] = React.useState(0)
  const anchor = React.useRef<string | null>(null)
  const bodyRef = React.useRef<HTMLTableSectionElement>(null)
  const activeIndex = Math.min(active, Math.max(order.length - 1, 0))

  const focusRow = (i: number) => {
    const next = Math.max(0, Math.min(order.length - 1, i))
    setActive(next)
    bodyRef.current?.querySelectorAll<HTMLElement>("tr")[next]?.focus()
  }

  const select = (id: string, shift: boolean) => {
    if (shift && anchor.current) setSelected(selectRange(order, selected, anchor.current, id))
    else {
      setSelected(toggleSelected(selected, id))
      anchor.current = id
    }
  }

  const onRowKeyDown = (e: React.KeyboardEvent, row: T, i: number) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault()
        return focusRow(i + 1)
      case "ArrowUp":
        e.preventDefault()
        return focusRow(i - 1)
      case "Home":
        e.preventDefault()
        return focusRow(0)
      case "End":
        e.preventDefault()
        return focusRow(order.length - 1)
      case " ":
        if (selectable) {
          e.preventDefault()
          select(rowId(row), e.shiftKey)
        }
        return
      case "Enter":
        if (onActivate) {
          e.preventDefault()
          onActivate(row)
        }
        return
    }
  }

  const all = allState(order, selected)
  const cols = columns.length + (selectable ? 1 : 0)

  return (
    <div data-slot="data-table" className={cn("flex min-h-0 flex-col overflow-hidden rounded-lg border bg-card", className)}>
      <div className="min-h-0 overflow-auto" style={maxHeight ? { maxHeight } : undefined}>
        <table className="w-full table-fixed border-collapse text-xs" aria-multiselectable={selectable || undefined}>
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <colgroup>
            {selectable ? <col style={{ width: "2rem" }} /> : null}
            {columns.map((c) => (
              <col key={c.key} style={c.width ? { width: c.width } : undefined} />
            ))}
          </colgroup>
          <thead className="sticky top-0 z-10 bg-muted/80 backdrop-blur">
            <tr className="h-7 border-b">
              {selectable ? (
                <th scope="col" className="w-8 px-0">
                  <Check state={all} label={l.selectAll} onToggle={() => setSelected(all === "all" ? new Set() : new Set(order))} />
                </th>
              ) : null}
              {columns.map((c) => {
                const dir = sort?.key === c.key ? sort.dir : null
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={dir === "asc" ? "ascending" : dir === "desc" ? "descending" : c.sortable ? "none" : undefined}
                    className={cn("px-2 font-medium text-muted-foreground", alignClass[c.align ?? "left"])}
                  >
                    {c.sortable ? (
                      <button
                        type="button"
                        onClick={() => setSort(nextSort(sort, c.key))}
                        className={cn("inline-flex h-6 max-w-full items-center gap-1 rounded px-1 -mx-1 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50", c.align === "right" && "flex-row-reverse", dir && "text-foreground")}
                      >
                        <span className="truncate">{c.header}</span>
                        {dir === "asc" ? <ArrowUpIcon className="size-3 shrink-0" aria-label={l.sortedAsc} /> : dir === "desc" ? <ArrowDownIcon className="size-3 shrink-0" aria-label={l.sortedDesc} /> : null}
                      </button>
                    ) : (
                      <span className="truncate">{c.header}</span>
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody ref={bodyRef}>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={cols} className="h-16 text-center text-muted-foreground">
                  {l.empty}
                </td>
              </tr>
            ) : (
              sorted.map((row, i) => {
                const id = order[i]!
                const isSel = selected.has(id)
                return (
                  <tr
                    key={id}
                    tabIndex={i === activeIndex ? 0 : -1}
                    aria-selected={selectable ? isSel : undefined}
                    data-selected={isSel || undefined}
                    onFocus={() => setActive(i)}
                    onKeyDown={(e) => onRowKeyDown(e, row, i)}
                    onDoubleClick={() => onActivate?.(row)}
                    onClick={(e) => {
                      if (selectable && (e.shiftKey || e.ctrlKey || e.metaKey)) select(id, e.shiftKey)
                    }}
                    className="h-7 border-b border-border/60 outline-none last:border-b-0 hover:bg-muted/50 focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50 data-[selected]:bg-brand/10"
                  >
                    {selectable ? (
                      <td className="px-0">
                        <Check state={isSel ? "all" : "none"} label={l.selectRow} onToggle={() => select(id, false)} />
                      </td>
                    ) : null}
                    {columns.map((c) => (
                      <td key={c.key} className={cn("truncate px-2", alignClass[c.align ?? "left"], c.mono && "font-mono tabular-nums")}>
                        {c.cell ? c.cell(row) : String((row as Record<string, unknown>)[c.key] ?? "")}
                      </td>
                    ))}
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
      {selectable && selected.size > 0 ? (
        <div className="flex h-6 shrink-0 items-center border-t bg-sidebar px-2 font-mono text-[11px] text-muted-foreground" aria-live="polite">
          {l.selected(selected.size)}
        </div>
      ) : null}
    </div>
  )
}

function Check({ state, label, onToggle }: { state: "none" | "some" | "all"; label: string; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={state === "all" ? true : state === "some" ? "mixed" : false}
      aria-label={label}
      tabIndex={-1}
      onClick={(e) => {
        e.stopPropagation()
        onToggle()
      }}
      className="mx-auto grid size-7 place-items-center outline-none"
    >
      <span className={cn("grid size-3.5 place-items-center rounded-[4px] border border-input transition-colors", state !== "none" && "border-transparent bg-primary text-primary-foreground")}>
        {state === "all" ? <CheckIcon className="size-3" strokeWidth={3} /> : state === "some" ? <MinusIcon className="size-3" strokeWidth={3} /> : null}
      </span>
    </button>
  )
}

export { DataTable }
export type { DataTableColumn, DataTableProps, DataTableLabels }
