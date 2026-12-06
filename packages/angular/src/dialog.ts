import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/dialog"
import { detail, flag, setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

/**
 * `<loccal-dialog [open]>`: os filhos usam as partes `data-part` (trigger, content, title, description, close).
 * Eventos: `(openChange)`. ESC e clique fora fecham (desligue com `[closeOnEscape]="false"`).
 */
@Component({
  selector: "loccal-dialog",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.open]": "flag(open)",
    "[attr.variant]": "variant ?? null",
    "[attr.side]": "side ?? null",
    "[attr.modal]": "'' + modal",
    "[attr.close-on-escape]": "'' + closeOnEscape",
    "[attr.close-on-outside]": "'' + closeOnOutside",
    "[attr.locale]": "locale ?? null",
    "(loccal-open-change)": "openChange.emit(d($event).open)",
  },
})
export class LoccalDialogComponent {
  protected readonly d = detail
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  protected readonly flag = flag
  @Input() open = false
  @Input() variant?: "dialog" | "sheet" | "drawer" | "alert"
  @Input() side?: "top" | "right" | "bottom" | "left"
  @Input() modal = true
  @Input() closeOnEscape = true
  @Input() closeOnOutside = true
  @Input() locale?: LoccalLocale
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly openChange = new EventEmitter<boolean>()

  show(): void {
    ;(this.ref.nativeElement as unknown as { show(): void }).show()
  }
  close(): void {
    ;(this.ref.nativeElement as unknown as { close(): void }).close()
  }
}

/** `<loccal-sheet>`, `<loccal-drawer>` e `<loccal-alert-dialog>`: o mesmo dialog com variante padrao (atributo `side` para sheet e drawer). */
@Component({ selector: "loccal-sheet", standalone: true, template: "<ng-content />", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush })
export class LoccalSheetComponent extends LoccalDialogComponent {}
@Component({ selector: "loccal-drawer", standalone: true, template: "<ng-content />", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush })
export class LoccalDrawerComponent extends LoccalDialogComponent {}
@Component({ selector: "loccal-alert-dialog", standalone: true, template: "<ng-content />", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush })
export class LoccalAlertDialogComponent extends LoccalDialogComponent {}
