import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewEncapsulation } from "@angular/core"
import "@loccal/ui/wc/choice"
import { detail, flag } from "./shared.ts"

const common = { encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush, standalone: true } as const

/** `<loccal-radio-group [value]="'a'" (valueChange)>` com `<loccal-radio-group-item value>`. */
@Component({
  selector: "loccal-radio-group",
  template: "<ng-content />",
  ...common,
  host: { "[attr.value]": "value ?? null", "[attr.disabled]": "flag(disabled)", "[attr.orientation]": "orientation ?? null", "(loccal-value-change)": "valueChange.emit(d($event).value)" },
})
export class LoccalRadioGroupComponent {
  protected readonly flag = flag
  protected readonly d = detail
  @Input() value?: string
  @Input() disabled = false
  @Input() orientation?: "horizontal" | "vertical"
  @Output() readonly valueChange = new EventEmitter<string>()
}
@Component({ selector: "loccal-radio-group-item", template: "<ng-content />", ...common, host: { "[attr.value]": "value", "[attr.disabled]": "flag(disabled)" } })
export class LoccalRadioGroupItemComponent {
  protected readonly flag = flag
  @Input({ required: true }) value!: string
  @Input() disabled = false
}

/** `<loccal-toggle-group type="single" [value]="['a']" (valueChange)>` (controle segmentado). */
@Component({
  selector: "loccal-toggle-group",
  template: "<ng-content />",
  ...common,
  host: { "[attr.type]": "type ?? null", "[attr.value]": "value ? value.join(' ') : null", "[attr.disabled]": "flag(disabled)", "[attr.orientation]": "orientation ?? null", "(loccal-value-change)": "valueChange.emit(d($event).value)" },
})
export class LoccalToggleGroupComponent {
  protected readonly flag = flag
  protected readonly d = detail
  @Input() type?: "single" | "multiple"
  @Input() value?: string[]
  @Input() disabled = false
  @Input() orientation?: "horizontal" | "vertical"
  @Output() readonly valueChange = new EventEmitter<string[]>()
}
@Component({ selector: "loccal-toggle-group-item", template: "<ng-content />", ...common, host: { "[attr.value]": "value", "[attr.disabled]": "flag(disabled)" } })
export class LoccalToggleGroupItemComponent {
  protected readonly flag = flag
  @Input({ required: true }) value!: string
  @Input() disabled = false
}

export const LOCCAL_CHOICE_COMPONENTS = [LoccalRadioGroupComponent, LoccalRadioGroupItemComponent, LoccalToggleGroupComponent, LoccalToggleGroupItemComponent] as const
