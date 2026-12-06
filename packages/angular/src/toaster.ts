import { ChangeDetectionStrategy, Component, ElementRef, Input, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/toaster"
import { setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

export { toast } from "@loccal/core"

/** `<loccal-toaster position="bottom-right">`: area de notificacoes. Dispare com `toast("Salvo")` (importado de `@loccal/angular`). */
@Component({
  selector: "loccal-toaster",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { "[attr.position]": "position ?? null", "[attr.locale]": "locale ?? null" },
})
export class LoccalSonnerComponent {
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() position?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"
  @Input() locale?: LoccalLocale
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
}
export const LoccalToasterComponent = LoccalSonnerComponent
