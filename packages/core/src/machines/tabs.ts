import { createMachine, type Attrs } from "../machine.ts"

export interface TabItem {
  value: string
  disabled?: boolean
}
export type TabsOrientation = "horizontal" | "vertical"
export type TabsActivation = "automatic" | "manual"

export interface TabsState {
  value: string | undefined
  /** Aba com foco (roving tabindex). */
  focused: string | undefined
  tabs: TabItem[]
  orientation: TabsOrientation
  activation: TabsActivation
}
export type TabsEvent =
  | { type: "SELECT"; value: string }
  | { type: "FOCUS"; value: string }
  | { type: "MOVE"; delta: 1 | -1 }
  | { type: "FIRST" }
  | { type: "LAST" }
  | { type: "ACTIVATE" }
  | { type: "SET_TABS"; tabs: TabItem[] }

const ok = (t?: TabItem) => !!t && !t.disabled

function step(tabs: TabItem[], from: string | undefined, delta: 1 | -1): string | undefined {
  const n = tabs.length
  const start = tabs.findIndex((t) => t.value === from)
  for (let i = 1; i <= n; i++) {
    const t = tabs[(start + delta * i + n * 2) % n]
    if (ok(t)) return t.value
  }
  return from
}

function focusTo(s: TabsState, value: string | undefined): TabsState {
  if (value === undefined || value === s.focused && (s.activation === "manual" || value === s.value)) return s
  return s.activation === "automatic" ? { ...s, focused: value, value } : { ...s, focused: value }
}

export function reduceTabs(s: TabsState, e: TabsEvent): TabsState {
  switch (e.type) {
    case "SELECT": {
      const t = s.tabs.find((x) => x.value === e.value)
      return ok(t) && (s.value !== e.value || s.focused !== e.value) ? { ...s, value: e.value, focused: e.value } : s
    }
    case "FOCUS":
      return ok(s.tabs.find((x) => x.value === e.value)) && s.focused !== e.value ? { ...s, focused: e.value } : s
    case "MOVE":
      return focusTo(s, step(s.tabs, s.focused ?? s.value, e.delta))
    case "FIRST":
      return focusTo(s, s.tabs.find(ok)?.value)
    case "LAST":
      return focusTo(s, [...s.tabs].reverse().find(ok)?.value)
    case "ACTIVATE":
      return s.focused !== undefined && s.focused !== s.value ? { ...s, value: s.focused } : s
    case "SET_TABS": {
      const value = e.tabs.some((t) => t.value === s.value && ok(t)) ? s.value : e.tabs.find(ok)?.value
      return { ...s, tabs: e.tabs, value, focused: value }
    }
  }
}

export function createTabs(initial: Partial<TabsState> = {}, onValueChange?: (value: string) => void) {
  const tabs = initial.tabs ?? []
  const value = initial.value ?? tabs.find(ok)?.value
  return createMachine<TabsState, TabsEvent>({
    initial: { tabs, orientation: "horizontal", activation: "automatic", ...initial, value, focused: initial.focused ?? value },
    reduce: reduceTabs,
    onEvent(_e, prev, next) {
      if (prev.value !== next.value && next.value !== undefined) onValueChange?.(next.value)
    },
  })
}

export function tabsKeyToEvent(s: TabsState, key: string, rtl = false): TabsEvent | null {
  const horizontal = s.orientation === "horizontal"
  const nextKey = horizontal ? (rtl ? "ArrowLeft" : "ArrowRight") : "ArrowDown"
  const prevKey = horizontal ? (rtl ? "ArrowRight" : "ArrowLeft") : "ArrowUp"
  if (key === nextKey) return { type: "MOVE", delta: 1 }
  if (key === prevKey) return { type: "MOVE", delta: -1 }
  if (key === "Home") return { type: "FIRST" }
  if (key === "End") return { type: "LAST" }
  if (key === "Enter" || key === " ") return { type: "ACTIVATE" }
  return null
}

export const tabId = (base: string, value: string) => `${base}-tab-${value}`
export const panelId = (base: string, value: string) => `${base}-panel-${value}`

export function getTabsProps(s: TabsState, part: "root" | "list" | "tab" | "panel", base: string, value?: string, ariaLabel?: string): Attrs {
  switch (part) {
    case "root":
      return { "data-slot": "tabs", "data-orientation": s.orientation }
    case "list":
      return { "data-part": "list", role: "tablist", "aria-orientation": s.orientation, "aria-label": ariaLabel, "data-orientation": s.orientation }
    case "tab": {
      const t = s.tabs.find((x) => x.value === value)
      const selected = value === s.value
      return {
        "data-part": "tab",
        "data-value": value,
        id: tabId(base, value ?? ""),
        role: "tab",
        type: "button",
        "aria-selected": String(selected),
        "aria-controls": panelId(base, value ?? ""),
        tabindex: s.focused === value ? 0 : -1,
        disabled: t?.disabled || undefined,
        "data-state": selected ? "active" : "inactive",
      }
    }
    case "panel": {
      const selected = value === s.value
      return {
        "data-part": "panel",
        "data-value": value,
        id: panelId(base, value ?? ""),
        role: "tabpanel",
        "aria-labelledby": tabId(base, value ?? ""),
        tabindex: 0,
        hidden: !selected || undefined,
        "data-state": selected ? "active" : "inactive",
      }
    }
  }
}

/** Liga teclado e clique na lista. Usa `[data-part=tab]` para localizar o botao e mover o foco. */
export function bindTabs(list: HTMLElement, machine: ReturnType<typeof createTabs>, rtl = false): () => void {
  const tabEls = () => Array.from(list.querySelectorAll<HTMLElement>("[data-part=tab]"))
  const onKey = (e: KeyboardEvent) => {
    const ev = tabsKeyToEvent(machine.state, e.key, rtl)
    if (!ev) return
    e.preventDefault()
    machine.send(ev)
  }
  const onClick = (e: MouseEvent) => {
    const el = (e.target as Element).closest<HTMLElement>("[data-part=tab]")
    if (el && list.contains(el) && el.dataset.value !== undefined) machine.send({ type: "SELECT", value: el.dataset.value })
  }
  list.addEventListener("keydown", onKey)
  list.addEventListener("click", onClick)
  let last = machine.state.focused
  const unsub = machine.subscribe((s) => {
    if (s.focused !== last) {
      last = s.focused
      // Foco real so se o usuario ja estava dentro da lista (nao rouba foco ao trocar por prop).
      if (list.contains(list.ownerDocument.activeElement)) queueMicrotask(() => tabEls().find((t) => t.dataset.value === s.focused)?.focus())
    }
  })
  return () => {
    unsub()
    list.removeEventListener("keydown", onKey)
    list.removeEventListener("click", onClick)
  }
}
