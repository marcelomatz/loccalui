import { applyAttrs, bindDataTable, createDataTable, DATA_TABLE_LABELS, dataTableOrder, dataTableSelectedText, allState, cellText, getDataTableProps, resolveLabels, rowIdOf, sortedDataRows, type DataTableColumn } from "@loccal/core"
import { define, el, LoccalElement } from "./base.ts"

/**
 * `<loccal-data-table selectable max-height caption row-key>` com as propriedades `rows`, `columns` ({ key, header, value?, cell?, sortable?, align?, width?, mono? }),
 * `sort` ({ key, dir } | null) e `selected` (Set de ids); `rowId` opcional (funcao). Linhas de `row-key` (padrao "id") identificam cada item.
 * Eventos: `loccal-sort-change` { sort }, `loccal-selected-change` { selected }, `loccal-activate` { row } (Enter ou duplo clique).
 */
export class LoccalDataTable extends LoccalElement {
  static observedAttributes = ["selectable", "max-height", "caption", "row-key", "locale", "labels"]
  #machine = createDataTable({}, {
    onSortChange: (sort) => this.emit("loccal-sort-change", { sort }),
    onSelectedChange: (selected) => this.emit("loccal-selected-change", { selected }),
    onActivate: (row) => this.emit("loccal-activate", { row }),
  })
  #pending: Record<string, unknown> = {}

  #set(patch: Record<string, unknown>): void {
    if (this.ready) this.#machine.patch(patch as never)
    else Object.assign(this.#pending, patch)
  }
  get rows(): readonly unknown[] {
    return this.#machine.state.rows
  }
  set rows(v: readonly unknown[]) {
    this.#set({ rows: v })
  }
  get columns(): readonly DataTableColumn[] {
    return this.#machine.state.columns
  }
  set columns(v: readonly DataTableColumn[]) {
    this.#set({ columns: v })
  }
  get sort() {
    return this.#machine.state.sort
  }
  set sort(v) {
    this.#set({ sort: v ?? null })
  }
  get selected(): ReadonlySet<string> {
    return this.#machine.state.selected
  }
  set selected(v: ReadonlySet<string> | string[]) {
    this.#set({ selected: new Set(v) })
  }
  set rowId(fn: ((row: any) => string) | undefined) {
    this.#set({ rowId: fn })
  }

  protected setup(): void {
    this.#machine.patch(this.#pending as never)
    this.own(bindDataTable(this, this.#machine))
    this.own(this.#machine.subscribe(() => this.#render()))
  }
  protected update(): void {
    this.#machine.patch({ selectable: this.bool("selectable"), rowKey: this.getAttribute("row-key") ?? "id" })
    this.#render()
  }

  #render(): void {
    const s = this.#machine.state
    const l = resolveLabels(DATA_TABLE_LABELS, this.locale, this.labels)
    applyAttrs(this, getDataTableProps(s, "root"))
    const order = dataTableOrder(s)
    const rows = sortedDataRows(s)
    const all = allState(order, s.selected)
    const headRow = el("tr", { "data-part": "head-row" })
    const check = (state: "none" | "some" | "all", label: string, id?: string) => {
      const b = el("button", {})
      applyAttrs(b, getDataTableProps(s, "check", { state, label, id }))
      b.append(el("span", { "data-part": "check-box", "data-state": state }))
      return b
    }
    if (s.selectable) headRow.append(Object.assign(el("th", { "data-part": "th", "data-kind": "check", scope: "col" }), { }) as HTMLElement)
    if (s.selectable) headRow.lastElementChild!.append(check(all, l.selectAll))
    for (const c of s.columns) {
      const th = el("th", {})
      applyAttrs(th, getDataTableProps(s, "th", { column: c }))
      if (c.width) th.style.width = c.width
      if (c.sortable) {
        const b = el("button", {})
        applyAttrs(b, getDataTableProps(s, "sort", { column: c }))
        b.append(el("span", { "data-part": "th-label" }, c.header))
        if (s.sort?.key === c.key) b.append(el("span", { "data-part": "sort-icon", "data-dir": s.sort.dir, role: "img", "aria-label": s.sort.dir === "asc" ? l.sortedAsc : l.sortedDesc }, s.sort.dir === "asc" ? "↑" : "↓"))
        th.append(b)
      } else th.append(el("span", { "data-part": "th-label" }, c.header))
      headRow.append(th)
    }
    const tbody = el("tbody", {})
    if (!rows.length) {
      const td = el("td", { "data-part": "empty", colspan: String(s.columns.length + (s.selectable ? 1 : 0)) }, l.empty)
      tbody.append(el("tr", {}, td))
    }
    rows.forEach((row, i) => {
      const id = rowIdOf(s, row)
      const tr = el("tr", {})
      applyAttrs(tr, getDataTableProps(s, "row", { index: i, id }))
      if (s.selectable) {
        const td = el("td", { "data-part": "cell", "data-kind": "check" })
        td.append(check(s.selected.has(id) ? "all" : "none", l.selectRow, id))
        tr.append(td)
      }
      for (const c of s.columns) tr.append(el("td", { "data-part": "cell", "data-align": c.align ?? "left", ...(c.mono ? { "data-mono": "" } : {}) }, cellText(c, row)))
      tbody.append(tr)
    })
    const table = el("table", {}, ...(this.getAttribute("caption") ? [el("caption", { "data-part": "caption" }, this.getAttribute("caption")!)] : []), el("thead", {}, headRow), tbody)
    applyAttrs(table, getDataTableProps(s, "table"))
    const scroller = el("div", {}, table)
    applyAttrs(scroller, getDataTableProps(s, "scroller", { maxHeight: this.getAttribute("max-height") ?? undefined }))
    const nodes: Node[] = [scroller]
    if (s.selectable && s.selected.size > 0) {
      const f = el("div", {}, dataTableSelectedText(l, s.selected.size))
      applyAttrs(f, getDataTableProps(s, "footer"))
      nodes.push(f)
    }
    const hadFocus = this.contains(document.activeElement) && (document.activeElement as HTMLElement).getAttribute("data-part") === "row"
    const idx = hadFocus ? Number((document.activeElement as HTMLElement).getAttribute("data-index")) : -1
    this.replaceChildren(...nodes)
    if (hadFocus) this.querySelectorAll<HTMLElement>("tbody [data-part=row]")[idx]?.focus()
  }
}
define("loccal-data-table", LoccalDataTable)
