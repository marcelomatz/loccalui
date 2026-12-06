import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/status-bar"
import { detail, type LoccalLabels, type LoccalLocale, setProp } from "./shared.ts"

import type { StatusItem } from "@loccal/core"
export type LoccalStatusItem = StatusItem

/** `<loccal-status-bar [items]>`: barra de 24px com `tabular-nums`. Evento: `(itemClick)` com o id. */
@Component({
  selector: "loccal-status-bar",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.locale]": "locale ?? null",
    "(loccal-item-click)": "itemClick.emit(d($event).id)",
  },
})
export class LoccalStatusBarComponent {
  protected readonly d = detail
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() locale?: LoccalLocale
  @Input() set items(v: LoccalStatusItem[]) {
    setProp(this.ref, "items", v)
  }
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly itemClick = new EventEmitter<string>()
}
