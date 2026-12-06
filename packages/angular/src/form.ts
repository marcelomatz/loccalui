import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/static"
import "@loccal/ui/wc/toggle"
import { detail, flag, setProp } from "./shared.ts"

type Native = HTMLElement & { value: string }
const nativeHost = {
  "[attr.name]": "name ?? null",
  "[attr.placeholder]": "placeholder ?? null",
  "[attr.disabled]": "flag(disabled)",
  "[attr.required]": "flag(required)",
  "[attr.readonly]": "flag(readonly)",
  "[attr.invalid]": "flag(invalid)",
  "(input)": "valueChange.emit(read($event))",
}
const valueOf = (e: Event) => ((e.target as HTMLInputElement | HTMLTextAreaElement).value ?? "") as string

/** `<loccal-input [value] (valueChange)>`: o custom element envolve um `<input>` nativo. */
@Component({ selector: "loccal-input", standalone: true, template: "", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush, host: { ...nativeHost, "[attr.type]": "type ?? null" } })
export class LoccalInputComponent {
  private readonly ref = inject<ElementRef<Native>>(ElementRef)
  protected readonly flag = flag
  protected readonly read = valueOf
  @Input() type?: string
  @Input() name?: string
  @Input() placeholder?: string
  @Input() disabled = false
  @Input() required = false
  @Input() readonly = false
  @Input() invalid = false
  @Input() set value(v: string | null | undefined) {
    setProp(this.ref, "value", v ?? "")
  }
  @Output() readonly valueChange = new EventEmitter<string>()
}

@Component({ selector: "loccal-textarea", standalone: true, template: "", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush, host: { ...nativeHost, "[attr.rows]": "rows ?? null" } })
export class LoccalTextareaComponent {
  private readonly ref = inject<ElementRef<Native>>(ElementRef)
  protected readonly flag = flag
  protected readonly read = valueOf
  @Input() rows?: number
  @Input() name?: string
  @Input() placeholder?: string
  @Input() disabled = false
  @Input() required = false
  @Input() readonly = false
  @Input() invalid = false
  @Input() set value(v: string | null | undefined) {
    setProp(this.ref, "value", v ?? "")
  }
  @Output() readonly valueChange = new EventEmitter<string>()
}

const checkHost = {
  "[attr.checked]": "checked === 'indeterminate' ? 'indeterminate' : checked ? '' : null",
  "[attr.disabled]": "flag(disabled)",
  "[attr.required]": "flag(required)",
  "[attr.name]": "name ?? null",
  "[attr.value]": "value ?? null",
  "[attr.size]": "size ?? null",
  "(loccal-checked-change)": "checkedChange.emit(d($event).checked)",
}
/** `<loccal-switch [checked] (checkedChange)>`. */
@Component({ selector: "loccal-switch", standalone: true, template: "", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush, host: checkHost })
export class LoccalSwitchComponent {
  protected readonly flag = flag
  protected readonly d = detail
  @Input() checked: boolean | "indeterminate" = false
  @Input() disabled = false
  @Input() required = false
  @Input() name?: string
  @Input() value?: string
  @Input() size?: "default" | "sm"
  @Output() readonly checkedChange = new EventEmitter<boolean>()
}
/** `<loccal-checkbox [checked]="'indeterminate'" (checkedChange)>`. */
@Component({ selector: "loccal-checkbox", standalone: true, template: "", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush, host: checkHost })
export class LoccalCheckboxComponent {
  protected readonly flag = flag
  protected readonly d = detail
  @Input() checked: boolean | "indeterminate" = false
  @Input() disabled = false
  @Input() required = false
  @Input() name?: string
  @Input() value?: string
  @Input() size?: "default" | "sm"
  @Output() readonly checkedChange = new EventEmitter<boolean>()
}

/** `<loccal-toggle [pressed] (pressedChange)>`. */
@Component({
  selector: "loccal-toggle",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.pressed]": "pressed ? '' : null",
    "[attr.variant]": "variant ?? null",
    "[attr.size]": "size ?? null",
    "[attr.disabled]": "flag(disabled)",
    "(loccal-pressed-change)": "pressedChange.emit(d($event).pressed)",
  },
})
export class LoccalToggleComponent {
  protected readonly flag = flag
  protected readonly d = detail
  @Input() pressed = false
  @Input() variant?: "default" | "outline"
  @Input() size?: "default" | "sm" | "lg"
  @Input() disabled = false
  @Output() readonly pressedChange = new EventEmitter<boolean>()
}

/** `<loccal-avatar-image src alt>`: some quando a imagem falha, revelando o fallback. */
@Component({ selector: "loccal-avatar-image", standalone: true, template: "", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush, host: { "[attr.src]": "src ?? null", "[attr.alt]": "alt ?? null" } })
export class LoccalAvatarImageComponent {
  @Input() src?: string
  @Input() alt?: string
}

/** `<loccal-slider [min] [max] [value] (valueChange)>`: o custom element envolve um `<input type=range>`. */
@Component({
  selector: "loccal-slider",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { "[attr.min]": "min ?? null", "[attr.max]": "max ?? null", "[attr.step]": "step ?? null", "[attr.name]": "name ?? null", "[attr.disabled]": "flag(disabled)", "[attr.invalid]": "flag(invalid)", "(input)": "valueChange.emit(+read($event))" },
})
export class LoccalSliderComponent {
  private readonly ref = inject<ElementRef<Native>>(ElementRef)
  protected readonly flag = flag
  protected readonly read = valueOf
  @Input() min?: number
  @Input() max?: number
  @Input() step?: number
  @Input() name?: string
  @Input() disabled = false
  @Input() invalid = false
  @Input() set value(v: number | null | undefined) {
    setProp(this.ref, "value", v == null ? "" : String(v))
  }
  @Output() readonly valueChange = new EventEmitter<number>()
}
