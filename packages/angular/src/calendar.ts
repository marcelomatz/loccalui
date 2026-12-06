import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/calendar"
import { detail, flag, setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

export type LoccalCalendarValue = string | string[] | { from?: string; to?: string } | null

/** `<loccal-calendar mode="single|multiple|range" [value] min max [disabledDates]>`. Eventos: `(valueChange)`, `(monthChange)`. */
@Component({
  selector: "loccal-calendar",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.mode]": "mode",
    "[attr.min]": "min ?? null",
    "[attr.max]": "max ?? null",
    "[attr.week-start]": "weekStart ?? null",
    "[attr.hide-outside-days]": "flag(hideOutsideDays)",
    "[attr.today]": "today ?? null",
    "[attr.aria-label]": "label ?? null",
    "[attr.locale]": "locale ?? null",
    "(loccal-change)": "valueChange.emit(d($event).value)",
    "(loccal-month-change)": "monthChange.emit(d($event))",
  },
})
export class LoccalCalendarComponent {
  protected readonly d = detail
  protected readonly flag = flag
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() mode: "single" | "multiple" | "range" = "single"
  @Input() min?: string
  @Input() max?: string
  @Input() weekStart?: number
  @Input() hideOutsideDays = false
  @Input() today?: string
  @Input("aria-label") label?: string
  @Input() locale?: LoccalLocale
  @Input() set value(v: LoccalCalendarValue | undefined) {
    if (v !== undefined) setProp(this.ref, "value", v)
  }
  @Input() set disabledDates(v: string[] | undefined) {
    setProp(this.ref, "disabledDates", v ?? [])
  }
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly valueChange = new EventEmitter<LoccalCalendarValue>()
  @Output() readonly monthChange = new EventEmitter<{ year: number; month: number }>()
}
