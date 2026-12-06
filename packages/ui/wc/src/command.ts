import { applyAttrs, bindCommand, COMMAND_LABELS, createCommand, getCommandProps, HISTORY_PALETTE_LABELS, historyToCommandItem, resolveLabels, visibleCommandItems, type CommandItem, type HistoryItem } from "@loccal/core"
import { define, el, LoccalElement } from "./base.ts"
import { LoccalDialog } from "./dialog.ts"

// Referencia o dialogo para garantir o registro de <loccal-dialog> mesmo com tree-shaking.
const REQUIRES = [LoccalDialog]
void REQUIRES

/**
 * `<loccal-command placeholder no-filter query>` com a propriedade `items` ({ id, label, group?, meta?, mono?, keywords?, disabled? }).
 * Busca sem acento, setas, Enter (ou clique) seleciona e Ctrl/Cmd+Enter executa. Eventos: `loccal-select` { item, run }, `loccal-query-change` { query }.
 */
export class LoccalCommand extends LoccalElement {
  static observedAttributes = ["placeholder", "no-filter", "query", "locale", "labels", "aria-label"]
  #machine = createCommand({}, {
    onSelect: (item, o) => this.emit("loccal-select", { item, run: o.run }),
    onQueryChange: (query) => this.emit("loccal-query-change", { query }),
  })
  #input!: HTMLInputElement
  #list!: HTMLElement
  #pending: CommandItem[] | undefined

  get items(): CommandItem[] {
    return this.#machine.state.items
  }
  set items(v: CommandItem[]) {
    if (!this.ready) this.#pending = v
    else this.#machine.send({ type: "SET_ITEMS", items: v })
  }
  get query(): string {
    return this.#machine.state.query
  }
  set query(q: string) {
    this.setAttribute("query", q)
  }
  focus(): void {
    this.#input?.focus()
  }

  protected setup(): void {
    this.#input = el("input", { "data-part": "input" })
    this.#list = el("div", { "data-part": "list" })
    this.replaceChildren(this.#input, this.#list)
    if (this.#pending) this.#machine.send({ type: "SET_ITEMS", items: this.#pending })
    this.own(bindCommand(this, this.#machine))
    this.own(this.#machine.subscribe(() => this.#render()))
  }

  protected update(): void {
    const q = this.getAttribute("query")
    this.#machine.patch({ filter: !this.bool("no-filter") })
    if (q !== null && q !== this.#machine.state.query) this.#machine.send({ type: "SET_QUERY", query: q })
    this.#render()
  }

  #render(): void {
    const s = this.#machine.state
    const l = resolveLabels(COMMAND_LABELS, this.locale, this.labels)
    const base = this.uid
    applyAttrs(this, getCommandProps(s, "root", base))
    const label = this.getAttribute("aria-label") ?? l.label
    applyAttrs(this.#input, getCommandProps(s, "input", base, { label, placeholder: this.getAttribute("placeholder") ?? l.placeholder }))
    if (this.#input.value !== s.query) this.#input.value = s.query
    applyAttrs(this.#list, getCommandProps(s, "list", base, { label }))
    const visible = visibleCommandItems(s)
    const nodes: Node[] = []
    if (!visible.length) nodes.push(el("div", getCommandProps(s, "empty", base) as Record<string, string>, l.empty))
    let group: string | undefined
    let box: HTMLElement | null = null
    for (const item of visible) {
      if (item.group !== group || (item.group && !box)) {
        group = item.group
        box = group ? el("div", {}) : null
        if (box) {
          applyAttrs(box, getCommandProps(s, "group", base, { group }))
          box.append(el("div", { "data-part": "group-label", "aria-hidden": "true" }, group!))
          nodes.push(box)
        }
      }
      const opt = el("div")
      applyAttrs(opt, getCommandProps(s, "option", base, { item }))
      opt.append(el("span", { "data-part": "label", ...(item.mono ? { "data-mono": "" } : {}) }, item.label))
      if (item.meta) opt.append(el("span", { "data-part": "meta" }, item.meta))
      ;(box ?? { append: (n: Node) => nodes.push(n) }).append(opt)
    }
    this.#list.replaceChildren(...nodes)
    this.#list.querySelector<HTMLElement>("[data-active=true]")?.scrollIntoView?.({ block: "nearest" })
  }
}
define("loccal-command", LoccalCommand)

/**
 * `<loccal-history-palette open now>` com a propriedade `items` ({ id, command, execCount?, executedMs? }). A busca e do chamador:
 * escute `loccal-query-change` e atualize `items`. Enter insere, Ctrl+Enter executa, Esc fecha.
 * Eventos: `loccal-insert` { item }, `loccal-run` { item }, `loccal-query-change` { query }, `loccal-open-change` { open }.
 */
export class LoccalHistoryPalette extends LoccalElement {
  static observedAttributes = ["open", "now", "locale", "labels"]
  #items: HistoryItem[] = []
  #dialog!: HTMLElement & { open: boolean }
  #command!: LoccalCommand
  #title!: HTMLElement
  #desc!: HTMLElement
  #footer!: HTMLElement

  get items(): HistoryItem[] {
    return this.#items
  }
  set items(v: HistoryItem[]) {
    this.#items = v
    if (this.ready) this.#sync()
  }
  get open(): boolean {
    return this.hasAttribute("open")
  }
  set open(v: boolean) {
    v ? this.setAttribute("open", "") : this.removeAttribute("open")
  }

  protected setup(): void {
    this.#title = el("h2", { "data-part": "title" })
    this.#desc = el("p", { "data-part": "description" })
    this.#command = document.createElement("loccal-command") as LoccalCommand
    this.#command.setAttribute("no-filter", "")
    this.#footer = el("div", { "data-part": "footer" })
    const content = el("div", { "data-part": "content" }, this.#title, this.#desc, this.#command, this.#footer)
    this.#dialog = document.createElement("loccal-dialog") as HTMLElement & { open: boolean }
    this.#dialog.append(content)
    this.replaceChildren(this.#dialog)
    const onSelect = (e: Event) => {
      const { item, run } = (e as CustomEvent).detail as { item: CommandItem; run: boolean }
      const h = this.#items.find((x) => x.id === item.id)
      if (!h) return
      e.stopPropagation()
      this.emit(run ? "loccal-run" : "loccal-insert", { item: h })
      this.open = false
    }
    const onQuery = (e: Event) => {
      e.stopPropagation()
      this.emit("loccal-query-change", { query: (e as CustomEvent).detail.query })
    }
    const onOpen = (e: Event) => {
      if (e.target !== this.#dialog) return
      e.stopPropagation()
      const open = (e as CustomEvent).detail.open as boolean
      if (open !== this.open) this.open = open
      if (!open) this.#command.query = ""
      else queueMicrotask(() => this.#command.focus())
      this.emit("loccal-open-change", { open })
    }
    this.#command.addEventListener("loccal-select", onSelect)
    this.#command.addEventListener("loccal-query-change", onQuery)
    this.#dialog.addEventListener("loccal-open-change", onOpen)
    this.own(() => {
      this.#command.removeEventListener("loccal-select", onSelect)
      this.#command.removeEventListener("loccal-query-change", onQuery)
      this.#dialog.removeEventListener("loccal-open-change", onOpen)
    })
  }

  protected update(): void {
    const l = resolveLabels(HISTORY_PALETTE_LABELS, this.locale, this.labels)
    this.#title.textContent = l.title
    this.#desc.textContent = l.description
    this.#command.setAttribute("placeholder", l.placeholder)
    this.#command.setAttribute("locale", this.locale)
    this.#command.labels = { empty: l.empty, label: l.title }
    this.#footer.textContent = `Enter ${l.insert}  Ctrl+Enter ${l.run}  Esc`
    if (this.#dialog.open !== this.open) this.#dialog.open = this.open
    this.#sync()
  }

  #sync(): void {
    const now = Number(this.getAttribute("now")) || Date.now()
    this.#command.items = this.#items.map((h) => historyToCommandItem(h, now, this.locale))
  }
}
define("loccal-history-palette", LoccalHistoryPalette)
