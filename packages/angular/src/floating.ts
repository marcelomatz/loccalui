import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/floating"
import { detail, flag } from "./shared.ts"

/**
 * `<loccal-popover [open]>`: os filhos usam `data-part="trigger"` e `data-part="content"`.
 * Popover abre por clique; `<loccal-tooltip>` e `<loccal-hover-card>` por hover/foco (`[openDelay]`, `[closeDelay]` em ms).
 * Evento: `(openChange)`.
 */
@Component({
  selector: "loccal-popover",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.open]": "flag(open)",
    "[attr.side]": "side ?? null",
    "[attr.align]": "align ?? null",
    "[attr.offset]": "offset ?? null",
    "[attr.disabled]": "flag(disabled)",
    "[attr.open-delay]": "openDelay ?? null",
    "[attr.close-delay]": "closeDelay ?? null",
    "[attr.close-on-escape]": "'' + closeOnEscape",
    "[attr.close-on-outside]": "'' + closeOnOutside",
    "(loccal-open-change)": "openChange.emit(d($event).open)",
    "(loccal-select)": "selected.emit(d($event).value)",
  },
})
export class LoccalPopoverComponent {
  protected readonly d = detail
  protected readonly flag = flag
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() open = false
  @Input() side?: "top" | "right" | "bottom" | "left"
  @Input() align?: "start" | "center" | "end"
  @Input() offset?: number
  @Input() disabled = false
  @Input() openDelay?: number
  @Input() closeDelay?: number
  @Input() closeOnEscape = true
  @Input() closeOnOutside = true
  @Output() readonly openChange = new EventEmitter<boolean>()
  /** Menus: valor do item ativado. */
  @Output() readonly selected = new EventEmitter<string>()

  show(): void {
    ;(this.ref.nativeElement as unknown as { show(): void }).show()
  }
  close(): void {
    ;(this.ref.nativeElement as unknown as { close(): void }).close()
  }
}
@Component({ selector: "loccal-dropdown-menu", standalone: true, template: "<ng-content />", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush })
export class LoccalDropdownMenuComponent extends LoccalPopoverComponent {}
@Component({ selector: "loccal-context-menu", standalone: true, template: "<ng-content />", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush })
export class LoccalContextMenuComponent extends LoccalPopoverComponent {}
@Component({ selector: "loccal-tooltip", standalone: true, template: "<ng-content />", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush })
export class LoccalTooltipComponent extends LoccalPopoverComponent {}
@Component({ selector: "loccal-hover-card", standalone: true, template: "<ng-content />", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush })
export class LoccalHoverCardComponent extends LoccalPopoverComponent {}
