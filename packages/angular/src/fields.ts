import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/number-field"
import "@loccal/ui/wc/input-otp"
import "@loccal/ui/wc/resizable"
import { detail, flag, setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

/** `<loccal-number-field [value] [min] [max] [step] unit aria-label>`. Evento: `(valueChange)`. */
@Component({
  selector: "loccal-number-field",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.value]": "value ?? null",
    "[attr.min]": "min ?? null",
    "[attr.max]": "max ?? null",
    "[attr.step]": "step ?? null",
    "[attr.fraction-digits]": "fractionDigits ?? null",
    "[attr.unit]": "unit ?? null",
    "[attr.disabled]": "flag(disabled)",
    "[attr.invalid]": "flag(invalid)",
    "[attr.aria-label]": "label ?? null",
    "[attr.locale]": "locale ?? null",
    "(loccal-value-change)": "valueChange.emit(d($event).value)",
  },
})
export class LoccalNumberFieldComponent {
  protected readonly d = detail
  protected readonly flag = flag
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() value?: number | null
  @Input() min?: number
  @Input() max?: number
  @Input() step?: number
  @Input() fractionDigits?: number
  @Input() unit?: string
  @Input() disabled = false
  @Input() invalid = false
  @Input("aria-label") label?: string
  @Input() locale?: LoccalLocale
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly valueChange = new EventEmitter<number | null>()
}

/** `<loccal-input-otp [length] [value] pattern [groups]>`. Eventos: `(valueChange)`, `(complete)`. */
@Component({
  selector: "loccal-input-otp",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.length]": "length ?? null",
    "[attr.value]": "value ?? null",
    "[attr.pattern]": "pattern ?? null",
    "[attr.groups]": "groups ? groups.join(',') : null",
    "[attr.disabled]": "flag(disabled)",
    "[attr.invalid]": "flag(invalid)",
    "[attr.aria-label]": "label ?? null",
    "(loccal-change)": "valueChange.emit(d($event).value)",
    "(loccal-complete)": "complete.emit(d($event).value)",
  },
})
export class LoccalInputOtpComponent {
  protected readonly d = detail
  protected readonly flag = flag
  @Input() length?: number
  @Input() value?: string
  @Input() pattern?: "digits" | "alphanumeric" | "any"
  @Input() groups?: number[]
  @Input() disabled = false
  @Input() invalid = false
  @Input("aria-label") label?: string
  @Output() readonly valueChange = new EventEmitter<string>()
  @Output() readonly complete = new EventEmitter<string>()
}

/** `<loccal-resizable [sizes]>`: filhos `data-part="panel"`; os separadores sao criados entre eles. Evento: `(sizesChange)`. */
@Component({
  selector: "loccal-resizable",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.orientation]": "orientation ?? null",
    "[attr.sizes]": "sizes ? sizes.join(',') : null",
    "[attr.min]": "min ?? null",
    "[attr.step]": "step ?? null",
    "(loccal-resize)": "sizesChange.emit(d($event).sizes)",
  },
})
export class LoccalResizableComponent {
  protected readonly d = detail
  @Input() orientation?: "horizontal" | "vertical"
  @Input() sizes?: number[]
  @Input() min?: number
  @Input() step?: number
  @Output() readonly sizesChange = new EventEmitter<number[]>()
}
