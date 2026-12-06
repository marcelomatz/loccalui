import { applyAttrs, bindNumberField, createNumberField, getNumberFieldProps, loccalIcon, NUMBER_FIELD_LABELS, numberFieldText, resolveLabels } from "@loccal/core"
import { define, el, icon, LoccalElement } from "./base.ts"

/**
 * `<loccal-number-field value min max step fraction-digits unit disabled invalid aria-label>`: setas somam o passo (Shift e PageUp/PageDown x10),
 * Home/End vao aos limites, aceita virgula decimal e confirma no blur ou Enter. Evento: `loccal-value-change` { value }.
 */
export class LoccalNumberField extends LoccalElement {
  static observedAttributes = ["value", "min", "max", "step", "fraction-digits", "unit", "disabled", "invalid", "aria-label", "locale", "labels"]
  #machine = createNumberField({}, (value) => {
    value === null ? this.removeAttribute("value") : this.setAttribute("value", String(value))
    this.emit("loccal-value-change", { value })
  })
  #input!: HTMLInputElement

  get value(): number | null {
    return this.#machine.state.value
  }
  set value(v: number | null) {
    this.#machine.send({ type: "SET", value: v })
  }

  #num(name: string): number | undefined {
    const v = this.getAttribute(name)
    return v === null || v === "" || Number.isNaN(Number(v)) ? undefined : Number(v)
  }

  protected setup(): void {
    if (!this.querySelector("[data-part=input]")) {
      this.append(el("button", { "data-part": "decrease" }), el("input", { "data-part": "input" }), el("span", { "data-part": "unit" }), el("button", { "data-part": "increase" }))
      this.querySelector("[data-part=decrease]")!.append(icon(loccalIcon("minus", 12)))
      this.querySelector("[data-part=increase]")!.append(icon(loccalIcon("plus", 12)))
    }
    this.#input = this.querySelector<HTMLInputElement>("[data-part=input]")!
    this.own(bindNumberField(this, this.#machine))
    this.own(this.#machine.subscribe(() => this.#render()))
  }

  protected update(): void {
    const raw = this.getAttribute("value")
    this.#machine.patch({
      value: raw === null || raw === "" || Number.isNaN(Number(raw)) ? null : Number(raw),
      min: this.#num("min"),
      max: this.#num("max"),
      step: this.#num("step") ?? 1,
      fractionDigits: this.#num("fraction-digits"),
      disabled: this.bool("disabled"),
      invalid: this.bool("invalid"),
    })
    this.#render()
  }

  #render(): void {
    const s = this.#machine.state
    const l = resolveLabels(NUMBER_FIELD_LABELS, this.locale, this.labels)
    applyAttrs(this, getNumberFieldProps(s, "root"))
    applyAttrs(this.#input, getNumberFieldProps(s, "input"))
    const text = numberFieldText(s)
    if (this.#input.value !== text) this.#input.value = text
    const label = this.getAttribute("aria-label")
    if (label) this.#input.setAttribute("aria-label", label)
    applyAttrs(this.querySelector("[data-part=decrease]")!, getNumberFieldProps(s, "decrease", l))
    applyAttrs(this.querySelector("[data-part=increase]")!, getNumberFieldProps(s, "increase", l))
    const unit = this.querySelector<HTMLElement>("[data-part=unit]")
    if (unit) {
      unit.textContent = this.getAttribute("unit") ?? ""
      unit.hidden = !unit.textContent
    }
  }
}
define("loccal-number-field", LoccalNumberField)
