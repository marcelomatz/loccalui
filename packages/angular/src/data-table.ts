import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/data-table"
import { detail, flag, setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

export interface LoccalDataTableColumn<T = any> {
  key: string
  header: string
  value?: (row: T) => unknown
  cell?: (row: T) => string
  sortable?: boolean
  align?: "left" | "right" | "center"
  width?: string
  mono?: boolean
}
export type LoccalSortState = { key: string; dir: "asc" | "desc" } | null

/** `<loccal-data-table [rows] [columns] rowKey selectable [sort] [selected]>`. Eventos: `(sortChange)`, `(selectedChange)`, `(activate)`. */
@Component({
  selector: "loccal-data-table",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.selectable]": "flag(selectable)",
    "[attr.row-key]": "rowKey ?? null",
    "[attr.max-height]": "maxHeight ?? null",
    "[attr.caption]": "caption ?? null",
    "[attr.locale]": "locale ?? null",
    "(loccal-sort-change)": "sortChange.emit(d($event).sort)",
    "(loccal-selected-change)": "selectedChange.emit(d($event).selected)",
    "(loccal-activate)": "activate.emit(d($event).row)",
  },
})
export class LoccalDataTableComponent {
  protected readonly d = detail
  protected readonly flag = flag
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() selectable = false
  @Input() rowKey?: string
  @Input() maxHeight?: string
  @Input() caption?: string
  @Input() locale?: LoccalLocale
  @Input() set rows(v: readonly unknown[] | undefined) {
    setProp(this.ref, "rows", v ?? [])
  }
  @Input() set columns(v: readonly LoccalDataTableColumn[] | undefined) {
    setProp(this.ref, "columns", v ?? [])
  }
  @Input() set sort(v: LoccalSortState | undefined) {
    if (v !== undefined) setProp(this.ref, "sort", v)
  }
  @Input() set selected(v: ReadonlySet<string> | string[] | undefined) {
    if (v !== undefined) setProp(this.ref, "selected", v)
  }
  @Input() set rowId(v: ((row: any) => string) | undefined) {
    setProp(this.ref, "rowId", v)
  }
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly sortChange = new EventEmitter<LoccalSortState>()
  @Output() readonly selectedChange = new EventEmitter<Set<string>>()
  @Output() readonly activate = new EventEmitter<unknown>()
}
