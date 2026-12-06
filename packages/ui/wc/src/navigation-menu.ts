import { applyAttrs, bindNavigationMenu, createNavigationMenu, getNavigationMenuProps, hasPanel, NAVIGATION_MENU_LABELS, resolveLabels, type NavMenuItem } from "@loccal/core"
import { define, el, LoccalElement } from "./base.ts"

/**
 * `<loccal-navigation-menu>` com a propriedade `items` ({ id, label, href?, active?, title?, links?: [{ label, href, description?, active? }] }).
 * Itens com `links` abrem um painel (clique, hover ou ArrowDown); setas movem entre itens, Esc fecha. Evento: `loccal-open-change` { open }.
 */
export class LoccalNavigationMenu extends LoccalElement {
  static observedAttributes = ["locale", "labels"]
  #machine = createNavigationMenu()
  #pending: NavMenuItem[] | undefined
  #last: string | null = null

  get items(): NavMenuItem[] {
    return this.#machine.state.items
  }
  set items(v: NavMenuItem[]) {
    if (this.ready) this.#machine.send({ type: "SET_ITEMS", items: v })
    else this.#pending = v
  }

  protected setup(): void {
    if (this.#pending) this.#machine.send({ type: "SET_ITEMS", items: this.#pending })
    this.own(bindNavigationMenu(this, this.#machine))
    this.own(this.#machine.subscribe(() => this.#render()))
  }
  protected update(): void {
    this.#render()
  }

  #render(): void {
    const s = this.#machine.state
    const base = this.uid
    const l = resolveLabels(NAVIGATION_MENU_LABELS, this.locale, this.labels)
    applyAttrs(this, getNavigationMenuProps(s, "root", base, { label: this.getAttribute("aria-label") ?? l.label }))
    const focused = this.contains(document.activeElement) ? (document.activeElement as HTMLElement) : null
    const focusKey = focused ? [focused.getAttribute("data-part"), focused.getAttribute("data-id"), focused.getAttribute("href")] : null
    const list = el("ul", {})
    applyAttrs(list, getNavigationMenuProps(s, "list", base))
    for (const item of s.items) {
      const li = el("li", {})
      applyAttrs(li, getNavigationMenuProps(s, "item", base, { item }))
      if (hasPanel(item)) {
        const trigger = el("button", {}, item.label, el("span", { "data-part": "chevron", "aria-hidden": "true" }, "▾"))
        applyAttrs(trigger, getNavigationMenuProps(s, "trigger", base, { item }))
        const panel = el("div", {})
        applyAttrs(panel, getNavigationMenuProps(s, "panel", base, { item }))
        if (item.title) panel.append(el("div", { "data-part": "panel-title" }, item.title))
        for (const link of item.links!) {
          const a = el("a", {}, el("span", { "data-part": "panel-link-label" }, link.label), ...(link.description ? [el("span", { "data-part": "panel-link-description" }, link.description)] : []))
          applyAttrs(a, getNavigationMenuProps(s, "panel-link", base, { link }))
          panel.append(a)
        }
        li.append(trigger, panel)
      } else {
        const a = el("a", {}, item.label)
        applyAttrs(a, getNavigationMenuProps(s, "link", base, { item }))
        li.append(a)
      }
      list.append(li)
    }
    this.replaceChildren(list)
    if (focusKey && (focusKey[0] === "panel-link" || focusKey[1] === s.active)) {
      const [part, id, href] = focusKey
      const sel = part === "panel-link" ? `[data-part=panel-link][href="${href}"]` : `[data-part=${part}][data-id="${id}"]`
      this.querySelector<HTMLElement>(sel)?.focus()
    }
    if (s.open !== this.#last) {
      this.#last = s.open
      this.emit("loccal-open-change", { open: s.open })
    }
  }
}
define("loccal-navigation-menu", LoccalNavigationMenu)
