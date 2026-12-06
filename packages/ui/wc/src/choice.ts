import { applyAttrs, bindChoice, createChoice, getChoiceItemProps, getChoiceRootProps, syncChoiceRoving, type ChoiceKind } from "@loccal/core"
import { define, LoccalElement } from "./base.ts"

/** Item: envolve um `<button>` nativo; o elemento raiz aplica papel e estado. */
class LoccalChoiceItem extends LoccalElement {
  static observedAttributes = ["disabled"]
  protected setup(): void {
    if (!this.querySelector(":scope > button")) {
      const b = document.createElement("button")
      b.append(...Array.from(this.childNodes))
      this.append(b)
    }
  }
  protected update(): void {
    this.closest<LoccalElement>("loccal-radio-group, loccal-toggle-group")?.dispatchEvent(new CustomEvent("loccal-item-change"))
  }
}

abstract class ChoiceRoot extends LoccalElement {
  static deferWhenEmpty = true
  static observedAttributes = ["value", "type", "disabled", "orientation"]
  protected abstract readonly kind: ChoiceKind
  #m?: ReturnType<typeof createChoice>
  /** Criada sob demanda: `kind` so existe depois do construtor da subclasse. */
  get #machine(): ReturnType<typeof createChoice> {
    return (this.#m ??= createChoice(this.kind, {}, (value) => {
      this.setAttribute("value", value.join(" "))
      this.emit("loccal-value-change", { value: this.kind === "radio-group" ? (value[0] ?? "") : value })
    }))
  }

  protected setup(): void {
    const click = (e: Event) => {
      const btn = (e.target as Element).closest<HTMLButtonElement>(`button[data-slot="${this.kind}-item"]`)
      if (btn && this.contains(btn) && !btn.disabled) this.#machine.send({ type: "SELECT", value: btn.getAttribute("data-value") ?? "" })
    }
    this.addEventListener("click", click)
    this.addEventListener("loccal-item-change", this.#render)
    this.own(() => {
      this.removeEventListener("click", click)
      this.removeEventListener("loccal-item-change", this.#render)
    })
    this.own(bindChoice(this, this.kind))
    this.own(this.#machine.subscribe(() => this.#render()))
  }
  #render = (): void => {
    const s = this.#machine.state
    applyAttrs(this, getChoiceRootProps(s))
    const tag = `loccal-${this.kind}-item`
    for (const host of this.querySelectorAll<HTMLElement>(tag)) {
      const btn = host.querySelector("button")
      if (btn) applyAttrs(btn, getChoiceItemProps(s, host.getAttribute("value") ?? "", { disabled: host.hasAttribute("disabled") && host.getAttribute("disabled") !== "false" }))
    }
    syncChoiceRoving(this, this.kind)
  }
  protected update(): void {
    const v = this.getAttribute("value")
    this.#machine.patch({
      type: this.kind === "toggle-group" && this.getAttribute("type") === "single" ? "single" : this.kind === "radio-group" ? "single" : "multiple",
      disabled: this.bool("disabled"),
      orientation: this.getAttribute("orientation") === "vertical" ? "vertical" : "horizontal",
      value: v ? v.split(/\s+/).filter(Boolean) : [],
    })
    this.#render()
  }
}
export class LoccalRadioGroup extends ChoiceRoot {
  protected readonly kind = "radio-group" as const
}
export class LoccalToggleGroup extends ChoiceRoot {
  protected readonly kind = "toggle-group" as const
}
define("loccal-radio-group", LoccalRadioGroup)
define("loccal-toggle-group", LoccalToggleGroup)
define("loccal-radio-group-item", class extends LoccalChoiceItem {})
define("loccal-toggle-group-item", class extends LoccalChoiceItem {})
