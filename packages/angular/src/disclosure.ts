import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewEncapsulation } from "@angular/core"
import "@loccal/ui/wc/disclosure"
import { detail, flag } from "./shared.ts"

const common = { encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush, standalone: true } as const

/** `<loccal-accordion type="single" collapsible [value]="['a']" (valueChange)>`. */
@Component({
  selector: "loccal-accordion",
  template: "<ng-content />",
  ...common,
  host: {
    "[attr.type]": "type ?? null",
    "[attr.collapsible]": "flag(collapsible)",
    "[attr.disabled]": "flag(disabled)",
    "[attr.value]": "value ? value.join(' ') : null",
    "(loccal-open-change)": "valueChange.emit(d($event).value)",
  },
})
export class LoccalAccordionComponent {
  protected readonly flag = flag
  protected readonly d = detail
  @Input() type?: "single" | "multiple"
  @Input() collapsible = false
  @Input() disabled = false
  @Input() value?: string[]
  @Output() readonly valueChange = new EventEmitter<string[]>()
}
@Component({ selector: "loccal-accordion-item", template: "<ng-content />", ...common, host: { "[attr.value]": "value" } })
export class LoccalAccordionItemComponent {
  @Input({ required: true }) value!: string
}
@Component({ selector: "loccal-accordion-trigger", template: "<ng-content />", ...common })
export class LoccalAccordionTriggerComponent {}
@Component({ selector: "loccal-accordion-content", template: "<ng-content />", ...common })
export class LoccalAccordionContentComponent {}

/** `<loccal-collapsible [open] (openChange)>`. */
@Component({
  selector: "loccal-collapsible",
  template: "<ng-content />",
  ...common,
  host: { "[attr.open]": "open ? '' : null", "[attr.disabled]": "flag(disabled)", "(loccal-open-change)": "openChange.emit(d($event).open)" },
})
export class LoccalCollapsibleComponent {
  protected readonly flag = flag
  protected readonly d = detail
  @Input() open = false
  @Input() disabled = false
  @Output() readonly openChange = new EventEmitter<boolean>()
}
@Component({ selector: "loccal-collapsible-trigger", template: "<ng-content />", ...common })
export class LoccalCollapsibleTriggerComponent {}
@Component({ selector: "loccal-collapsible-content", template: "<ng-content />", ...common })
export class LoccalCollapsibleContentComponent {}

export const LOCCAL_DISCLOSURE_COMPONENTS = [LoccalAccordionComponent, LoccalAccordionItemComponent, LoccalAccordionTriggerComponent, LoccalAccordionContentComponent, LoccalCollapsibleComponent, LoccalCollapsibleTriggerComponent, LoccalCollapsibleContentComponent] as const
