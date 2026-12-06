import { createMachine, type Attrs } from "../machine.ts"

export interface ResizableState {
  /** Percentual de cada painel (soma 100). */
  sizes: number[]
  orientation: "horizontal" | "vertical"
  /** Minimo por painel (percentual). */
  min: number
  /** Passo do teclado (percentual). */
  step: number
}
export type ResizableEvent = { type: "RESIZE"; handle: number; delta: number } | { type: "SET"; sizes: number[] } | { type: "TO_START"; handle: number } | { type: "TO_END"; handle: number }

const round = (n: number) => Math.round(n * 100) / 100

/** Move `delta` (percentual) entre o painel `handle` e o seguinte, respeitando o minimo dos dois. */
export function resizeBy(sizes: number[], handle: number, delta: number, min: number): number[] {
  const a = sizes[handle]
  const b = sizes[handle + 1]
  if (a === undefined || b === undefined) return sizes
  const total = a + b
  const na = Math.min(total - min, Math.max(min, a + delta))
  if (na === a) return sizes
  const next = sizes.slice()
  next[handle] = round(na)
  next[handle + 1] = round(total - na)
  return next
}
export const equalSizes = (n: number) => Array.from({ length: n }, () => round(100 / n))

export function reduceResizable(s: ResizableState, e: ResizableEvent): ResizableState {
  switch (e.type) {
    case "RESIZE": {
      const sizes = resizeBy(s.sizes, e.handle, e.delta, s.min)
      return sizes === s.sizes ? s : { ...s, sizes }
    }
    case "TO_START": {
      const sizes = resizeBy(s.sizes, e.handle, -100, s.min)
      return sizes === s.sizes ? s : { ...s, sizes }
    }
    case "TO_END": {
      const sizes = resizeBy(s.sizes, e.handle, 100, s.min)
      return sizes === s.sizes ? s : { ...s, sizes }
    }
    case "SET":
      return { ...s, sizes: e.sizes }
  }
}

export function createResizable(initial: Partial<ResizableState> & { panels?: number } = {}, onSizesChange?: (sizes: number[]) => void) {
  const { panels = 2, ...rest } = initial
  return createMachine<ResizableState, ResizableEvent>({
    initial: { sizes: equalSizes(panels), orientation: "horizontal", min: 10, step: 5, ...rest },
    reduce: reduceResizable,
    onEvent(_e, prev, next) {
      if (prev.sizes !== next.sizes) onSizesChange?.(next.sizes)
    },
  })
}

export function getResizableGroupProps(s: ResizableState): Attrs {
  return { "data-slot": "resizable-panel-group", "data-orientation": s.orientation }
}
export function getResizablePanelProps(s: ResizableState, index: number, id: string): Attrs {
  return { "data-part": "panel", id, "data-index": index }
}
/** Estilo do painel (cresce proporcionalmente ao tamanho). */
export function getResizablePanelStyle(s: ResizableState, index: number): Record<string, string | number> {
  return { flexGrow: s.sizes[index] ?? 0, flexShrink: 1, flexBasis: "0px", overflow: "hidden" }
}
export function getResizableHandleProps(s: ResizableState, handle: number, panelId: string): Attrs {
  return {
    "data-part": "handle",
    role: "separator",
    tabindex: 0,
    "data-index": handle,
    // O separador e perpendicular ao layout: paineis lado a lado -> separador vertical.
    "aria-orientation": s.orientation === "horizontal" ? "vertical" : "horizontal",
    "aria-controls": panelId,
    "aria-valuenow": Math.round(s.sizes[handle] ?? 0),
    "aria-valuemin": s.min,
    "aria-valuemax": Math.round((s.sizes[handle] ?? 0) + (s.sizes[handle + 1] ?? 0) - s.min),
  }
}

/** Arrastar (pointer) e teclado (setas, Home/End) nos separadores `[data-part=handle]`. */
export function bindResizable(group: HTMLElement, machine: ReturnType<typeof createResizable>): () => void {
  const horizontal = () => machine.state.orientation === "horizontal"
  const handleOf = (t: EventTarget | null) => (t as Element | null)?.closest?.<HTMLElement>("[data-part=handle]") ?? null
  const idx = (h: HTMLElement) => Number(h.getAttribute("data-index"))
  let drag: { handle: number; start: number; sizes: number[]; extent: number } | null = null
  const pos = (e: PointerEvent) => (horizontal() ? e.clientX : e.clientY)
  const onDown = (e: PointerEvent) => {
    const h = handleOf(e.target)
    if (!h || !group.contains(h)) return
    const r = group.getBoundingClientRect()
    drag = { handle: idx(h), start: pos(e), sizes: machine.state.sizes, extent: (horizontal() ? r.width : r.height) || 1 }
    h.setPointerCapture?.(e.pointerId)
    e.preventDefault()
  }
  const onMove = (e: PointerEvent) => {
    if (!drag) return
    const delta = ((pos(e) - drag.start) / drag.extent) * 100
    machine.send({ type: "SET", sizes: drag.sizes })
    machine.send({ type: "RESIZE", handle: drag.handle, delta })
  }
  const onUp = () => {
    drag = null
  }
  const onKey = (e: KeyboardEvent) => {
    const h = handleOf(e.target)
    if (!h || h !== e.target) return
    const i = idx(h)
    const { step } = machine.state
    const fwd = horizontal() ? "ArrowRight" : "ArrowDown"
    const back = horizontal() ? "ArrowLeft" : "ArrowUp"
    const go = (ev: ResizableEvent) => (e.preventDefault(), machine.send(ev))
    if (e.key === fwd) go({ type: "RESIZE", handle: i, delta: step })
    else if (e.key === back) go({ type: "RESIZE", handle: i, delta: -step })
    else if (e.key === "Home") go({ type: "TO_START", handle: i })
    else if (e.key === "End") go({ type: "TO_END", handle: i })
  }
  group.addEventListener("pointerdown", onDown)
  group.addEventListener("pointermove", onMove)
  group.addEventListener("pointerup", onUp)
  group.addEventListener("pointercancel", onUp)
  group.addEventListener("keydown", onKey)
  return () => {
    group.removeEventListener("pointerdown", onDown)
    group.removeEventListener("pointermove", onMove)
    group.removeEventListener("pointerup", onUp)
    group.removeEventListener("pointercancel", onUp)
    group.removeEventListener("keydown", onKey)
  }
}
