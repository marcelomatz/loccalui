import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/navigation-menu"
import { detail, setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

export interface LoccalNavLink {
  label: string
  href: string
  description?: string
  active?: boolean
}
export interface LoccalNavMenuItem {
  id: string
  label: string
  href?: string
  active?: boolean
  title?: string
  links?: LoccalNavLink[]
}

/** `<loccal-navigation-menu [items]>`; itens com `links` abrem painel. Evento: `(openChange)` com o id aberto ou null. */
@Component({
  selector: "loccal-navigation-menu",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "label ?? null",
    "[attr.locale]": "locale ?? null",
    "(loccal-open-change)": "openChange.emit(d($event).open)",
  },
})
export class LoccalNavigationMenuComponent {
  protected readonly d = detail
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input("aria-label") label?: string
  @Input() locale?: LoccalLocale
  @Input() set items(v: LoccalNavMenuItem[] | undefined) {
    setProp(this.ref, "items", v ?? [])
  }
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly openChange = new EventEmitter<string | null>()
}
