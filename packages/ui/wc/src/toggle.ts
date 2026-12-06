import { applyAttrs, checkboxMarkSvg, bindButton, bindToggle, createButton, createToggle, getToggleIndicatorProps, getTogglePressedProps, getToggleProps, type ToggleKind } from "@loccal/core"
import { define, LoccalElement } from "./base.ts"

/** `<loccal-switch>` e `<loccal-checkbox>`: envolvem um `<button role=switch|checkbox>`. Evento: `loccal-checked-change` { checked }. */
abstract class ToggleElement extends LoccalElement {
  protected abstract readonly kind: ToggleKind
    static deferWhenEmpty = false
    static observedAttributes = ["checked", "disabled", "required", "size", "name", "value", "locale"]
    #machine = createToggle({}, (checked) => {
      checked ? this.setAttribute("checked", "") : this.removeAttribute("checked")
      this.emit("loccal-checked-change", { checked })
    })
    #inner!: HTMLButtonElement
    #input?: HTMLInputElement
    get button(): HTMLButtonElement {
      return this.#inner
    }
    get checked(): boolean {
      return this.#machine.state.checked === true
    }
    set checked(v: boolean) {
      v ? this.setAttribute("checked", "") : this.removeAttribute("checked")
    }
    protected setup(): void {
      // Reconexao (ex.: Angular move o no): reaproveita o botao existente em vez de duplicar.
      const existing = this.querySelector<HTMLButtonElement>(":scope > button[data-slot]")
      if (existing) this.#inner = existing
      else {
        this.#inner = document.createElement("button")
        this.#inner.append(document.createElement("span"))
        this.append(this.#inner)
      }
      this.own(bindToggle(this.#inner, this.#machine))
    }
    protected update(): void {
      const checked = this.getAttribute("checked")
      this.#machine.patch({
        checked: checked === "indeterminate" ? "indeterminate" : checked !== null && checked !== "false",
        disabled: this.bool("disabled"),
        required: this.bool("required"),
      })
      const s = this.#machine.state
      applyAttrs(this.#inner, getToggleProps(this.kind, s, { size: this.getAttribute("size") ?? undefined }))
      const mark = this.#inner.firstElementChild as HTMLElement
      applyAttrs(mark, getToggleIndicatorProps(this.kind, s))
      mark.innerHTML = this.kind === "checkbox" ? checkboxMarkSvg(s.checked) : ""
      const name = this.getAttribute("name")
      if (name && !this.#input) {
        this.#input = document.createElement("input")
        this.#input.type = "checkbox"
        this.#input.tabIndex = -1
        this.#input.setAttribute("aria-hidden", "true")
        this.#input.setAttribute("data-loccal-sr-only", "")
        this.append(this.#input)
      }
      if (this.#input) {
        this.#input.name = name ?? ""
        this.#input.value = this.getAttribute("value") ?? "on"
        this.#input.checked = s.checked === true
        this.#input.disabled = s.disabled
      }
    }
}
export class LoccalSwitch extends ToggleElement {
  protected readonly kind = "switch" as const
}
export class LoccalCheckbox extends ToggleElement {
  protected readonly kind = "checkbox" as const
}
define("loccal-switch", LoccalSwitch)
define("loccal-checkbox", LoccalCheckbox)

/** `<loccal-toggle pressed variant size>`: botao de alternancia (aria-pressed). Evento: `loccal-pressed-change`. */
export class LoccalToggle extends LoccalElement {
  static deferWhenEmpty = true
  static observedAttributes = ["pressed", "variant", "size", "disabled"]
  #machine = createButton({ pressed: false }, (pressed) => {
    pressed ? this.setAttribute("pressed", "") : this.removeAttribute("pressed")
    this.emit("loccal-pressed-change", { pressed })
  })
  #inner!: HTMLButtonElement
  get button(): HTMLButtonElement {
    return this.#inner
  }
  protected setup(): void {
    const existing = this.querySelector<HTMLButtonElement>(":scope > button[data-slot]")
    if (existing) this.#inner = existing
    else {
      this.#inner = document.createElement("button")
      this.#inner.append(...Array.from(this.childNodes))
      this.append(this.#inner)
    }
    this.own(bindButton(this.#inner, this.#machine))
  }
  protected update(): void {
    const p = this.getAttribute("pressed")
    this.#machine.patch({ pressed: p !== null && p !== "false", disabled: this.bool("disabled") })
    const s = this.#machine.state
    applyAttrs(this.#inner, getTogglePressedProps(s.pressed === true, { variant: (this.getAttribute("variant") as "default" | "outline") ?? undefined, size: (this.getAttribute("size") as "default") ?? undefined, disabled: s.disabled }))
  }
}
define("loccal-toggle", LoccalToggle)
