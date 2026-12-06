import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/terminal-tabs"
import { detail, type LoccalLabels, type LoccalLocale, setProp } from "./shared.ts"

import type { TerminalTab } from "@loccal/core"
export type LoccalTerminalTab = TerminalTab

/** `<loccal-terminal-tabs [tabs] [(activeId)]>`. Eventos: `(selectTab)`, `(closeTab)`, `(newTab)`, `(renameTab)`, `(reorderTabs)`. */
@Component({
  selector: "loccal-terminal-tabs",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.active-id]": "activeId ?? null",
    "[attr.locale]": "locale ?? null",
    "(loccal-select)": "activeIdChange.emit(d($event).id); selectTab.emit(d($event).id)",
    "(loccal-close)": "closeTab.emit(d($event).id)",
    "(loccal-new)": "newTab.emit()",
    "(loccal-rename)": "renameTab.emit(d($event))",
    "(loccal-reorder)": "reorderTabs.emit(d($event).tabs)",
  },
})
export class LoccalTerminalTabsComponent {
  protected readonly d = detail
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() activeId?: string
  @Input() locale?: LoccalLocale
  @Input() set tabs(v: LoccalTerminalTab[]) {
    setProp(this.ref, "tabs", v)
  }
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly activeIdChange = new EventEmitter<string>()
  @Output() readonly selectTab = new EventEmitter<string>()
  @Output() readonly closeTab = new EventEmitter<string>()
  @Output() readonly newTab = new EventEmitter<void>()
  @Output() readonly renameTab = new EventEmitter<{ id: string; title: string }>()
  @Output() readonly reorderTabs = new EventEmitter<LoccalTerminalTab[]>()
}
