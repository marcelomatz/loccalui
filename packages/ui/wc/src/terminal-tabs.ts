import { applyAttrs, bindTabList, createTabList, getTabListProps, loccalIcon, resolveLabels, TERMINAL_TABS_LABELS, type TabListState, type TerminalTabsLabels, type TerminalTab } from "@loccal/core"
import { define, el, icon, LoccalElement } from "./base.ts"

/**
 * `<loccal-terminal-tabs active-id>` com propriedade `tabs: {id,title,status?,exitCode?}[]`.
 * Teclado: setas, Home/End, Alt+setas reordena, F2 renomeia, Delete/Ctrl+W fecha. Arrastar reordena.
 * Eventos: loccal-select {id}, loccal-close {id}, loccal-new, loccal-rename {id,title}, loccal-reorder {tabs}.
 * Uso nao controlado: o elemento ja aplica fechar/reordenar/renomear; redefina `tabs` para impor outro estado.
 */
export class LoccalTerminalTabs extends LoccalElement {
  static observedAttributes = ["active-id", "locale", "labels"]
  #pending: TerminalTab[] | undefined
  #machine = createTabList({}, {
    onSelect: (id) => {
      this.setAttribute("active-id", id)
      this.emit("loccal-select", { id })
    },
    onClose: (id) => this.emit("loccal-close", { id }),
    onRename: (id, title) => this.emit("loccal-rename", { id, title }),
    onReorder: (tabs) => this.emit("loccal-reorder", { tabs }),
  })
  #list!: HTMLElement
  #newBtn!: HTMLButtonElement
  #key = ""

  get tabs(): TerminalTab[] {
    return this.#machine.state.tabs
  }
  set tabs(tabs: TerminalTab[]) {
    if (!this.isConnected) this.#pending = tabs
    else this.#machine.send({ type: "SET_TABS", tabs })
  }

  protected setup(): void {
    this.replaceChildren()
    this.#list = el("div")
    this.#newBtn = el("button", {}, icon(loccalIcon("plus", 14)))
    this.append(this.#list, this.#newBtn)
    if (this.#pending) this.#machine.send({ type: "SET_TABS", tabs: this.#pending })
    this.own(bindTabList({ list: this.#list, newButton: this.#newBtn, onNew: () => this.emit("loccal-new", {}) }, this.#machine, getComputedStyle(this).direction === "rtl"))
    this.own(this.#machine.subscribe(() => this.#render()))
  }

  protected update(): void {
    const id = this.getAttribute("active-id")
    if (id && id !== this.#machine.state.activeId) this.#machine.patch({ activeId: id })
    this.#render()
  }

  #render(): void {
    const s = this.#machine.state
    const labels = resolveLabels(TERMINAL_TABS_LABELS, this.locale, this.labels)
    applyAttrs(this, getTabListProps(s, "root", this.uid))
    applyAttrs(this.#list, getTabListProps(s, "list", this.uid, undefined, labels))
    applyAttrs(this.#newBtn, getTabListProps(s, "new", this.uid, undefined, labels))
    // `draft` nao entra na chave: digitar no campo de renomear nao pode recriar o input (perderia o foco).
    const key = JSON.stringify([s.tabs, s.activeId, s.editingId, s.dragId, s.overId, labels])
    if (key === this.#key) return
    this.#key = key
    this.#list.replaceChildren(...s.tabs.map((t) => this.#tab(s, t, labels)))
  }

  #tab(s: TabListState, t: TerminalTab, labels: TerminalTabsLabels): HTMLElement {
    const node = el("div")
    applyAttrs(node, getTabListProps(s, "tab", this.uid, t.id))
    node.append(el("span", { "data-part": "status", "data-status": t.status ?? "running" }))
    if (s.editingId === t.id) {
      const input = el("input")
      applyAttrs(input, getTabListProps(s, "rename-input", this.uid, t.id, labels))
      node.append(input)
    } else node.append(el("span", { "data-part": "title" }, t.title))
    const close = el("button", {}, icon(loccalIcon("x", 12)))
    applyAttrs(close, getTabListProps(s, "close", this.uid, t.id, labels))
    node.append(close)
    return node
  }
}
define("loccal-terminal-tabs", LoccalTerminalTabs)
