import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type PropType } from "vue"
import { allState, bindDataTable, createDataTable, DATA_TABLE_LABELS, dataTableOrder, dataTableSelectedText, cellText, getDataTableProps, resolveLabels, rowIdOf, sortedDataRows, type CheckState, type DataTableColumn, type DataTableLabels, type Locale, type SortState } from "@loccal/core"
import { toVueProps, useLocale, useMachine } from "./shared.ts"

/** `<DataTable :rows :columns row-id="id" selectable v-model:sort v-model:selected @activate="row => ..." />`. */
export const DataTable = defineComponent({
  name: "LoccalDataTable",
  props: {
    rows: { type: Array as PropType<readonly any[]>, required: true },
    columns: { type: Array as PropType<readonly DataTableColumn[]>, required: true },
    rowId: { type: [String, Function] as PropType<string | ((row: any) => string)>, default: "id" },
    selectable: Boolean,
    selected: { type: Object as PropType<ReadonlySet<string>>, default: undefined },
    sort: { type: Object as PropType<SortState>, default: undefined },
    maxHeight: String,
    caption: String,
    labels: Object as PropType<Partial<DataTableLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { "update:sort": (_s: SortState) => true, "update:selected": (_s: Set<string>) => true, activate: (_row: any) => true },
  setup(props, { emit }) {
    const locale = useLocale(() => props.locale)
    const machine = createDataTable({}, { onSortChange: (s) => emit("update:sort", s), onSelectedChange: (s) => emit("update:selected", s), onActivate: (r) => emit("activate", r) })
    const sync = () =>
      machine.patch({ rows: props.rows, columns: props.columns, selectable: props.selectable, ...(typeof props.rowId === "function" ? { rowId: props.rowId } : { rowKey: props.rowId, rowId: undefined }), ...(props.sort !== undefined ? { sort: props.sort } : {}), ...(props.selected !== undefined ? { selected: props.selected } : {}) } as never)
    sync()
    watch(() => [props.rows, props.columns, props.selectable, props.rowId, props.sort, props.selected], sync)
    const state = useMachine(machine)
    const root = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindDataTable(root.value!, machine as never)))
    onBeforeUnmount(() => unbind?.())
    return () => {
      const s = state.value
      const l = resolveLabels(DATA_TABLE_LABELS, locale.value, props.labels)
      const list = sortedDataRows(s)
      const all = allState(dataTableOrder(s), s.selected)
      const check = (st: CheckState, label: string, id?: string) => h("button", toVueProps(getDataTableProps(s, "check", { state: st, label, id })), [h("span", { "data-part": "check-box", "data-state": st })])
      const head = [
        ...(s.selectable ? [h("th", { "data-part": "th", "data-kind": "check", scope: "col" }, [check(all, l.selectAll)])] : []),
        ...s.columns.map((c) =>
          h("th", { key: c.key, ...toVueProps(getDataTableProps(s, "th", { column: c })), style: c.width ? { width: c.width } : undefined }, [
            c.sortable
              ? h("button", toVueProps(getDataTableProps(s, "sort", { column: c })), [
                  h("span", { "data-part": "th-label" }, c.header),
                  s.sort?.key === c.key ? h("span", { "data-part": "sort-icon", "data-dir": s.sort.dir, role: "img", "aria-label": s.sort.dir === "asc" ? l.sortedAsc : l.sortedDesc }, s.sort.dir === "asc" ? "↑" : "↓") : null,
                ])
              : h("span", { "data-part": "th-label" }, c.header),
          ])
        ),
      ]
      const body = !list.length
        ? [h("tr", [h("td", { "data-part": "empty", colspan: s.columns.length + (s.selectable ? 1 : 0) }, l.empty)])]
        : list.map((row, i) => {
            const id = rowIdOf(s, row)
            return h("tr", { key: id, ...toVueProps(getDataTableProps(s, "row", { index: i, id })) }, [
              ...(s.selectable ? [h("td", { "data-part": "cell", "data-kind": "check" }, [check(s.selected.has(id) ? "all" : "none", l.selectRow, id)])] : []),
              ...s.columns.map((c) => h("td", { key: c.key, "data-part": "cell", "data-align": c.align ?? "left", "data-mono": c.mono ? "" : undefined }, cellText(c, row))),
            ])
          })
      return h("div", { ref: root, ...toVueProps(getDataTableProps(s, "root")) }, [
        h("div", { ...toVueProps(getDataTableProps(s, "scroller")), style: props.maxHeight ? { maxHeight: props.maxHeight } : undefined }, [
          h("table", toVueProps(getDataTableProps(s, "table")), [props.caption ? h("caption", { "data-part": "caption" }, props.caption) : null, h("thead", [h("tr", { "data-part": "head-row" }, head)]), h("tbody", body)]),
        ]),
        s.selectable && s.selected.size > 0 ? h("div", toVueProps(getDataTableProps(s, "footer")), dataTableSelectedText(l, s.selected.size)) : null,
      ])
    }
  },
})
