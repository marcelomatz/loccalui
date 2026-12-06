import { applyAttrs, bindOtp, createOtp, getOtpProps, getOtpSlots, type OtpPattern } from "@loccal/core"
import { define, el, LoccalElement } from "./base.ts"

/**
 * `<loccal-input-otp length="6" value pattern="digits|alphanumeric|any" groups="3,3" disabled invalid aria-label>`: um input real
 * (colar e preenchimento automatico funcionam) com slots visuais. Eventos: `loccal-change` { value }, `loccal-complete` { value }.
 */
export class LoccalInputOtp extends LoccalElement {
  static observedAttributes = ["value", "length", "pattern", "groups", "disabled", "invalid", "aria-label"]
  #machine = createOtp({}, {
    onValueChange: (value) => {
      this.setAttribute("value", value)
      this.emit("loccal-change", { value })
    },
    onComplete: (value) => this.emit("loccal-complete", { value }),
  })
  #input!: HTMLInputElement
  #built = ""

  get value(): string {
    return this.#machine.state.value
  }
  set value(v: string) {
    this.setAttribute("value", v)
  }
  focus(): void {
    this.#input?.focus()
  }

  protected setup(): void {
    this.#input = (this.querySelector("[data-part=input]") as HTMLInputElement | null) ?? el("input", { "data-part": "input" })
    if (!this.#input.isConnected) this.append(this.#input)
    this.own(bindOtp(this.#input, this.#machine))
    this.own(this.#machine.subscribe(() => this.#render()))
  }

  protected update(): void {
    const length = Number(this.getAttribute("length") ?? 6) || 6
    this.#machine.patch({
      length,
      pattern: (this.getAttribute("pattern") as OtpPattern) ?? "digits",
      disabled: this.bool("disabled"),
      invalid: this.bool("invalid"),
    })
    const value = this.getAttribute("value")
    if (value !== null && value !== this.#machine.state.value) this.#machine.send({ type: "INPUT", text: value })
    this.#render()
  }

  #layout(): number[] {
    const { length } = this.#machine.state
    const groups = (this.getAttribute("groups") ?? "").split(",").map((n) => Number(n)).filter((n) => n > 0)
    return groups.reduce((a, b) => a + b, 0) === length ? groups : [length]
  }

  #render(): void {
    const s = this.#machine.state
    applyAttrs(this, getOtpProps(s, "root"))
    applyAttrs(this.#input, getOtpProps(s, "input", undefined, this.getAttribute("aria-label") ?? undefined))
    if (this.#input.value !== s.value) this.#input.value = s.value
    const layout = this.#layout()
    const key = `${s.length}:${layout.join(",")}`
    if (key !== this.#built) {
      this.#built = key
      this.querySelectorAll("[data-part=group], [data-part=separator]").forEach((n) => n.remove())
      layout.forEach((n, gi) => {
        if (gi > 0) this.append(el("div", { "data-part": "separator", role: "separator" }))
        const g = el("div", { "data-part": "group" })
        for (let i = 0; i < n; i++) g.append(el("div", { "data-part": "slot" }))
        this.append(g)
      })
    }
    const slots = getOtpSlots(s)
    this.querySelectorAll<HTMLElement>("[data-part=slot]").forEach((node, i) => {
      applyAttrs(node, getOtpProps(s, "slot", slots[i]))
      const info = slots[i]!
      node.textContent = info.char
      if (info.caret) node.append(el("span", { "data-part": "caret" }))
    })
  }
}
define("loccal-input-otp", LoccalInputOtp)
