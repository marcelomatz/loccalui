// Abas de terminal: selecao, fechar (vizinha ativa), renomear, reordenar por arrasto e teclado.
// moveTab e activeAfterClose sao identicos aos de `@loccal/ui/lib/tab-order`.
import { createMachine, type Attrs } from "../machine.ts"
import type { TerminalTabsLabels } from "../labels.ts"

export interface TerminalTab {
  id: string
  title: string
  status?: "running" | "exited" | "error"
  exitCode?: number
}

export function moveTab<T extends { id: string }>(tabs: T[], fromId: string, toId: string): T[] {
  if (fromId === toId) return tabs
  const from = tabs.findIndex((t) => t.id === fromId)
  const to = tabs.findIndex((t) => t.id === toId)
  if (from === -1 || to === -1) return tabs
  const next = tabs.slice()
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

export function activeAfterClose(ids: string[], closedId: string, activeId: string): string | null {
  if (activeId !== closedId) return ids.includes(activeId) ? activeId : (ids[0] ?? null)
  const idx = ids.indexOf(closedId)
  const rest = ids.filter((id) => id !== closedId)
  if (rest.length === 0) return null
  return rest[Math.min(idx, rest.length - 1)]
}

export interface TabListState {
  tabs: TerminalTab[]
  activeId: string | undefined
  editingId: string | undefined
  draft: string
  dragId: string | undefined
  overId: string | undefined
}

export type TabListEvent =
  | { type: "SELECT"; id: string }
  | { type: "CLOSE"; id: string }
  | { type: "MOVE"; delta: 1 | -1 }
  | { type: "FIRST" }
  | { type: "LAST" }
  | { type: "RENAME_START"; id: string }
  | { type: "RENAME_CHANGE"; draft: string }
  | { type: "RENAME_COMMIT" }
  | { type: "RENAME_CANCEL" }
  | { type: "DRAG_START"; id: string }
  | { type: "DRAG_OVER"; id: string }
  | { type: "DROP" }
  | { type: "DRAG_END" }
  | { type: "REORDER_BY"; id: string; delta: 1 | -1 }
  | { type: "SET_TABS"; tabs: TerminalTab[] }

export function reduceTabList(s: TabListState, e: TabListEvent): TabListState {
  const ids = s.tabs.map((t) => t.id)
  switch (e.type) {
    case "SELECT":
      return ids.includes(e.id) && s.activeId !== e.id ? { ...s, activeId: e.id } : s
    case "CLOSE": {
      if (!ids.includes(e.id)) return s
      const tabs = s.tabs.filter((t) => t.id !== e.id)
      const activeId = activeAfterClose(ids, e.id, s.activeId ?? "") ?? undefined
      return { ...s, tabs, activeId, editingId: s.editingId === e.id ? undefined : s.editingId }
    }
    case "MOVE": {
      const i = ids.indexOf(s.activeId ?? "")
      const next = ids[(i + e.delta + ids.length) % ids.length]
      return ids.length === 0 || next === s.activeId ? s : { ...s, activeId: next }
    }
    case "FIRST":
      return ids.length && s.activeId !== ids[0] ? { ...s, activeId: ids[0] } : s
    case "LAST":
      return ids.length && s.activeId !== ids[ids.length - 1] ? { ...s, activeId: ids[ids.length - 1] } : s
    case "RENAME_START": {
      const t = s.tabs.find((x) => x.id === e.id)
      return t ? { ...s, editingId: e.id, draft: t.title } : s
    }
    case "RENAME_CHANGE":
      return s.editingId ? { ...s, draft: e.draft } : s
    case "RENAME_COMMIT": {
      if (!s.editingId) return s
      const title = s.draft.trim()
      const tabs = title ? s.tabs.map((t) => (t.id === s.editingId ? { ...t, title } : t)) : s.tabs
      return { ...s, tabs, editingId: undefined, draft: "" }
    }
    case "RENAME_CANCEL":
      return s.editingId ? { ...s, editingId: undefined, draft: "" } : s
    case "DRAG_START":
      return { ...s, dragId: e.id, overId: undefined }
    case "DRAG_OVER":
      return s.dragId && s.overId !== e.id ? { ...s, overId: e.id } : s
    case "DROP": {
      if (!s.dragId || !s.overId) return { ...s, dragId: undefined, overId: undefined }
      return { ...s, tabs: moveTab(s.tabs, s.dragId, s.overId), dragId: undefined, overId: undefined }
    }
    case "DRAG_END":
      return s.dragId || s.overId ? { ...s, dragId: undefined, overId: undefined } : s
    case "REORDER_BY": {
      const i = ids.indexOf(e.id)
      const j = i + e.delta
      return i < 0 || j < 0 || j >= ids.length ? s : { ...s, tabs: moveTab(s.tabs, e.id, ids[j]) }
    }
    case "SET_TABS": {
      const activeId = e.tabs.some((t) => t.id === s.activeId) ? s.activeId : e.tabs[0]?.id
      return { ...s, tabs: e.tabs, activeId }
    }
  }
}

export interface TabListCallbacks {
  onSelect?(id: string): void
  onClose?(id: string): void
  onNew?(): void
  onRename?(id: string, title: string): void
  onReorder?(tabs: TerminalTab[]): void
  /** Modo controlado: devolve os campos que o pai possui; o estado local volta a eles depois dos callbacks. */
  controlled?(): Partial<Pick<TabListState, "tabs" | "activeId">> | undefined
}

export function createTabList(initial: Partial<TabListState> = {}, cb: TabListCallbacks = {}) {
  const tabs = initial.tabs ?? []
  const machine: ReturnType<typeof createMachine<TabListState, TabListEvent>> = createMachine<TabListState, TabListEvent>({
    initial: { tabs, activeId: initial.activeId ?? tabs[0]?.id, editingId: undefined, draft: "", dragId: undefined, overId: undefined, ...initial },
    reduce: reduceTabList,
    onEvent(e, prev, next) {
      if (e.type === "SELECT" && prev.activeId !== next.activeId && next.activeId) cb.onSelect?.(next.activeId)
      if ((e.type === "MOVE" || e.type === "FIRST" || e.type === "LAST") && prev.activeId !== next.activeId && next.activeId) cb.onSelect?.(next.activeId)
      if (e.type === "CLOSE" && prev !== next) {
        cb.onClose?.(e.id)
        if (prev.activeId !== next.activeId && next.activeId) cb.onSelect?.(next.activeId)
      }
      if (e.type === "RENAME_COMMIT" && prev.editingId) {
        const t = next.tabs.find((x) => x.id === prev.editingId)
        if (t && t.title !== prev.tabs.find((x) => x.id === prev.editingId)?.title) cb.onRename?.(t.id, t.title)
      }
      if ((e.type === "DROP" || e.type === "REORDER_BY") && prev.tabs !== next.tabs) cb.onReorder?.(next.tabs)
      const owned = cb.controlled?.()
      if (owned && e.type !== "SET_TABS") machine.patch(owned)
    },
  })
  return machine
}

export function tabListKeyToEvent(s: TabListState, key: string, mods: { shift?: boolean; ctrl?: boolean; alt?: boolean } = {}, rtl = false): TabListEvent | null {
  if (s.editingId) return null
  const next = rtl ? "ArrowLeft" : "ArrowRight"
  const prev = rtl ? "ArrowRight" : "ArrowLeft"
  const id = s.activeId
  if ((key === next || key === prev) && mods.alt && id) return { type: "REORDER_BY", id, delta: key === next ? 1 : -1 }
  if (key === next) return { type: "MOVE", delta: 1 }
  if (key === prev) return { type: "MOVE", delta: -1 }
  if (key === "Home") return { type: "FIRST" }
  if (key === "End") return { type: "LAST" }
  if (key === "F2" && id) return { type: "RENAME_START", id }
  if ((key === "Delete" || (mods.ctrl && key.toLowerCase() === "w")) && id) return { type: "CLOSE", id }
  return null
}

export type TabListPart = "root" | "list" | "tab" | "close" | "new" | "rename-input"
export function getTabListProps(s: TabListState, part: TabListPart, base: string, id?: string, labels?: Partial<TerminalTabsLabels>): Attrs {
  const t = s.tabs.find((x) => x.id === id)
  const active = id === s.activeId
  switch (part) {
    case "root":
      return { "data-slot": "terminal-tabs" }
    case "list":
      return { "data-part": "list", role: "tablist", "aria-orientation": "horizontal", "aria-label": labels?.tabs }
    case "tab":
      return {
        "data-part": "tab",
        "data-id": id,
        id: `${base}-tab-${id}`,
        role: "tab",
        "aria-selected": String(active),
        tabindex: active ? 0 : -1,
        draggable: s.editingId === id ? undefined : "true",
        "data-state": active ? "active" : "inactive",
        "data-status": t?.status ?? "running",
        "data-dragging": s.dragId === id ? "true" : undefined,
        "data-over": s.overId === id && s.dragId !== id ? "true" : undefined,
      }
    case "close":
      return { "data-part": "close", type: "button", tabindex: -1, "aria-label": labels?.close ? `${labels.close}: ${t?.title ?? ""}` : undefined, "data-id": id }
    case "new":
      return { "data-part": "new", type: "button", "aria-label": labels?.new }
    case "rename-input":
      return { "data-part": "rename-input", type: "text", "aria-label": labels?.rename, value: s.draft }
  }
}

export interface TabListElements {
  list: HTMLElement
  newButton?: HTMLElement | null
  onNew?: () => void
}

/** Liga teclado, clique, duplo clique (renomear) e arrasto. Delegacao por `[data-part]`. */
export function bindTabList(els: TabListElements, machine: ReturnType<typeof createTabList>, rtl = false): () => void {
  const idOf = (t: EventTarget | null) => (t as Element | null)?.closest?.<HTMLElement>("[data-part=tab]")?.dataset.id
  const onKey = (e: KeyboardEvent) => {
    if ((e.target as Element).closest("[data-part=rename-input]")) return
    const ev = tabListKeyToEvent(machine.state, e.key, { shift: e.shiftKey, ctrl: e.ctrlKey || e.metaKey, alt: e.altKey }, rtl)
    if (!ev) return
    e.preventDefault()
    machine.send(ev)
  }
  const onClick = (e: MouseEvent) => {
    const t = e.target as Element
    const close = t.closest<HTMLElement>("[data-part=close]")
    if (close?.dataset.id) return void machine.send({ type: "CLOSE", id: close.dataset.id })
    if (t.closest("[data-part=rename-input]")) return
    const id = idOf(t)
    if (id) machine.send({ type: "SELECT", id })
  }
  const onDbl = (e: MouseEvent) => {
    const id = idOf(e.target)
    if (id) machine.send({ type: "RENAME_START", id })
  }
  const onInput = (e: Event) => {
    const el = e.target as HTMLInputElement
    if (el.matches?.("[data-part=rename-input]")) machine.send({ type: "RENAME_CHANGE", draft: el.value })
  }
  const onRenameKey = (e: KeyboardEvent) => {
    if (!(e.target as Element).matches?.("[data-part=rename-input]")) return
    if (e.key === "Enter") {
      e.preventDefault()
      machine.send({ type: "RENAME_COMMIT" })
    } else if (e.key === "Escape") {
      e.preventDefault()
      e.stopPropagation()
      machine.send({ type: "RENAME_CANCEL" })
    }
  }
  const onFocusOut = (e: FocusEvent) => {
    if ((e.target as Element).matches?.("[data-part=rename-input]")) machine.send({ type: "RENAME_COMMIT" })
  }
  const onDragStart = (e: DragEvent) => {
    const id = idOf(e.target)
    if (!id) return
    machine.send({ type: "DRAG_START", id })
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move"
      e.dataTransfer.setData("text/plain", id)
    }
  }
  const onDragOver = (e: DragEvent) => {
    const id = idOf(e.target)
    if (id && machine.state.dragId) {
      e.preventDefault()
      machine.send({ type: "DRAG_OVER", id })
    }
  }
  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    machine.send({ type: "DROP" })
  }
  const onDragEnd = () => machine.send({ type: "DRAG_END" })
  const onNewClick = () => els.onNew?.()
  const l = els.list
  l.addEventListener("keydown", onKey)
  l.addEventListener("keydown", onRenameKey)
  l.addEventListener("click", onClick)
  l.addEventListener("dblclick", onDbl)
  l.addEventListener("input", onInput)
  l.addEventListener("focusout", onFocusOut)
  l.addEventListener("dragstart", onDragStart)
  l.addEventListener("dragover", onDragOver)
  l.addEventListener("drop", onDrop)
  l.addEventListener("dragend", onDragEnd)
  els.newButton?.addEventListener("click", onNewClick)
  let last = machine.state.activeId
  let lastEditing = machine.state.editingId
  const unsub = machine.subscribe((s) => {
    const within = l.contains(l.ownerDocument.activeElement)
    if (s.activeId !== last) {
      last = s.activeId
      if (within) queueMicrotask(() => l.querySelector<HTMLElement>(`[data-part=tab][data-id="${CSS.escape(s.activeId ?? "")}"]`)?.focus())
    }
    if (s.editingId !== lastEditing) {
      const was = lastEditing
      lastEditing = s.editingId
      if (s.editingId) queueMicrotask(() => {
          const input = l.querySelector<HTMLInputElement>("[data-part=rename-input]")
          input?.focus()
          input?.select()
        })
      else if (was) queueMicrotask(() => l.querySelector<HTMLElement>(`[data-part=tab][data-id="${CSS.escape(was)}"]`)?.focus())
    }
  })
  return () => {
    unsub()
    l.removeEventListener("keydown", onKey)
    l.removeEventListener("keydown", onRenameKey)
    l.removeEventListener("click", onClick)
    l.removeEventListener("dblclick", onDbl)
    l.removeEventListener("input", onInput)
    l.removeEventListener("focusout", onFocusOut)
    l.removeEventListener("dragstart", onDragStart)
    l.removeEventListener("dragover", onDragOver)
    l.removeEventListener("drop", onDrop)
    l.removeEventListener("dragend", onDragEnd)
    els.newButton?.removeEventListener("click", onNewClick)
  }
}
