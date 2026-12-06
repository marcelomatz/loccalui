import { createMachine, type Attrs } from "../machine.ts"
import type { SelectLabels } from "../labels.ts"

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectState {
  open: boolean
  value: string | undefined
  /** Indice destacado na lista (navegacao por teclado). -1 = nenhum. */
  active: number
  options: SelectOption[]
  disabled: boolean
  query: string
  queryAt: number
}

export type SelectEvent =
  | { type: "OPEN"; edge?: "first" | "last" }
  | { type: "CLOSE" }
  | { type: "TOGGLE" }
  | { type: "SELECT"; value: string }
  | { type: "MOVE"; delta: 1 | -1 }
  | { type: "FIRST" }
  | { type: "LAST" }
  | { type: "HIGHLIGHT"; index: number }
  | { type: "TYPE"; char: string; now: number }
  | { type: "COMMIT" }
  | { type: "SET_OPTIONS"; options: SelectOption[] }

export const TYPEAHEAD_RESET_MS = 700

const enabled = (o: SelectOption) => !o.disabled

function nextEnabled(options: SelectOption[], from: number, delta: 1 | -1): number {
  const n = options.length
  for (let step = 1; step <= n; step++) {
    const i = from + delta * step
    if (i < 0 || i >= n) return from < 0 && delta === 1 ? firstEnabled(options) : from
    if (enabled(options[i])) return i
  }
  return from
}
const firstEnabled = (o: SelectOption[]) => o.findIndex(enabled)
const lastEnabled = (o: SelectOption[]) => {
  for (let i = o.length - 1; i >= 0; i--) if (enabled(o[i])) return i
  return -1
}

export function reduceSelect(s: SelectState, e: SelectEvent): SelectState {
  switch (e.type) {
    case "OPEN": {
      if (s.disabled || s.open) return s
      const sel = s.options.findIndex((o) => o.value === s.value && enabled(o))
      const active = e.edge === "first" ? firstEnabled(s.options) : e.edge === "last" ? lastEnabled(s.options) : sel >= 0 ? sel : firstEnabled(s.options)
      return { ...s, open: true, active }
    }
    case "CLOSE":
      return s.open ? { ...s, open: false, active: -1, query: "" } : s
    case "TOGGLE":
      return reduceSelect(s, { type: s.open ? "CLOSE" : "OPEN" })
    case "SELECT": {
      const opt = s.options.find((o) => o.value === e.value)
      if (!opt || opt.disabled || s.disabled) return s
      return { ...s, value: opt.value, open: false, active: -1, query: "" }
    }
    case "COMMIT":
      return s.open && s.active >= 0 ? reduceSelect(s, { type: "SELECT", value: s.options[s.active].value }) : s
    case "MOVE": {
      if (!s.open) return reduceSelect(s, { type: "OPEN" })
      const active = nextEnabled(s.options, s.active, e.delta)
      return active === s.active ? s : { ...s, active }
    }
    case "FIRST":
      return s.open ? { ...s, active: firstEnabled(s.options) } : reduceSelect(s, { type: "OPEN", edge: "first" })
    case "LAST":
      return s.open ? { ...s, active: lastEnabled(s.options) } : reduceSelect(s, { type: "OPEN", edge: "last" })
    case "HIGHLIGHT":
      return s.active === e.index || !s.options[e.index] || s.options[e.index].disabled ? s : { ...s, active: e.index }
    case "TYPE": {
      const reset = e.now - s.queryAt > TYPEAHEAD_RESET_MS
      const query = (reset ? "" : s.query) + e.char.toLowerCase()
      // Letra repetida percorre os itens que comecam com ela; senao busca o prefixo inteiro.
      const same = query.length > 1 && [...query].every((c) => c === query[0])
      const needle = same ? query[0] : query
      const start = s.active >= 0 ? s.active : -1
      const n = s.options.length
      let found = -1
      for (let step = same ? 1 : 0; step <= n; step++) {
        const i = (start + step + n) % n
        const o = s.options[i]
        if (o && enabled(o) && o.label.toLowerCase().startsWith(needle)) {
          found = i
          break
        }
      }
      const base = { ...s, query, queryAt: e.now }
      if (found < 0) return base
      return s.open ? { ...base, active: found } : { ...base, value: s.options[found].value }
    }
    case "SET_OPTIONS": {
      const hasValue = s.value === undefined || e.options.some((o) => o.value === s.value)
      return { ...s, options: e.options, value: hasValue ? s.value : undefined, active: -1 }
    }
  }
}

export function createSelect(initial: Partial<SelectState> = {}, onValueChange?: (value: string) => void, onOpenChange?: (open: boolean) => void) {
  return createMachine<SelectState, SelectEvent>({
    initial: { open: false, value: undefined, active: -1, options: [], disabled: false, query: "", queryAt: 0, ...initial },
    reduce: reduceSelect,
    onEvent(_e, prev, next) {
      if (prev.value !== next.value && next.value !== undefined) onValueChange?.(next.value)
      if (prev.open !== next.open) onOpenChange?.(next.open)
    },
  })
}

/** Traduz uma tecla em evento. Devolve null quando a tecla nao e do select (nao chamar preventDefault). */
export function selectKeyToEvent(s: SelectState, key: string, mods: { alt?: boolean; ctrl?: boolean; meta?: boolean } = {}, now = 0): SelectEvent | null {
  if (mods.ctrl || mods.meta) return null
  switch (key) {
    case "ArrowDown":
      return mods.alt && !s.open ? { type: "OPEN" } : { type: "MOVE", delta: 1 }
    case "ArrowUp":
      return { type: "MOVE", delta: -1 }
    case "Home":
      return { type: "FIRST" }
    case "End":
      return { type: "LAST" }
    case "Enter":
    case " ":
      return s.open ? (s.active >= 0 ? { type: "COMMIT" } : { type: "CLOSE" }) : { type: "OPEN" }
    case "Escape":
      return s.open ? { type: "CLOSE" } : null
    case "Tab":
      return s.open ? { type: "CLOSE" } : null
    default:
      return key.length === 1 && key !== " " ? { type: "TYPE", char: key, now } : null
  }
}

export type SelectPart = "root" | "trigger" | "value" | "listbox" | "option" | "input"
export interface SelectIds {
  trigger: string
  listbox: string
  /** Prefixo dos ids das opcoes: `${option}-${index}`. */
  option: string
}

export const optionId = (ids: SelectIds, index: number) => `${ids.option}-${index}`

export function getSelectProps(s: SelectState, part: SelectPart, ids: SelectIds, extra: { index?: number; name?: string; labels?: Partial<SelectLabels>; placeholder?: string } = {}): Attrs {
  const state = s.open ? "open" : "closed"
  switch (part) {
    case "root":
      return { "data-slot": "select", "data-state": state, "data-disabled": s.disabled ? "true" : undefined }
    case "trigger":
      return {
        "data-part": "trigger",
        id: ids.trigger,
        type: "button",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": String(s.open),
        "aria-controls": ids.listbox,
        "aria-activedescendant": s.open && s.active >= 0 ? optionId(ids, s.active) : undefined,
        disabled: s.disabled || undefined,
        "data-state": state,
        "data-placeholder": s.value === undefined ? "true" : undefined,
      }
    case "value":
      return { "data-part": "value" }
    case "listbox":
      return { "data-part": "listbox", id: ids.listbox, role: "listbox", tabindex: -1, hidden: !s.open || undefined, "data-state": state, "aria-labelledby": ids.trigger }
    case "option": {
      const i = extra.index ?? 0
      const o = s.options[i]
      return {
        "data-part": "option",
        id: optionId(ids, i),
        role: "option",
        "aria-selected": String(o?.value === s.value),
        "aria-disabled": o?.disabled ? "true" : undefined,
        "data-highlighted": s.active === i ? "true" : undefined,
        "data-state": o?.value === s.value ? "checked" : "unchecked",
        "data-value": o?.value,
      }
    }
    case "input":
      return { type: "hidden", name: extra.name, value: s.value ?? "", disabled: s.disabled || undefined }
  }
}

export function selectedLabel(s: SelectState): string | undefined {
  return s.options.find((o) => o.value === s.value)?.label
}

export interface SelectElements {
  trigger: HTMLElement
  listbox: HTMLElement
}

/** Liga teclado, clique, hover e clique fora. Opcoes sao encontradas por `[data-part=option]` no momento do evento. */
export function bindSelect(els: SelectElements, machine: ReturnType<typeof createSelect>, now: () => number = () => Date.now()): () => void {
  const doc = els.trigger.ownerDocument
  const onKey = (e: KeyboardEvent) => {
    const ev = selectKeyToEvent(machine.state, e.key, { alt: e.altKey, ctrl: e.ctrlKey, meta: e.metaKey }, now())
    if (!ev) return
    if (ev.type !== "TYPE" && !(ev.type === "CLOSE" && e.key === "Tab")) e.preventDefault()
    machine.send(ev)
  }
  const onTrigger = () => machine.send({ type: "TOGGLE" })
  const optionIndex = (target: EventTarget | null) => {
    const opt = (target as Element | null)?.closest?.("[data-part=option]")
    if (!opt || !els.listbox.contains(opt)) return -1
    return Array.from(els.listbox.querySelectorAll("[data-part=option]")).indexOf(opt)
  }
  const onListClick = (e: MouseEvent) => {
    const i = optionIndex(e.target)
    if (i >= 0) machine.send({ type: "SELECT", value: machine.state.options[i].value })
  }
  const onListMove = (e: MouseEvent) => {
    const i = optionIndex(e.target)
    if (i >= 0) machine.send({ type: "HIGHLIGHT", index: i })
  }
  const onDocDown = (e: MouseEvent) => {
    if (!machine.state.open) return
    const t = e.target as Node
    if (!els.trigger.contains(t) && !els.listbox.contains(t)) machine.send({ type: "CLOSE" })
  }
  els.trigger.addEventListener("keydown", onKey)
  els.listbox.addEventListener("keydown", onKey)
  els.trigger.addEventListener("click", onTrigger)
  els.listbox.addEventListener("click", onListClick)
  els.listbox.addEventListener("mousemove", onListMove)
  doc.addEventListener("mousedown", onDocDown)
  // Ao fechar via teclado/selecao o foco volta ao gatilho.
  let wasOpen = machine.state.open
  const unsub = machine.subscribe((s) => {
    if (wasOpen && !s.open && els.listbox.contains(doc.activeElement)) els.trigger.focus()
    wasOpen = s.open
  })
  return () => {
    unsub()
    els.trigger.removeEventListener("keydown", onKey)
    els.listbox.removeEventListener("keydown", onKey)
    els.trigger.removeEventListener("click", onTrigger)
    els.listbox.removeEventListener("click", onListClick)
    els.listbox.removeEventListener("mousemove", onListMove)
    doc.removeEventListener("mousedown", onDocDown)
  }
}
