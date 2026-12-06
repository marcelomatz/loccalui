import { applyAttrs, bindResizable, createResizable, equalSizes, getResizableGroupProps, getResizableHandleProps, getResizablePanelProps, getResizablePanelStyle } from "@loccal/core"
import { define, el, LoccalElement } from "./base.ts"

/**
 * `<loccal-resizable orientation="horizontal" sizes="30,70" min="10" step="5">` com filhos `[data-part=panel]`. Os separadores sao
 * criados entre os paineis se nao existirem. Arraste ou use setas, Home e End no separador. Evento: `loccal-resize` { sizes }.
 */
export class LoccalResizable extends LoccalElement {
  static deferWhenEmpty = true
  static observedAttributes = ["orientation", "sizes", "min", "step"]
  #machine = createResizable({}, (sizes) => {
    this.setAttribute("sizes", sizes.join(","))
    this.emit("loccal-resize", { sizes })
  })

  get sizes(): number[] {
    return this.#machine.state.sizes
  }
  set sizes(v: number[]) {
    this.setAttribute("sizes", v.join(","))
  }

  #panels(): HTMLElement[] {
    return Array.from(this.children).filter((c) => c.getAttribute("data-part") === "panel") as HTMLElement[]
  }

  protected setup(): void {
    const panels = this.#panels()
    panels.forEach((p, i) => {
      if (i > 0 && !(p.previousElementSibling as HTMLElement | null)?.matches("[data-part=handle]")) p.before(el("div", { "data-part": "handle" }))
    })
    this.own(bindResizable(this, this.#machine))
    this.own(this.#machine.subscribe(() => this.#render()))
  }

  protected update(): void {
    const n = this.#panels().length
    const raw = (this.getAttribute("sizes") ?? "").split(",").map((x) => Number(x)).filter((x) => !Number.isNaN(x) && x > 0)
    const orientation = this.getAttribute("orientation") === "vertical" ? "vertical" : "horizontal"
    this.#machine.patch({
      sizes: raw.length === n ? raw : equalSizes(n),
      orientation,
      min: Number(this.getAttribute("min") ?? 10) || 10,
      step: Number(this.getAttribute("step") ?? 5) || 5,
    })
    this.#render()
  }

  #render(): void {
    const s = this.#machine.state
    applyAttrs(this, getResizableGroupProps(s))
    this.#panels().forEach((p, i) => {
      p.id ||= `${this.uid}-panel-${i}`
      applyAttrs(p, getResizablePanelProps(s, i, p.id))
      Object.assign(p.style, getResizablePanelStyle(s, i))
    })
    this.querySelectorAll<HTMLElement>(":scope > [data-part=handle]").forEach((h, i) => {
      applyAttrs(h, getResizableHandleProps(s, i, this.#panels()[i]?.id ?? ""))
    })
  }
}
define("loccal-resizable", LoccalResizable)
