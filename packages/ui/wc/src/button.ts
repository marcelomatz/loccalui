import { applyAttrs, bindButton, createButton, getButtonProps, resolveLabels, BUTTON_LABELS, type ButtonSize, type ButtonVariant } from "@loccal/core"
import { define, LoccalElement } from "./base.ts"

/** `<loccal-button variant size type loading disabled pressed>` envolve um `<button>` nativo (acessibilidade e formularios nativos). */
export class LoccalButton extends LoccalElement {
  static deferWhenEmpty = true
  static observedAttributes = ["variant", "size", "type", "loading", "disabled", "pressed", "locale", "labels"]
  #machine = createButton({}, (pressed) => {
    this.setAttribute("pressed", String(pressed))
    this.emit("loccal-pressed-change", { pressed })
  })
  #inner!: HTMLButtonElement

  get button(): HTMLButtonElement {
    return this.#inner
  }
  get loading(): boolean {
    return this.bool("loading")
  }
  set loading(v: boolean) {
    v ? this.setAttribute("loading", "") : this.removeAttribute("loading")
  }

  protected setup(): void {
    const existing = this.querySelector<HTMLButtonElement>(":scope > button[data-slot=button]")
    if (existing) this.#inner = existing
    else {
      this.#inner = document.createElement("button")
      this.#inner.append(...Array.from(this.childNodes))
      this.append(this.#inner)
    }
    this.own(bindButton(this.#inner, this.#machine))
  }

  protected update(): void {
    const pressed = this.getAttribute("pressed")
    this.#machine.patch({
      disabled: this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false",
      loading: this.loading,
      pressed: pressed === null ? undefined : pressed !== "false",
    })
    const labels = resolveLabels(BUTTON_LABELS, this.locale, this.labels)
    applyAttrs(
      this.#inner,
      getButtonProps(this.#machine.state, {
        variant: (this.getAttribute("variant") as ButtonVariant) ?? "default",
        size: (this.getAttribute("size") as ButtonSize) ?? "default",
        type: (this.getAttribute("type") as "button" | "submit" | "reset") ?? "button",
      }, labels),
    )
  }
}
define("loccal-button", LoccalButton)
