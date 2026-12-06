import { createMachine, type Attrs } from "../machine.ts"

export type ChoiceKind = "radio-group" | "toggle-group"

export interface ChoiceState {
  kind: ChoiceKind
  value: string[]
  /** radio-group e sempre single. */
  type: "single" | "multiple"
  disabled: boolean
  orientation: "horizontal" | "vertical"
}
export type ChoiceEvent = { type: "SELECT"; value: string } | { type: "SET"; value: string[] }

export function reduceChoice(s: ChoiceState, e: ChoiceEvent): ChoiceState {
  if (s.disabled) return s
  switch (e.type) {
    case "SELECT": {
      const on = s.value.includes(e.value)
      if (s.kind === "radio-group") return on ? s : { ...s, value: [e.value] }
      if (s.type === "single") return { ...s, value: on ? [] : [e.value] }
      return { ...s, value: on ? s.value.filter((v) => v !== e.value) : [...s.value, e.value] }
    }
    case "SET":
      return { ...s, value: s.kind === "radio-group" || s.type === "single" ? e.value.slice(0, 1) : e.value }
  }
}

export function createChoice(kind: ChoiceKind, initial: Partial<ChoiceState> = {}, onChange?: (value: string[]) => void) {
  return createMachine<ChoiceState, ChoiceEvent>({
    initial: { kind, value: [], type: kind === "radio-group" ? "single" : "multiple", disabled: false, orientation: "horizontal", ...initial, ...(kind === "radio-group" ? { type: "single" as const } : {}) },
    reduce: reduceChoice,
    onEvent(e, prev, next) {
      if (e.type === "SELECT" && next.value !== prev.value) onChange?.(next.value)
    },
  })
}

export function getChoiceRootProps(s: ChoiceState): Attrs {
  return {
    "data-slot": s.kind,
    role: s.kind === "radio-group" ? "radiogroup" : "group",
    "aria-orientation": s.kind === "radio-group" ? s.orientation : undefined,
    "aria-disabled": s.disabled ? "true" : undefined,
    "data-orientation": s.orientation,
    "data-type": s.kind === "toggle-group" ? s.type : undefined,
  }
}

export function getChoiceItemProps(s: ChoiceState, value: string, o: { disabled?: boolean } = {}): Attrs {
  const on = s.value.includes(value)
  const off = s.disabled || o.disabled
  return s.kind === "radio-group"
    ? { "data-slot": "radio-group-item", type: "button", role: "radio", "aria-checked": String(on), "data-state": on ? "checked" : "unchecked", "data-value": value, disabled: off || undefined }
    : { "data-slot": "toggle-group-item", type: "button", "aria-pressed": String(on), "data-state": on ? "on" : "off", "data-value": value, disabled: off || undefined }
}

const ITEM = (kind: ChoiceKind) => `button[data-slot="${kind}-item"]`
const isOn = (b: Element) => b.getAttribute("data-state") === "checked" || b.getAttribute("data-state") === "on"

/** Roving tabindex: radio -> o marcado (ou o primeiro); toggle-group -> o primeiro pressionado (ou o primeiro). */
export function syncChoiceRoving(root: HTMLElement, kind: ChoiceKind): void {
  const items = Array.from(root.querySelectorAll<HTMLButtonElement>(ITEM(kind))).filter((b) => !b.disabled)
  const target = items.find(isOn) ?? items[0]
  for (const b of root.querySelectorAll<HTMLButtonElement>(ITEM(kind))) b.tabIndex = b === target ? 0 : -1
}

/** Setas movem o foco (radio-group tambem marca, como o radio nativo); Home e End vao as pontas. */
export function bindChoice(root: HTMLElement, kind: ChoiceKind): () => void {
  const onKey = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement
    if (!t.matches?.(ITEM(kind))) return
    const items = Array.from(root.querySelectorAll<HTMLButtonElement>(ITEM(kind))).filter((b) => !b.disabled)
    const i = items.indexOf(t as HTMLButtonElement)
    if (i < 0) return
    const vertical = root.getAttribute("data-orientation") === "vertical"
    const rtl = getComputedStyle(root).direction === "rtl"
    const prev = vertical ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft"
    const next = vertical ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight"
    const alt = kind === "radio-group" ? { prev: "ArrowUp", next: "ArrowDown" } : { prev: "", next: "" }
    let to = -1
    if (e.key === next || e.key === alt.next) to = (i + 1) % items.length
    else if (e.key === prev || e.key === alt.prev) to = (i - 1 + items.length) % items.length
    else if (e.key === "Home") to = 0
    else if (e.key === "End") to = items.length - 1
    if (to < 0) return
    e.preventDefault()
    const target = items[to]!
    target.focus()
    if (kind === "radio-group") target.click()
  }
  root.addEventListener("keydown", onKey)
  return () => root.removeEventListener("keydown", onKey)
}
