import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewEncapsulation } from "@angular/core"
import "@loccal/ui/wc/tree"
import { detail } from "./shared.ts"

/**
 * `<loccal-tree-view [selected] [expanded]>`: itens `data-part="item"` (com `data-id`), cada um com `data-part="row"` e,
 * se for ramo, `data-part="group"` com os filhos. Eventos: `(selectedChange)`, `(expandedChange)`.
 */
@Component({
  selector: "loccal-tree-view",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.selected]": "selected ?? null",
    "[attr.expanded]": "expanded ? expanded.join(',') : null",
    "[attr.aria-label]": "label ?? null",
    "(loccal-select)": "selectedChange.emit(d($event).id)",
    "(loccal-expanded-change)": "expandedChange.emit(d($event).expanded)",
  },
})
export class LoccalTreeViewComponent {
  protected readonly d = detail
  @Input() selected?: string
  @Input() expanded?: string[]
  @Input("aria-label") label?: string
  @Output() readonly selectedChange = new EventEmitter<string>()
  @Output() readonly expandedChange = new EventEmitter<string[]>()
}
