import { applyAttrs, bindFileTree, createFileTree, FILE_KIND_GLYPH, FILE_TREE_LABELS, fileKind, getFileTreeProps, getFileTreeRowProps, getTreeGroupProps, getTreeItemProps, GIT_STATUS_LETTER, resolveLabels, type FileNode, type FileTreeLabels } from "@loccal/core"
import { define, el, LoccalElement } from "./base.ts"

/**
 * `<loccal-file-tree selected expanded aria-label>` com a propriedade `nodes` ({ path, name, isDir, sizeLabel?, gitStatus?, children? }).
 * Pasta sem `children` ainda nao foi carregada: abrir dispara `loccal-expand` para o chamador carregar. Teclado: setas, Home/End, Enter, `*`.
 * Eventos: `loccal-select` { node }, `loccal-expanded-change` { expanded }, `loccal-expand` { node }, `loccal-open` { node } (duplo clique/Enter em arquivo).
 */
export class LoccalFileTree extends LoccalElement {
  static observedAttributes = ["selected", "expanded", "locale", "labels"]
  #ft = createFileTree({}, {
    onSelect: (node) => {
      this.setAttribute("selected", node.path)
      this.emit("loccal-select", { node })
    },
    onExpandedChange: (expanded) => {
      this.setAttribute("expanded", expanded.join(","))
      this.emit("loccal-expanded-change", { expanded })
    },
    onExpand: (node) => this.emit("loccal-expand", { node }),
    onOpen: (node) => this.emit("loccal-open", { node }),
  })
  #pending: FileNode[] | undefined

  get nodes(): FileNode[] {
    return this.#ft.nodes
  }
  set nodes(v: FileNode[]) {
    this.#ft.setNodes(v)
    if (this.ready) this.#render()
    else this.#pending = v
  }
  get expanded(): string[] {
    return this.#ft.tree.state.expanded
  }
  set expanded(ids: string[]) {
    this.setAttribute("expanded", ids.join(","))
  }
  get selected(): string | null {
    return this.#ft.tree.state.selected
  }
  set selected(p: string | null) {
    p === null ? this.removeAttribute("selected") : this.setAttribute("selected", p)
  }

  protected setup(): void {
    if (this.#pending) this.#ft.setNodes(this.#pending)
    this.own(bindFileTree(this, this.#ft))
    this.own(this.#ft.tree.subscribe(() => this.#render()))
  }
  protected update(): void {
    const exp = this.getAttribute("expanded")
    if (exp !== null) this.#ft.syncExpanded(exp.split(",").map((s) => s.trim()).filter(Boolean))
    this.#ft.tree.patch({ selected: this.getAttribute("selected") || null })
    this.#render()
  }

  #render(): void {
    const s = this.#ft.tree.state
    const l = resolveLabels(FILE_TREE_LABELS, this.locale, this.labels) as FileTreeLabels
    applyAttrs(this, getFileTreeProps(this.getAttribute("aria-label") ?? undefined))
    const focused = this.contains(document.activeElement) ? (document.activeElement as HTMLElement).getAttribute("data-id") : null
    const build = (list: FileNode[], level: number, firstSeen: { v: boolean }): HTMLElement[] =>
      list.map((node, i) => {
        const open = node.isDir && s.expanded.includes(node.path)
        const li = el("li", {})
        applyAttrs(li, getTreeItemProps(s, { id: node.path, branch: node.isDir, level, setsize: list.length, posinset: i + 1, first: firstSeen.v }))
        firstSeen.v = false
        const row = el("div", {})
        applyAttrs(row, getFileTreeRowProps(node, level - 1))
        row.append(
          el("span", { "data-part": "chevron", "aria-hidden": "true" }, node.isDir ? "›" : ""),
          el("span", { "data-part": "icon", "data-kind": fileKind(node.name, node.isDir), "aria-hidden": "true" }, node.isDir && open ? "▱" : FILE_KIND_GLYPH[fileKind(node.name, node.isDir)]),
          el("span", { "data-part": "name" }, node.name)
        )
        if (node.sizeLabel) row.append(el("span", { "data-part": "size" }, node.sizeLabel))
        if (node.gitStatus) row.append(el("span", { "data-part": "status", "data-git": node.gitStatus, title: l[node.gitStatus], "aria-label": l[node.gitStatus] }, GIT_STATUS_LETTER[node.gitStatus]))
        li.append(row)
        if (node.isDir) {
          const group = el("ul", {})
          applyAttrs(group, getTreeGroupProps(s, node.path))
          if (open) {
            if (node.children === undefined) group.append(el("li", { "data-part": "placeholder", role: "none" }, l.loading))
            else if (!node.children.length) group.append(el("li", { "data-part": "placeholder", role: "none" }, l.empty))
            else group.append(...build(node.children, level + 1, firstSeen))
          }
          li.append(group)
        }
        return li
      })
    const root = build(this.#ft.nodes, 1, { v: s.focused === null })
    this.replaceChildren(...root)
    if (focused) this.querySelector<HTMLElement>(`[role=treeitem][data-id="${CSS.escape(focused)}"]`)?.focus()
  }
}
define("loccal-file-tree", LoccalFileTree)
