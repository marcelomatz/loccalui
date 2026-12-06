import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/command"
import { detail, flag, setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

export interface LoccalCommandItem {
  id: string
  label: string
  group?: string
  meta?: string
  mono?: boolean
  keywords?: string[]
  disabled?: boolean
}
export interface LoccalHistoryItem {
  id: string
  command: string
  execCount?: number
  executedMs?: number
}

/** `<loccal-command [items] [query] placeholder>`. Eventos: `(selected)` { item, run }, `(queryChange)`. */
@Component({
  selector: "loccal-command",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.query]": "query ?? null",
    "[attr.placeholder]": "placeholder ?? null",
    "[attr.no-filter]": "filter ? null : ''",
    "[attr.aria-label]": "label ?? null",
    "[attr.locale]": "locale ?? null",
    "(loccal-select)": "selected.emit(d($event))",
    "(loccal-query-change)": "queryChange.emit(d($event).query)",
  },
})
export class LoccalCommandComponent {
  protected readonly d = detail
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() query?: string
  @Input() placeholder?: string
  @Input() filter = true
  @Input("aria-label") label?: string
  @Input() locale?: LoccalLocale
  @Input() set items(v: LoccalCommandItem[] | undefined) {
    setProp(this.ref, "items", v ?? [])
  }
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly selected = new EventEmitter<{ item: LoccalCommandItem; run: boolean }>()
  @Output() readonly queryChange = new EventEmitter<string>()
}

/** `<loccal-history-palette [open] [items]>`: a busca e do chamador. Eventos: `(insert)`, `(run)`, `(queryChange)`, `(openChange)`. */
@Component({
  selector: "loccal-history-palette",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.open]": "flag(open)",
    "[attr.now]": "now ?? null",
    "[attr.locale]": "locale ?? null",
    "(loccal-insert)": "insert.emit(d($event).item)",
    "(loccal-run)": "run.emit(d($event).item)",
    "(loccal-query-change)": "queryChange.emit(d($event).query)",
    "(loccal-open-change)": "openChange.emit(d($event).open)",
  },
})
export class LoccalHistoryPaletteComponent {
  protected readonly d = detail
  protected readonly flag = flag
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() open = false
  @Input() now?: number
  @Input() locale?: LoccalLocale
  @Input() set items(v: LoccalHistoryItem[] | undefined) {
    setProp(this.ref, "items", v ?? [])
  }
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly insert = new EventEmitter<LoccalHistoryItem>()
  @Output() readonly run = new EventEmitter<LoccalHistoryItem>()
  @Output() readonly queryChange = new EventEmitter<string>()
  @Output() readonly openChange = new EventEmitter<boolean>()
}
