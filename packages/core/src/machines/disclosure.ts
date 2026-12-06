import { createMachine, type Attrs } from "../machine.ts"

export type DisclosureType = "single" | "multiple"
export type DisclosureSlot = "accordion" | "collapsible"

export interface DisclosureState {
  /** Valores dos itens abertos. */
  open: string[]
  type: DisclosureType
  /** type=single: permite fechar o item aberto. */
  collapsible: boolean
  disabled: boolean
}
export type DisclosureEvent = { type: "TOGGLE"; value: string } | { type: "SET"; open: string[] }

export function reduceDisclosure(s: DisclosureState, e: DisclosureEvent): DisclosureState {
  if (s.disabled) return s
  switch (e.type) {
    case "TOGGLE": {
      const isOpen = s.open.includes(e.value)
      if (isOpen) return s.type === "single" && !s.collapsible ? s : { ...s, open: s.open.filter((v) => v !== e.value) }
      return { ...s, open: s.type === "single" ? [e.value] : [...s.open, e.value] }
    }
    case "SET":
      return { ...s, open: s.type === "single" ? e.open.slice(0, 1) : e.open }
  }
}

export function createDisclosure(initial: Partial<DisclosureState> = {}, onOpenChange?: (open: string[]) => void) {
  return createMachine<DisclosureState, DisclosureEvent>({
    initial: { open: [], type: "multiple", collapsible: true, disabled: false, ...initial },
    reduce: reduceDisclosure,
    onEvent(e, prev, next) {
      if (e.type === "TOGGLE" && next.open !== prev.open) onOpenChange?.(next.open)
    },
  })
}

const st = (s: DisclosureState, v: string) => (s.open.includes(v) ? "open" : "closed")

export function getDisclosureRootProps(slot: DisclosureSlot, s: DisclosureState): Attrs {
  return slot === "accordion"
    ? { "data-slot": "accordion", "data-orientation": "vertical", "data-type": s.type, "data-disabled": s.disabled ? "" : undefined }
    : { "data-slot": "collapsible", "data-state": st(s, "root"), "data-disabled": s.disabled ? "" : undefined }
}
export function getAccordionItemProps(s: DisclosureState, value: string): Attrs {
  return { "data-slot": "accordion-item", "data-state": st(s, value) }
}
export function getDisclosureTriggerProps(slot: DisclosureSlot, s: DisclosureState, value: string, base: string): Attrs {
  return {
    "data-slot": `${slot}-trigger`,
    type: "button",
    id: `${base}-trigger-${value}`,
    "aria-expanded": String(s.open.includes(value)),
    "aria-controls": `${base}-content-${value}`,
    "data-state": st(s, value),
    disabled: s.disabled || undefined,
  }
}
export function getDisclosureContentProps(slot: DisclosureSlot, s: DisclosureState, value: string, base: string): Attrs {
  return {
    "data-slot": `${slot}-content`,
    id: `${base}-content-${value}`,
    role: slot === "accordion" ? "region" : undefined,
    "aria-labelledby": slot === "accordion" ? `${base}-trigger-${value}` : undefined,
    "data-state": st(s, value),
    hidden: !s.open.includes(value) || undefined,
  }
}

/** Setas, Home e End movem o foco entre os gatilhos habilitados (padrao WAI-ARIA do accordion). */
export function bindDisclosureKeys(root: HTMLElement): () => void {
  const onKey = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement
    if (!t.matches?.("[data-slot$=\"-trigger\"]")) return
    const list = Array.from(root.querySelectorAll<HTMLButtonElement>("button[data-slot$=\"-trigger\"]")).filter((b) => !b.disabled)
    const i = list.indexOf(t as HTMLButtonElement)
    if (i < 0) return
    const next = e.key === "ArrowDown" ? (i + 1) % list.length : e.key === "ArrowUp" ? (i - 1 + list.length) % list.length : e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : -1
    if (next < 0) return
    e.preventDefault()
    list[next]!.focus()
  }
  root.addEventListener("keydown", onKey)
  return () => root.removeEventListener("keydown", onKey)
}
