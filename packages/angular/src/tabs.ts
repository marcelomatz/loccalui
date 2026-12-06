import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/tabs"
import { detail, type LoccalLabels, type LoccalLocale, setProp } from "./shared.ts"

/**
 * `<loccal-tabs [(value)]>`: filhos `[data-part=list]` com `[data-part=tab][data-value]` e paineis `[data-part=panel][data-value]`.
 * Se as abas mudarem dinamicamente, chame `refresh()`.
 */
@Component({
  selector: "loccal-tabs",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.value]": "value ?? null",
    "[attr.orientation]": "orientation ?? null",
    "[attr.activation]": "activation ?? null",
    "[attr.locale]": "locale ?? null",
    "(loccal-value-change)": "valueChange.emit(d($event).value)",
  },
})
export class LoccalTabsComponent {
  protected readonly d = detail
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() value?: string
  @Input() orientation?: "horizontal" | "vertical"
  @Input() activation?: "automatic" | "manual"
  @Input() locale?: LoccalLocale
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly valueChange = new EventEmitter<string>()

  refresh(): void {
    ;(this.ref.nativeElement as unknown as { refresh(): void }).refresh()
  }
}
