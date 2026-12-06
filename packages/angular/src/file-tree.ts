import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/file-tree"
import { detail, setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

export interface LoccalFileNode {
  path: string
  name: string
  isDir: boolean
  sizeLabel?: string
  gitStatus?: "modified" | "added" | "deleted" | "untracked" | "renamed" | "conflict"
  children?: LoccalFileNode[]
}

/** `<loccal-file-tree [nodes] [expanded] selected>`; pasta sem `children` dispara `(expand)` para carga sob demanda. Eventos: `(selected)`, `(expandedChange)`, `(expand)`, `(open)`. */
@Component({
  selector: "loccal-file-tree",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.selected]": "selected ?? null",
    "[attr.aria-label]": "label ?? null",
    "[attr.locale]": "locale ?? null",
    "(loccal-select)": "select.emit(d($event).node)",
    "(loccal-expanded-change)": "expandedChange.emit(d($event).expanded)",
    "(loccal-expand)": "expand.emit(d($event).node)",
    "(loccal-open)": "open.emit(d($event).node)",
  },
})
export class LoccalFileTreeComponent {
  protected readonly d = detail
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() selected?: string
  @Input("aria-label") label?: string
  @Input() locale?: LoccalLocale
  @Input() set nodes(v: LoccalFileNode[] | undefined) {
    setProp(this.ref, "nodes", v ?? [])
  }
  @Input() set expanded(v: string[] | undefined) {
    if (v !== undefined) setProp(this.ref, "expanded", v)
  }
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly select = new EventEmitter<LoccalFileNode>()
  @Output() readonly expandedChange = new EventEmitter<string[]>()
  @Output() readonly expand = new EventEmitter<LoccalFileNode>()
  @Output() readonly open = new EventEmitter<LoccalFileNode>()
}
