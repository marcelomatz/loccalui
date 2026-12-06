import { applyAttrs, bindTabs, createTabs, getTabsProps, resolveLabels, TABS_LABELS, type TabsActivation, type TabsOrientation } from "@loccal/core"
import { define, LoccalElement } from "./base.ts"

/**
 * `<loccal-tabs value orientation activation>`: filhos `[data-part=list]` com `[data-part=tab][data-value]`
 * e paineis `[data-part=panel][data-value]`. Evento: `loccal-value-change` { value }.
 * Chame `refresh()` depois de adicionar/remover abas por script.
 */
export class LoccalTabs extends LoccalElement {
  static deferWhenEmpty = true
  static observedAttributes = ["value", "orientation", "activation", "locale", "labels"]
  #machine = createTabs({}, (value) => {
    this.setAttribute("value", value)
    this.emit("loccal-value-change", { value })
  })
  #list!: HTMLElement

  get value(): string | undefined {
    return this.#machine.state.value
  }
  set value(v: string | undefined) {
    v === undefined ? this.removeAttribute("value") : this.setAttribute("value", v)
  }

  #collect() {
    return Array.from(this.querySelectorAll<HTMLElement>("[data-part=tab]")).map((t) => ({ value: t.dataset.value ?? "", disabled: t.hasAttribute("disabled") }))
  }
  refresh(): void {
    if (!this.isConnected) return
    this.#machine.send({ type: "SET_TABS", tabs: this.#collect() })
    this.update()
  }

  protected setup(): void {
    const list = this.querySelector<HTMLElement>("[data-part=list]")
    if (!list) throw new Error("loccal-tabs: falta um elemento [data-part=list]")
    this.#list = list
    const tabs = this.#collect()
    this.#machine.patch({ tabs, value: this.getAttribute("value") ?? tabs.find((t) => !t.disabled)?.value })
    this.#machine.patch({ focused: this.#machine.state.value })
    this.own(bindTabs(list, this.#machine, getComputedStyle(this).direction === "rtl"))
    this.own(this.#machine.subscribe(() => this.#render()))
  }

  protected update(): void {
    const v = this.getAttribute("value")
    this.#machine.patch({
      ...(v !== null && v !== this.#machine.state.value ? { value: v, focused: v } : {}),
      orientation: (this.getAttribute("orientation") as TabsOrientation) ?? "horizontal",
      activation: (this.getAttribute("activation") as TabsActivation) ?? "automatic",
    })
    this.#render()
  }

  #render(): void {
    const s = this.#machine.state
    const labels = resolveLabels(TABS_LABELS, this.locale, this.labels)
    applyAttrs(this, getTabsProps(s, "root", this.uid))
    applyAttrs(this.#list, getTabsProps(s, "list", this.uid, undefined, labels.tabs))
    for (const t of this.querySelectorAll<HTMLElement>("[data-part=tab]")) applyAttrs(t, getTabsProps(s, "tab", this.uid, t.dataset.value))
    for (const p of this.querySelectorAll<HTMLElement>("[data-part=panel]")) applyAttrs(p, getTabsProps(s, "panel", this.uid, p.dataset.value))
  }
}
define("loccal-tabs", LoccalTabs)
