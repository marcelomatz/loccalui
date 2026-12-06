import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/select"
import { detail, flag, setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

import type { SelectOption } from "@loccal/core"
export type LoccalSelectOption = SelectOption

/** `<loccal-select [options] [(value)] name placeholder>`. As opcoes vem sempre da entrada `options` (nao use `<option>` filhos no Angular). */
@Component({
  selector: "loccal-select",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.value]": "value ?? null",
    "[attr.name]": "name ?? null",
    "[attr.placeholder]": "placeholder ?? null",
    "[attr.disabled]": "flag(disabled)",
    "[attr.locale]": "locale ?? null",
    "(loccal-value-change)": "valueChange.emit(d($event).value)",
  },
})
export class LoccalSelectComponent {
  protected readonly d = detail
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  protected readonly flag = flag
  @Input() value?: string
  @Input() name?: string
  @Input() placeholder?: string
  @Input() disabled = false
  @Input() locale?: LoccalLocale
  @Input() set options(v: LoccalSelectOption[]) {
    setProp(this.ref, "options", v)
  }
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly valueChange = new EventEmitter<string>()
}
