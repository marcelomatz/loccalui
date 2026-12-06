import { applyAttrs, bindTree, createTree, getTreeGroupProps, getTreeItemProps, getTreeProps } from "@loccal/core"
import { define, LoccalElement } from "./base.ts"

/**
 * `<loccal-tree-view selected="id" expanded="a,b" aria-label>`: itens `[data-part=item][data-id]`, cada um com `[data-part=row]`
 * (area clicavel) e, se for ramo, um `[data-part=group]` com os filhos. Setas, Home/End, Enter/Espaco e `*` navegam.
 * Eventos: `loccal-select` { id }, `loccal-expanded-change` { expanded }.
 */
export class LoccalTreeView extends LoccalElement {
  static deferWhenEmpty = true
  static observedAttributes = ["selected", "expanded"]
  #machine = createTree({}, {
    onSelect: (id) => {
      this.setAttribute("selected", id)
      this.emit("loccal-select", { id })
    },
    onExpandedChange: (expanded) => {
      this.setAttribute("expanded", expanded.join(","))
      this.emit("loccal-expanded-change", { expanded })
    },
  })
  #observer?: MutationObserver

  get selected(): string | null {
    return this.#machine.state.selected
  }
  set selected(id: string | null) {
    id === null ? this.removeAttribute("selected") : this.setAttribute("selected", id)
  }
  get expanded(): string[] {
    return this.#machine.state.expanded
  }
  set expanded(ids: string[]) {
    this.setAttribute("expanded", ids.join(","))
  }

  protected setup(): void {
    this.own(bindTree(this, this.#machine))
    this.own(this.#machine.subscribe(() => this.#render()))
    this.#observer = new MutationObserver(() => this.#render())
    this.#observer.observe(this, { childList: true, subtree: true })
    this.own(() => this.#observer?.disconnect())
  }

  protected update(): void {
    const sel = this.getAttribute("selected")
    const exp = this.getAttribute("expanded")
    this.#machine.patch({
      selected: sel || null,
      ...(exp !== null && { expanded: exp.split(",").map((s) => s.trim()).filter(Boolean) }),
    })
    this.#render()
  }

  #render(): void {
    const s = this.#machine.state
    this.#observer?.disconnect()
    applyAttrs(this, getTreeProps(this.getAttribute("aria-label") ?? undefined))
    let first = true
    const walk = (container: Element, level: number) => {
      const kids = Array.from(container.children).filter((c) => c.getAttribute("data-part") === "item") as HTMLElement[]
      kids.forEach((el, i) => {
        const group = Array.from(el.children).find((c) => c.getAttribute("data-part") === "group") as HTMLElement | undefined
        const id = el.getAttribute("data-id") ?? el.getAttribute("value") ?? (el.querySelector("[data-part=row]")?.textContent ?? "").trim()
        applyAttrs(el, getTreeItemProps(s, { id, branch: !!group, level, setsize: kids.length, posinset: i + 1, first }))
        first = false
        if (group) {
          applyAttrs(group, getTreeGroupProps(s, id))
          walk(group, level + 1)
        }
      })
    }
    walk(this, 1)
    this.#observer?.observe(this, { childList: true, subtree: true })
  }
}
define("loccal-tree-view", LoccalTreeView)
