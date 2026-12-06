import { createMachine, type Attrs } from "../machine.ts"

export interface TreeState {
  /** Ids dos ramos abertos. */
  expanded: string[]
  selected: string | null
  /** Item com tabindex=0 (foco por roving). */
  focused: string | null
}
export type TreeEvent =
  | { type: "TOGGLE"; id: string }
  | { type: "EXPAND"; id: string }
  | { type: "COLLAPSE"; id: string }
  | { type: "SELECT"; id: string }
  | { type: "FOCUS"; id: string }
  | { type: "SET_EXPANDED"; ids: string[] }

export function reduceTree(s: TreeState, e: TreeEvent): TreeState {
  switch (e.type) {
    case "TOGGLE":
      return { ...s, expanded: s.expanded.includes(e.id) ? s.expanded.filter((x) => x !== e.id) : [...s.expanded, e.id] }
    case "EXPAND":
      return s.expanded.includes(e.id) ? s : { ...s, expanded: [...s.expanded, e.id] }
    case "COLLAPSE":
      return s.expanded.includes(e.id) ? { ...s, expanded: s.expanded.filter((x) => x !== e.id) } : s
    case "SELECT":
      return s.selected === e.id && s.focused === e.id ? s : { ...s, selected: e.id, focused: e.id }
    case "FOCUS":
      return s.focused === e.id ? s : { ...s, focused: e.id }
    case "SET_EXPANDED":
      return { ...s, expanded: e.ids }
  }
}

export function createTree(initial: Partial<TreeState> = {}, cb: { onSelect?: (id: string) => void; onExpandedChange?: (ids: string[]) => void } = {}) {
  return createMachine<TreeState, TreeEvent>({
    initial: { expanded: [], selected: null, focused: null, ...initial },
    reduce: reduceTree,
    onEvent(e, prev, next) {
      if (e.type === "SELECT") cb.onSelect?.(e.id)
      if (prev.expanded !== next.expanded) cb.onExpandedChange?.(next.expanded)
    },
  })
}

export interface TreeNodeInfo {
  id: string
  branch: boolean
  level: number
  setsize: number
  posinset: number
  /** Primeiro item visivel quando nada tem foco ainda. */
  first?: boolean
}

export function getTreeProps(label?: string): Attrs {
  return { "data-slot": "tree-view", role: "tree", "aria-label": label }
}
export function getTreeItemProps(s: TreeState, n: TreeNodeInfo): Attrs {
  const open = s.expanded.includes(n.id)
  const tabbable = s.focused ? s.focused === n.id : !!n.first
  return {
    "data-part": "item",
    role: "treeitem",
    "data-id": n.id,
    "aria-expanded": n.branch ? String(open) : undefined,
    "aria-selected": String(s.selected === n.id),
    "aria-level": n.level,
    "aria-setsize": n.setsize,
    "aria-posinset": n.posinset,
    "data-state": n.branch ? (open ? "open" : "closed") : undefined,
    tabindex: tabbable ? 0 : -1,
  }
}
export function getTreeGroupProps(s: TreeState, id: string): Attrs {
  return { "data-part": "group", role: "group", hidden: !s.expanded.includes(id) || undefined }
}

const items = (root: HTMLElement) => Array.from(root.querySelectorAll<HTMLElement>("[role=treeitem]"))
const parentItem = (el: HTMLElement) => el.parentElement?.closest<HTMLElement>("[role=treeitem]") ?? null
const isBranch = (el: HTMLElement) => el.hasAttribute("aria-expanded")

/** Itens visiveis (nenhum ancestral fechado), em ordem de documento. */
export function visibleTreeItems(root: HTMLElement, expanded: string[]): HTMLElement[] {
  return items(root).filter((el) => {
    for (let p = parentItem(el); p; p = parentItem(p)) if (!expanded.includes(p.getAttribute("data-id") ?? "")) return false
    return true
  })
}

/** Teclado e clique do tree (WAI-ARIA treeview): setas, Home/End, Enter/Espaco, `*`. */
export function bindTree(root: HTMLElement, machine: ReturnType<typeof createTree>): () => void {
  const focusItem = (el: HTMLElement | undefined) => {
    if (!el) return
    machine.send({ type: "FOCUS", id: el.getAttribute("data-id")! })
    // O tabindex ja vem do estado; foca depois do re-render.
    queueMicrotask(() => el.focus())
    el.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[role=treeitem]")
    if (!el || !root.contains(el) || (e.target as HTMLElement).closest("[role=treeitem]") !== el) return
    const id = el.getAttribute("data-id")!
    const vis = visibleTreeItems(root, machine.state.expanded)
    const i = vis.indexOf(el)
    const open = machine.state.expanded.includes(id)
    const stop = () => e.preventDefault()
    switch (e.key) {
      case "ArrowDown": stop(); return focusItem(vis[i + 1])
      case "ArrowUp": stop(); return focusItem(vis[i - 1])
      case "Home": stop(); return focusItem(vis[0])
      case "End": stop(); return focusItem(vis[vis.length - 1])
      case "ArrowRight":
        stop()
        if (isBranch(el)) {
          if (!open) machine.send({ type: "EXPAND", id })
          else focusItem(vis[i + 1])
        }
        return
      case "ArrowLeft":
        stop()
        if (isBranch(el) && open) machine.send({ type: "COLLAPSE", id })
        else focusItem(parentItem(el) ?? undefined)
        return
      case "Enter":
      case " ":
        stop()
        machine.send({ type: "SELECT", id })
        if (isBranch(el)) machine.send({ type: "TOGGLE", id })
        return
      case "*":
        stop()
        machine.send({ type: "SET_EXPANDED", ids: [...new Set([...machine.state.expanded, ...Array.from(el.parentElement!.children).filter((c) => (c as HTMLElement).hasAttribute("aria-expanded")).map((c) => c.getAttribute("data-id")!)])] })
    }
  }
  const onClick = (e: MouseEvent) => {
    const row = (e.target as HTMLElement).closest<HTMLElement>("[data-part=row]")
    const el = row?.closest<HTMLElement>("[role=treeitem]")
    if (!row || !el || !root.contains(el)) return
    const id = el.getAttribute("data-id")!
    machine.send({ type: "SELECT", id })
    if (isBranch(el)) machine.send({ type: "TOGGLE", id })
    queueMicrotask(() => el.focus())
  }
  root.addEventListener("keydown", onKey)
  root.addEventListener("click", onClick)
  return () => {
    root.removeEventListener("keydown", onKey)
    root.removeEventListener("click", onClick)
  }
}
