import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/fields2"
import { detail, flag, setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

/** `<loccal-locale-switch>`: PT | EN | ES; troca o idioma global. */
@Component({ selector: "loccal-locale-switch", standalone: true, template: "", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush, host: { "[attr.label]": "label ?? null", "[attr.locale]": "locale ?? null" } })
export class LoccalLocaleSwitchComponent {
  @Input() label?: string
  @Input() locale?: LoccalLocale
}

/** `<loccal-shell-picker [shells] value autoLabel>`; valor vazio = deteccao automatica. Evento: `(valueChange)`. */
@Component({
  selector: "loccal-shell-picker",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { "[attr.value]": "value ?? null", "[attr.auto-label]": "autoLabel ?? null", "[attr.placeholder]": "placeholder ?? null", "[attr.disabled]": "flag(disabled)", "(loccal-value-change)": "valueChange.emit(d($event).value)" },
})
export class LoccalShellPickerComponent {
  protected readonly d = detail
  protected readonly flag = flag
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() value?: string
  @Input() autoLabel?: string
  @Input() placeholder?: string
  @Input() disabled = false
  @Input() set shells(v: string[] | undefined) {
    setProp(this.ref, "shells", v ?? [])
  }
  @Output() readonly valueChange = new EventEmitter<string>()
}

/** `<loccal-menubar>` com varios `<loccal-dropdown-menu>` dentro. */
@Component({ selector: "loccal-menubar", standalone: true, template: "<ng-content />", encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush })
export class LoccalMenubarComponent {}

/** `<loccal-dropzone accept [multiple] [maxSizeMb]>`. Evento: `(filesChange)`. */
@Component({
  selector: "loccal-dropzone",
  standalone: true,
  template: "",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { "[attr.accept]": "accept ?? null", "[attr.multiple]": "'' + multiple", "[attr.max-size-mb]": "maxSizeMb ?? null", "[attr.hint]": "hint ?? null", "[attr.disabled]": "flag(disabled)", "[attr.locale]": "locale ?? null", "(loccal-files-change)": "filesChange.emit(d($event).files)" },
})
export class LoccalDropzoneComponent {
  protected readonly d = detail
  protected readonly flag = flag
  private readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() accept?: string
  @Input() multiple = true
  @Input() maxSizeMb?: number
  @Input() hint?: string
  @Input() disabled = false
  @Input() locale?: LoccalLocale
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
  @Output() readonly filesChange = new EventEmitter<File[]>()
}
