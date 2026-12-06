// Posicionamento de camadas flutuantes (popover, tooltip, menus): calculo puro + ligacao ao DOM, sem biblioteca.
export type Side = "top" | "right" | "bottom" | "left"
export type Align = "start" | "center" | "end"
export interface Box {
  x: number
  y: number
  width: number
  height: number
}
export interface PositionOptions {
  side?: Side
  align?: Align
  /** Distancia entre ancora e camada, em px. */
  offset?: number
  /** Inverte o lado quando nao cabe. */
  flip?: boolean
  /** Mantem a camada dentro da viewport (a partir de `padding`). */
  shift?: boolean
  padding?: number
}
export interface PositionResult {
  x: number
  y: number
  side: Side
}

const OPPOSITE: Record<Side, Side> = { top: "bottom", bottom: "top", left: "right", right: "left" }

function place(a: Box, f: Box, side: Side, align: Align, offset: number): { x: number; y: number } {
  const horizontal = side === "top" || side === "bottom"
  let x: number
  let y: number
  if (horizontal) {
    y = side === "top" ? a.y - f.height - offset : a.y + a.height + offset
    x = align === "start" ? a.x : align === "end" ? a.x + a.width - f.width : a.x + a.width / 2 - f.width / 2
  } else {
    x = side === "left" ? a.x - f.width - offset : a.x + a.width + offset
    y = align === "start" ? a.y : align === "end" ? a.y + a.height - f.height : a.y + a.height / 2 - f.height / 2
  }
  return { x, y }
}

const fits = (p: { x: number; y: number }, f: Box, v: Box, side: Side) => {
  switch (side) {
    case "top": return p.y >= v.y
    case "bottom": return p.y + f.height <= v.y + v.height
    case "left": return p.x >= v.x
    case "right": return p.x + f.width <= v.x + v.width
  }
}

/** Calcula x/y (coordenadas da viewport) e o lado efetivo. */
export function computePosition(anchor: Box, floating: Box, viewport: Box, o: PositionOptions = {}): PositionResult {
  const { align = "center", offset = 4, flip = true, shift = true, padding = 4 } = o
  let side = o.side ?? "bottom"
  let pos = place(anchor, floating, side, align, offset)
  if (flip && !fits(pos, floating, viewport, side)) {
    const alt = place(anchor, floating, OPPOSITE[side], align, offset)
    if (fits(alt, floating, viewport, OPPOSITE[side])) {
      side = OPPOSITE[side]
      pos = alt
    }
  }
  if (shift) {
    const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(n, Math.max(lo, hi)))
    pos = {
      x: clamp(pos.x, viewport.x + padding, viewport.x + viewport.width - floating.width - padding),
      y: clamp(pos.y, viewport.y + padding, viewport.y + viewport.height - floating.height - padding),
    }
  }
  return { ...pos, side }
}

const box = (r: DOMRect | { left: number; top: number; width: number; height: number }): Box => ({ x: r.left, y: r.top, width: r.width, height: r.height })

/** Posiciona `floating` junto de `anchor` (position: fixed) e reposiciona em scroll/resize. Retorna a limpeza. */
export function autoPosition(anchor: { getBoundingClientRect(): { left: number; top: number; width: number; height: number } }, floating: HTMLElement, o: PositionOptions | (() => PositionOptions) = {}): () => void {
  const win = floating.ownerDocument.defaultView ?? window
  const update = () => {
    const opts = typeof o === "function" ? o() : o
    const vp = { x: 0, y: 0, width: win.innerWidth, height: win.innerHeight }
    const r = computePosition(box(anchor.getBoundingClientRect()), box(floating.getBoundingClientRect()), vp, opts)
    floating.style.position = "fixed"
    floating.style.left = "0px"
    floating.style.top = "0px"
    floating.style.transform = `translate(${Math.round(r.x)}px, ${Math.round(r.y)}px)`
    floating.setAttribute("data-placement", r.side)
  }
  update()
  win.addEventListener("resize", update)
  win.addEventListener("scroll", update, true)
  return () => {
    win.removeEventListener("resize", update)
    win.removeEventListener("scroll", update, true)
  }
}
