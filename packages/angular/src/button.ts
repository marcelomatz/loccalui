import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/button"
import { detail, flag, setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

export type LoccalButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive" | "link"
export type LoccalButtonSize = "default" | "sm" | "lg" | "icon"

/** `<loccal-button>`: o custom element envolve um `<button>` nativo. Eventos: `(pressedChange)`. */
@Component({
  selector: "loccal-button",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.variant]": "variant ?? null",
    "[attr.size]": "size ?? null",
    "[attr.type]": "type ?? null",
    "[attr.loading]": "flag(loading)",
    "[attr.disabled]": "flag(disabled)",
    "[attr.pressed]": "pressed === undefined ? null : '' + pressed",
    "[attr.locale]": "locale ?? null",
    "(loccal-pressed-change)": "pressedChange.emit(d($event).pressed)",
  },
})
export class LoccalButtonComponent {
  protected readonly d = detail
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  protected readonly flag = flag
  @Input() variant?: LoccalButtonVariant
  @Input() size?: LoccalButtonSize
  @Input() type?: "button" | "submit" | "reset"
  @Input() loading = false
  @Input() disabled = false
  @Input() pressed?: boolean
  @Input() locale?: LoccalLocale
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly pressedChange = new EventEmitter<boolean>()
}
