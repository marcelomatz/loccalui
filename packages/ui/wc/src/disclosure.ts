import { applyAttrs, bindDisclosureKeys, createDisclosure, getAccordionItemProps, getDisclosureContentProps, getDisclosureRootProps, getDisclosureTriggerProps, type DisclosureSlot } from "@loccal/core"
import { define, LoccalElement } from "./base.ts"

/** Gatilho: envolve um `<button>` nativo; os atributos ARIA sao aplicados pelo elemento raiz. */
class LoccalDisclosureTrigger extends LoccalElement {
  protected setup(): void {
    if (!this.querySelector(":scope > button")) {
      const b = document.createElement("button")
      b.append(...Array.from(this.childNodes))
      this.append(b)
    }
  }
  protected update(): void {}
}
/** Itens e conteudos sao hospedeiros sem comportamento proprio. */
class LoccalDisclosurePart extends LoccalElement {
  protected setup(): void {}
  protected update(): void {}
}

abstract class DisclosureRoot extends LoccalElement {
  static deferWhenEmpty = true
  static observedAttributes = ["value", "open", "type", "collapsible", "disabled"]
  protected abstract readonly kind: DisclosureSlot
  #machine = createDisclosure({}, (open) => {
    if (this.kind === "accordion") this.setAttribute("value", open.join(" "))
    else open.length ? this.setAttribute("open", "") : this.removeAttribute("open")
    this.emit("loccal-open-change", this.kind === "accordion" ? { value: open } : { open: open.length > 0 })
  })

  protected setup(): void {
    const click = (e: Event) => {
      const btn = (e.target as Element).closest<HTMLButtonElement>("button[data-slot$=\"-trigger\"]")
      if (!btn || !this.contains(btn)) return
      this.#machine.send({ type: "TOGGLE", value: this.#valueOf(btn) })
    }
    this.addEventListener("click", click)
    this.own(() => this.removeEventListener("click", click))
    this.own(bindDisclosureKeys(this))
    this.own(this.#machine.subscribe(() => this.#render()))
  }
  #items(): HTMLElement[] {
    return this.kind === "collapsible" ? [this] : Array.from(this.querySelectorAll<HTMLElement>("loccal-accordion-item"))
  }
  #valueOf(btn: Element): string {
    if (this.kind === "collapsible") return "root"
    return btn.closest("loccal-accordion-item")?.getAttribute("value") ?? ""
  }
  protected update(): void {
    const value = this.getAttribute("value")
    this.#machine.patch({
      type: this.getAttribute("type") === "single" ? "single" : this.kind === "accordion" ? "multiple" : "multiple",
      collapsible: this.kind === "accordion" && this.getAttribute("type") === "single" ? this.bool("collapsible") : true,
      disabled: this.bool("disabled"),
      open: this.kind === "collapsible" ? (this.hasAttribute("open") && this.getAttribute("open") !== "false" ? ["root"] : []) : value ? value.split(/\s+/).filter(Boolean) : [],
    })
    this.#render()
  }
  #render(): void {
    const s = this.#machine.state
    applyAttrs(this, getDisclosureRootProps(this.kind, s))
    for (const item of this.#items()) {
      const v = this.kind === "collapsible" ? "root" : item.getAttribute("value") ?? ""
      if (this.kind === "accordion") applyAttrs(item, getAccordionItemProps(s, v))
      const trigger = item.querySelector<HTMLElement>(`loccal-${this.kind}-trigger`)
      const btn = trigger?.querySelector("button")
      if (btn) applyAttrs(btn, getDisclosureTriggerProps(this.kind, s, v, this.uid))
      const content = item.querySelector<HTMLElement>(`loccal-${this.kind}-content`)
      if (content) applyAttrs(content, getDisclosureContentProps(this.kind, s, v, this.uid))
    }
  }
}
export class LoccalAccordion extends DisclosureRoot {
  protected readonly kind = "accordion" as const
}
export class LoccalCollapsible extends DisclosureRoot {
  protected readonly kind = "collapsible" as const
}
define("loccal-accordion", LoccalAccordion)
define("loccal-collapsible", LoccalCollapsible)
for (const s of ["accordion", "collapsible"]) {
  define(`loccal-${s}-trigger`, class extends LoccalDisclosureTrigger {})
  define(`loccal-${s}-content`, class extends LoccalDisclosurePart {})
}
define("loccal-accordion-item", class extends LoccalDisclosurePart {})
