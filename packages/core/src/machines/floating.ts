import { createMachine, type Attrs } from "../machine.ts"
import { captureFocus, focusInitial } from "../a11y/focus.ts"
import { autoPosition, type Align, type Side } from "../a11y/position.ts"
import { dismissable } from "../a11y/dismiss.ts"
import { bindMenuKeys, focusFirstItem } from "../a11y/menu.ts"

/** popover: clique, role=dialog. tooltip: hover/foco com atraso, role=tooltip. hover-card: hover/foco, conteudo rico. */
export type FloatingKind = "popover" | "tooltip" | "hover-card" | "menu" | "context-menu"

export interface FloatingState {
  open: boolean
  kind: FloatingKind
  side: Side
  align: Align
  offset: number
  disabled: boolean
  closeOnEscape: boolean
  closeOnOutside: boolean
  /** Atrasos (ms) de abrir/fechar por hover/foco. */
  openDelay: number
  closeDelay: number
}
export type FloatingEvent = { type: "OPEN" } | { type: "CLOSE"; reason?: "escape" | "outside" | "api" | "blur" } | { type: "TOGGLE" }

export function reduceFloating(s: FloatingState, e: FloatingEvent): FloatingState {
  switch (e.type) {
    case "OPEN":
      return s.open || s.disabled ? s : { ...s, open: true }
    case "CLOSE":
      if (!s.open) return s
      if (e.reason === "escape" && !s.closeOnEscape) return s
      if (e.reason === "outside" && !s.closeOnOutside) return s
      return { ...s, open: false }
    case "TOGGLE":
      return s.disabled && !s.open ? s : { ...s, open: !s.open }
  }
}

const DEFAULTS: Record<FloatingKind, Partial<FloatingState>> = {
  popover: { side: "bottom", align: "center", offset: 6, openDelay: 0, closeDelay: 0 },
  tooltip: { side: "top", align: "center", offset: 6, openDelay: 500, closeDelay: 0 },
  "hover-card": { side: "bottom", align: "center", offset: 8, openDelay: 400, closeDelay: 250 },
  menu: { side: "bottom", align: "start", offset: 4, openDelay: 0, closeDelay: 0 },
  "context-menu": { side: "bottom", align: "start", offset: 0, openDelay: 0, closeDelay: 0 },
}

export function createFloating(initial: Partial<FloatingState> = {}, onOpenChange?: (open: boolean) => void) {
  const kind = initial.kind ?? "popover"
  return createMachine<FloatingState, FloatingEvent>({
    initial: { open: false, kind, side: "bottom", align: "center", offset: 6, disabled: false, closeOnEscape: true, closeOnOutside: true, openDelay: 0, closeDelay: 0, ...DEFAULTS[kind], ...initial } as FloatingState,
    reduce: reduceFloating,
    onEvent(_e, prev, next) {
      if (prev.open !== next.open) onOpenChange?.(next.open)
    },
  })
}

export interface FloatingIds {
  content: string
}
export type FloatingPart = "trigger" | "content"

export function getFloatingProps(s: FloatingState, part: FloatingPart, ids: FloatingIds): Attrs {
  const state = s.open ? "open" : "closed"
  if (part === "trigger") {
    if (s.kind === "menu" || s.kind === "context-menu") return { "data-part": "trigger", "aria-haspopup": "menu", "aria-expanded": String(s.open), "aria-controls": ids.content, "data-state": state }
    return s.kind === "popover"
      ? { "data-part": "trigger", "aria-haspopup": "dialog", "aria-expanded": String(s.open), "aria-controls": ids.content, "data-state": state }
      : { "data-part": "trigger", "aria-describedby": s.open ? ids.content : undefined, "data-state": state }
  }
  return {
    "data-part": "content",
    id: ids.content,
    role: s.kind === "popover" ? "dialog" : s.kind === "tooltip" ? "tooltip" : s.kind === "hover-card" ? undefined : "menu",
    "aria-orientation": s.kind === "menu" || s.kind === "context-menu" ? "vertical" : undefined,
    "data-placement": s.side,
    
    tabindex: s.kind === "popover" || s.kind === "menu" || s.kind === "context-menu" ? -1 : undefined,
    hidden: !s.open || undefined,
    "data-state": state,
  }
}

/** Liga comportamento: gatilho por clique ou hover/foco, posicionamento, Escape e clique fora. */
export function bindFloating(els: { trigger: HTMLElement; content: HTMLElement; /** Menus: item ativado (o menu fecha em seguida). */ onSelect?(item: HTMLElement): void }, machine: ReturnType<typeof createFloating>): () => void {
  const { trigger, content } = els
  const isMenu = () => machine.state.kind === "menu" || machine.state.kind === "context-menu"
  let point: { x: number; y: number } | null = null
  const doc = content.ownerDocument
  const timers: { t?: ReturnType<typeof setTimeout> } = {}
  const clear = () => clearTimeout(timers.t)
  const open = (delay: number) => {
    clear()
    delay > 0 ? (timers.t = setTimeout(() => machine.send({ type: "OPEN" }), delay)) : machine.send({ type: "OPEN" })
  }
  const close = (delay: number, reason: "blur" | "api" = "blur") => {
    clear()
    delay > 0 ? (timers.t = setTimeout(() => machine.send({ type: "CLOSE", reason }), delay)) : machine.send({ type: "CLOSE", reason })
  }
  const hoverKind = () => machine.state.kind === "tooltip" || machine.state.kind === "hover-card"
  const onClick = () => {
    if (machine.state.kind === "popover" || machine.state.kind === "menu") machine.send({ type: "TOGGLE" })
  }
  const onContext = (e: MouseEvent) => {
    if (machine.state.kind !== "context-menu") return
    e.preventDefault()
    point = { x: e.clientX, y: e.clientY }
    machine.send({ type: "CLOSE", reason: "api" })
    machine.send({ type: "OPEN" })
  }
  const onTriggerKey = (e: KeyboardEvent) => {
    const k = machine.state.kind
    if (k === "menu" && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault()
      machine.send({ type: "OPEN" })
      queueMicrotask(() => focusFirstItem(content, e.key === "ArrowUp"))
    } else if (k === "context-menu" && (e.key === "ContextMenu" || (e.key === "F10" && e.shiftKey))) {
      e.preventDefault()
      const r = trigger.getBoundingClientRect()
      point = { x: r.left, y: r.top + r.height }
      machine.send({ type: "OPEN" })
    }
  }
  const onEnter = () => hoverKind() && open(machine.state.openDelay)
  const onLeave = () => hoverKind() && close(machine.state.closeDelay)
  const onFocusIn = () => hoverKind() && open(0)
  const onFocusOut = () => hoverKind() && close(0)
  const hoverEvents: [HTMLElement, string, () => void][] = [
    [trigger, "pointerenter", onEnter],
    [trigger, "pointerleave", onLeave],
    [trigger, "focusin", onFocusIn],
    [trigger, "focusout", onFocusOut],
    // O cartao continua aberto enquanto o ponteiro esta sobre ele (ex.: selecionar texto, clicar num link).
    [content, "pointerenter", () => machine.state.kind === "hover-card" && clear()],
    [content, "pointerleave", onLeave],
  ]
  trigger.addEventListener("click", onClick)
  trigger.addEventListener("contextmenu", onContext)
  trigger.addEventListener("keydown", onTriggerKey)
  for (const [el, ev, fn] of hoverEvents) el.addEventListener(ev, fn)

  let release: (() => void)[] = []
  const teardown = () => {
    release.reverse().forEach((fn) => fn())
    release = []
  }
  const apply = (isOpen: boolean) => {
    teardown()
    if (!isOpen) return
    const s = machine.state
    const anchor = s.kind === "context-menu" && point ? { getBoundingClientRect: () => ({ left: point!.x, top: point!.y, width: 0, height: 0 }) } : trigger
    release.push(autoPosition(anchor, content, () => ({ side: machine.state.side, align: machine.state.align, offset: machine.state.offset })))
    release.push(dismissable({ inside: [content, trigger], escape: s.closeOnEscape, outside: !hoverKind() && s.closeOnOutside, onDismiss: (reason) => machine.send({ type: "CLOSE", reason }) }))
    if (isMenu()) {
      release.push(captureFocus(doc))
      release.push(bindMenuKeys(content, { onSelect: (item) => {
        els.onSelect?.(item)
        machine.send({ type: "CLOSE", reason: "api" })
      }, onClose: () => machine.send({ type: "CLOSE", reason: "blur" }) }))
      const tryItem = (left: number) => {
        if (!machine.state.open) return
        if (content.hidden && left > 0) return void setTimeout(() => tryItem(left - 1), 0)
        focusFirstItem(content)
        if (!content.contains(doc.activeElement)) content.focus()
      }
      queueMicrotask(() => tryItem(10))
    } else if (s.kind === "popover") {
      release.push(captureFocus(doc))
      const tryFocus = (left: number) => {
        if (!machine.state.open) return
        if (content.hidden && left > 0) return void setTimeout(() => tryFocus(left - 1), 0)
        focusInitial(content)
      }
      queueMicrotask(() => tryFocus(10))
    }
  }
  let was = false
  const unsub = machine.subscribe((s) => {
    if (s.open !== was) {
      was = s.open
      apply(s.open)
    }
  })
  if (machine.state.open) {
    was = true
    apply(true)
  }
  return () => {
    unsub()
    clear()
    teardown()
    trigger.removeEventListener("click", onClick)
    trigger.removeEventListener("contextmenu", onContext)
    trigger.removeEventListener("keydown", onTriggerKey)
    for (const [el, ev, fn] of hoverEvents) el.removeEventListener(ev, fn)
  }
}
