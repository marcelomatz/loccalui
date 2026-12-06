import { applyAttrs, formatItemValue, getStatusBarProps, normalizeItems, resolveLabels, STATUS_BAR_LABELS, type StatusItem } from "@loccal/core"
import { define, el, LoccalElement } from "./base.ts"

/** `<loccal-status-bar>` com propriedade `items: StatusItem[]`. Altura 24px, `tabular-nums`. Clique em item interativo: `loccal-item-click` { id }. */
export class LoccalStatusBar extends LoccalElement {
  static observedAttributes = ["locale", "labels"]
  #items: StatusItem[] = []

  get items(): StatusItem[] {
    return this.#items
  }
  set items(items: StatusItem[]) {
    this.#items = items
    if (this.isConnected) this.update()
  }

  protected setup(): void {
    const onClick = (e: Event) => {
      const item = (e.target as Element).closest<HTMLElement>("[data-part=item][role=button]")
      if (item) this.emit("loccal-item-click", { id: item.dataset.id })
    }
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "Enter" || e.key === " ") && (e.target as Element).matches("[data-part=item][role=button]")) {
        e.preventDefault()
        onClick(e)
      }
    }
    this.addEventListener("click", onClick)
    this.addEventListener("keydown", onKey)
    this.own(() => {
      this.removeEventListener("click", onClick)
      this.removeEventListener("keydown", onKey)
    })
  }

  protected update(): void {
    const labels = resolveLabels(STATUS_BAR_LABELS, this.locale, this.labels)
    applyAttrs(this, getStatusBarProps("root", { labels }))
    const model = normalizeItems(this.#items)
    const group = (align: "start" | "end", items: StatusItem[]) => {
      const g = el("div")
      applyAttrs(g, getStatusBarProps("group", { align }))
      g.append(...items.map((it) => {
        const node = el("span")
        applyAttrs(node, getStatusBarProps("item", { item: it }))
        if (it.label) node.append(el("span", { "data-part": "item-label" }, it.label))
        node.append(el("span", { "data-part": "item-value" }, formatItemValue(it.value, this.locale)))
        return node
      }))
      return g
    }
    this.replaceChildren(group("start", model.start), group("end", model.end))
  }
}
define("loccal-status-bar", LoccalStatusBar)
