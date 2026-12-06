import { createMachine, type Attrs } from "../machine.ts"

export type SortDir = "asc" | "desc"
export type SortState = { key: string; dir: SortDir } | null
export type CheckState = "none" | "some" | "all"

export interface DataTableColumn<T = any> {
  key: string
  header: string
  /** Valor usado para ordenar; padrao: row[key]. */
  value?: (row: T) => unknown
  /** Texto da celula; padrao: String(row[key]). */
  cell?: (row: T) => string
  sortable?: boolean
  align?: "left" | "right" | "center"
  /** Largura CSS (ex.: "8rem", "30%"). */
  width?: string
  /** Fonte monoespacada e algarismos tabulares. */
  mono?: boolean
}
export interface DataTableState<T = any> {
  rows: readonly T[]
  columns: readonly DataTableColumn<T>[]
  /** Campo usado como id quando nao ha `rowId`. */
  rowKey: string
  rowId?: (row: T) => string
  sort: SortState
  selected: ReadonlySet<string>
  selectable: boolean
  /** Indice (na ordem visivel) da linha que recebe o foco por Tab. */
  active: number
  anchor: string | null
}
export type DataTableEvent =
  | { type: "SORT"; key: string }
  | { type: "SET_SORT"; sort: SortState }
  | { type: "TOGGLE"; id: string; range: boolean }
  | { type: "TOGGLE_ALL" }
  | { type: "SET_SELECTED"; selected: ReadonlySet<string> }
  | { type: "FOCUS"; index: number }

/** Ciclo do clique no cabecalho: nenhum -> asc -> desc -> nenhum. Outra coluna reinicia em asc. */
export function nextSort(current: SortState, key: string): SortState {
  if (!current || current.key !== key) return { key, dir: "asc" }
  return current.dir === "asc" ? { key, dir: "desc" } : null
}

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" })
export function compareValues(a: unknown, b: unknown): number {
  const an = a === null || a === undefined
  const bn = b === null || b === undefined
  if (an || bn) return an === bn ? 0 : an ? 1 : -1
  if (typeof a === "number" && typeof b === "number") return a - b
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime()
  if (typeof a === "boolean" && typeof b === "boolean") return Number(a) - Number(b)
  return collator.compare(String(a), String(b))
}
/** Ordena sem mutar; estavel; vazios sempre por ultimo, em qualquer direcao. */
export function sortRows<T>(rows: readonly T[], sort: SortState, value: (row: T, key: string) => unknown): T[] {
  if (!sort) return [...rows]
  const sign = sort.dir === "asc" ? 1 : -1
  return rows
    .map((row, index) => ({ row, index, v: value(row, sort.key) }))
    .sort((x, y) => {
      const xn = x.v === null || x.v === undefined
      const yn = y.v === null || y.v === undefined
      if (xn || yn) return xn === yn ? x.index - y.index : xn ? 1 : -1
      return compareValues(x.v, y.v) * sign || x.index - y.index
    })
    .map((x) => x.row)
}
export function toggleSelected(selected: ReadonlySet<string>, id: string): Set<string> {
  const next = new Set(selected)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  return next
}
export function selectRange(order: readonly string[], selected: ReadonlySet<string>, from: string, to: string): Set<string> {
  const a = order.indexOf(from)
  const b = order.indexOf(to)
  if (a < 0 || b < 0) return new Set(selected)
  const [lo, hi] = a <= b ? [a, b] : [b, a]
  const next = new Set(selected)
  for (let i = lo; i <= hi; i++) next.add(order[i]!)
  return next
}
export function allState(order: readonly string[], selected: ReadonlySet<string>): CheckState {
  if (!order.length) return "none"
  const n = order.filter((id) => selected.has(id)).length
  return n === 0 ? "none" : n === order.length ? "all" : "some"
}

export const rowIdOf = (s: DataTableState, row: unknown): string => (s.rowId ? s.rowId(row) : String((row as Record<string, unknown>)[s.rowKey]))
export const cellValue = (c: DataTableColumn, row: unknown): unknown => (c.value ? c.value(row) : (row as Record<string, unknown>)[c.key])
export const cellText = (c: DataTableColumn, row: unknown): string => (c.cell ? c.cell(row) : String((row as Record<string, unknown>)[c.key] ?? ""))
/** Linhas na ordem visivel (ordenadas). */
export function sortedDataRows(s: DataTableState): unknown[] {
  const byKey = new Map(s.columns.map((c) => [c.key, c]))
  return sortRows(s.rows, s.sort, (row, key) => {
    const c = byKey.get(key)
    return c ? cellValue(c, row) : (row as Record<string, unknown>)[key]
  })
}
export const dataTableOrder = (s: DataTableState): string[] => sortedDataRows(s).map((r) => rowIdOf(s, r))

export function reduceDataTable(s: DataTableState, e: DataTableEvent): DataTableState {
  switch (e.type) {
    case "SORT":
      return { ...s, sort: nextSort(s.sort, e.key) }
    case "SET_SORT":
      return { ...s, sort: e.sort }
    case "SET_SELECTED":
      return { ...s, selected: e.selected }
    case "FOCUS":
      return s.active === e.index ? s : { ...s, active: e.index }
    case "TOGGLE_ALL": {
      const order = dataTableOrder(s)
      return { ...s, selected: allState(order, s.selected) === "all" ? new Set() : new Set(order) }
    }
    case "TOGGLE": {
      if (!s.selectable) return s
      if (e.range && s.anchor) return { ...s, selected: selectRange(dataTableOrder(s), s.selected, s.anchor, e.id) }
      return { ...s, selected: toggleSelected(s.selected, e.id), anchor: e.id }
    }
  }
}

export function createDataTable<T = any>(initial: Partial<DataTableState<T>> = {}, cb: { onSortChange?: (s: SortState) => void; onSelectedChange?: (s: Set<string>) => void; onActivate?: (row: T) => void } = {}) {
  const m = createMachine<DataTableState<T>, DataTableEvent>({
    initial: { rows: [], columns: [], rowKey: "id", sort: null, selected: new Set(), selectable: false, active: 0, anchor: null, ...initial },
    reduce: reduceDataTable as (s: DataTableState<T>, e: DataTableEvent) => DataTableState<T>,
    onEvent(_e, prev, next) {
      if (prev.sort !== next.sort) cb.onSortChange?.(next.sort)
      if (prev.selected !== next.selected) cb.onSelectedChange?.(new Set(next.selected))
    },
  })
  return {
    ...m,
    get state() {
      return m.state
    },
    activate(row: T) {
      cb.onActivate?.(row)
    },
  }
}
export type DataTableMachine = ReturnType<typeof createDataTable>

export const DATA_TABLE_LABELS = {
  "pt-BR": { empty: "Nenhum item", selectAll: "Selecionar tudo", selectRow: "Selecionar linha", sortedAsc: "ordem crescente", sortedDesc: "ordem decrescente", selected: "{n} selecionado(s)" },
  "en-US": { empty: "No items", selectAll: "Select all", selectRow: "Select row", sortedAsc: "ascending order", sortedDesc: "descending order", selected: "{n} selected" },
  "es-ES": { empty: "Ningún elemento", selectAll: "Seleccionar todo", selectRow: "Seleccionar fila", sortedAsc: "orden ascendente", sortedDesc: "orden descendente", selected: "{n} seleccionado(s)" },
} as const
export type DataTableLabels = { empty: string; selectAll: string; selectRow: string; sortedAsc: string; sortedDesc: string; selected: string }
export const dataTableSelectedText = (l: DataTableLabels, n: number) => l.selected.replace("{n}", String(n))

export function getDataTableProps(
  s: DataTableState,
  part: "root" | "scroller" | "table" | "th" | "sort" | "row" | "check" | "footer" | "empty",
  o: { column?: DataTableColumn; index?: number; id?: string; state?: CheckState; label?: string; caption?: string; maxHeight?: string } = {}
): Attrs {
  switch (part) {
    case "root":
      return { "data-slot": "data-table" }
    case "scroller":
      return { "data-part": "scroller", style: o.maxHeight ? `max-height:${o.maxHeight}` : undefined }
    case "table":
      return { "data-part": "table", role: "table", "aria-multiselectable": s.selectable ? "true" : undefined }
    case "th": {
      const c = o.column!
      const dir = s.sort?.key === c.key ? s.sort.dir : null
      return { "data-part": "th", scope: "col", "data-align": c.align ?? "left", "aria-sort": dir === "asc" ? "ascending" : dir === "desc" ? "descending" : c.sortable ? "none" : undefined }
    }
    case "sort":
      return { "data-part": "sort", type: "button", "data-key": o.column!.key, "data-active": s.sort?.key === o.column!.key ? "true" : undefined }
    case "row": {
      const sel = s.selected.has(o.id!)
      return { "data-part": "row", "data-id": o.id, "data-index": String(o.index), tabindex: String(o.index === Math.min(s.active, Math.max(dataTableOrder(s).length - 1, 0)) ? 0 : -1), "aria-selected": s.selectable ? String(sel) : undefined, "data-selected": sel ? "true" : undefined }
    }
    case "check":
      return { "data-part": "check", type: "button", role: "checkbox", "aria-checked": o.state === "all" ? "true" : o.state === "some" ? "mixed" : "false", "aria-label": o.label, tabindex: "-1", "data-state": o.state, ...(o.id ? { "data-id": o.id } : { "data-all": "" }) }
    case "footer":
      return { "data-part": "footer", "aria-live": "polite" }
    case "empty":
      return { "data-part": "empty" }
  }
}

/** Ordenacao por clique, selecao (clique nas caixas, Ctrl/Shift+clique, Espaco), setas/Home/End e Enter/duplo clique. */
export function bindDataTable(root: HTMLElement, machine: DataTableMachine): () => void {
  const rows = () => [...root.querySelectorAll<HTMLElement>("tbody [data-part=row]")]
  const focusRow = (i: number) => {
    const n = Math.max(0, Math.min(rows().length - 1, i))
    machine.send({ type: "FOCUS", index: n })
    rows()[n]?.focus()
  }
  const rowRow = (t: EventTarget | null) => (t as Element | null)?.closest?.<HTMLElement>("[data-part=row]") ?? null
  const rowData = (el: HTMLElement) => sortedDataRows(machine.state)[Number(el.getAttribute("data-index"))] as any
  const onClick = (e: MouseEvent) => {
    const t = e.target as Element
    const sort = t.closest?.<HTMLElement>("[data-part=sort]")
    if (sort && root.contains(sort)) return void machine.send({ type: "SORT", key: sort.getAttribute("data-key")! })
    const check = t.closest?.<HTMLElement>("[data-part=check]")
    if (check && root.contains(check)) {
      if (check.hasAttribute("data-all")) return void machine.send({ type: "TOGGLE_ALL" })
      return void machine.send({ type: "TOGGLE", id: check.getAttribute("data-id")!, range: false })
    }
    const row = rowRow(t)
    if (row && machine.state.selectable && (e.shiftKey || e.ctrlKey || e.metaKey)) machine.send({ type: "TOGGLE", id: row.getAttribute("data-id")!, range: e.shiftKey })
  }
  const onKey = (e: KeyboardEvent) => {
    const row = rowRow(e.target)
    if (!row || e.target !== row) return
    const i = Number(row.getAttribute("data-index"))
    const stop = () => e.preventDefault()
    switch (e.key) {
      case "ArrowDown": return stop(), focusRow(i + 1)
      case "ArrowUp": return stop(), focusRow(i - 1)
      case "Home": return stop(), focusRow(0)
      case "End": return stop(), focusRow(rows().length - 1)
      case " ":
        if (machine.state.selectable) {
          stop()
          machine.send({ type: "TOGGLE", id: row.getAttribute("data-id")!, range: e.shiftKey })
        }
        return
      case "Enter":
        stop()
        return machine.activate(rowData(row))
    }
  }
  const onDbl = (e: MouseEvent) => {
    const row = rowRow(e.target)
    if (row) machine.activate(rowData(row))
  }
  const onFocus = (e: FocusEvent) => {
    const row = rowRow(e.target)
    if (row && e.target === row) machine.send({ type: "FOCUS", index: Number(row.getAttribute("data-index")) })
  }
  root.addEventListener("click", onClick)
  root.addEventListener("keydown", onKey)
  root.addEventListener("dblclick", onDbl)
  root.addEventListener("focusin", onFocus)
  return () => {
    root.removeEventListener("click", onClick)
    root.removeEventListener("keydown", onKey)
    root.removeEventListener("dblclick", onDbl)
    root.removeEventListener("focusin", onFocus)
  }
}
