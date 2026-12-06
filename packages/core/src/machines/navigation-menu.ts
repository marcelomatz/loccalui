import { createMachine, type Attrs } from "../machine.ts"

export interface NavLink {
  label: string
  href: string
  description?: string
  active?: boolean
}
export interface NavMenuItem {
  id: string
  label: string
  /** Item simples (link direto). Sem `links` e sem `href`, o item e apenas um rotulo. */
  href?: string
  active?: boolean
  /** Links do painel aberto pelo gatilho. */
  links?: NavLink[]
  /** Titulo opcional do painel. */
  title?: string
}
export interface NavigationMenuState {
  items: NavMenuItem[]
  /** Id do gatilho com painel aberto. */
  open: string | null
  /** Id do item que recebe Tab (roving). */
  active: string | null
}
export type NavigationMenuEvent =
  | { type: "SET_ITEMS"; items: NavMenuItem[] }
  | { type: "OPEN"; id: string }
  | { type: "CLOSE" }
  | { type: "TOGGLE"; id: string }
  | { type: "ROVE"; to: "next" | "prev" | "first" | "last" }
  | { type: "SET_ACTIVE"; id: string }

export const hasPanel = (i: NavMenuItem) => !!i.links?.length

export function reduceNavigationMenu(s: NavigationMenuState, e: NavigationMenuEvent): NavigationMenuState {
  switch (e.type) {
    case "SET_ITEMS": {
      const open = e.items.some((i) => i.id === s.open && hasPanel(i)) ? s.open : null
      const active = e.items.some((i) => i.id === s.active) ? s.active : (e.items[0]?.id ?? null)
      return { items: e.items, open, active }
    }
    case "OPEN": {
      const it = s.items.find((i) => i.id === e.id)
      if (!it || !hasPanel(it)) return s.open === null ? s : { ...s, open: null }
      return s.open === e.id && s.active === e.id ? s : { ...s, open: e.id, active: e.id }
    }
    case "CLOSE":
      return s.open === null ? s : { ...s, open: null }
    case "TOGGLE":
      return s.open === e.id ? { ...s, open: null } : reduceNavigationMenu(s, { type: "OPEN", id: e.id })
    case "SET_ACTIVE":
      return s.active === e.id ? s : { ...s, active: e.id }
    case "ROVE": {
      const n = s.items.length
      if (!n) return s
      const i = Math.max(0, s.items.findIndex((x) => x.id === s.active))
      const next = e.to === "first" ? 0 : e.to === "last" ? n - 1 : e.to === "next" ? (i + 1) % n : (i - 1 + n) % n
      const id = s.items[next]!.id
      // Com um painel aberto, o painel acompanha o gatilho em foco (comportamento do menu de navegacao).
      return { ...s, active: id, open: s.open !== null && hasPanel(s.items[next]!) ? id : null }
    }
  }
}

export function createNavigationMenu(initial: Partial<NavigationMenuState> = {}) {
  const items = initial.items ?? []
  return createMachine<NavigationMenuState, NavigationMenuEvent>({
    initial: { items, open: null, active: items[0]?.id ?? null, ...initial },
    reduce: reduceNavigationMenu,
  })
}
export type NavigationMenuMachine = ReturnType<typeof createNavigationMenu>

export const NAVIGATION_MENU_LABELS = {
  "pt-BR": { label: "Principal" },
  "en-US": { label: "Main" },
  "es-ES": { label: "Principal" },
} as const
export type NavigationMenuLabels = { label: string }

export function getNavigationMenuProps(s: NavigationMenuState, part: "root" | "list" | "item" | "trigger" | "link" | "panel" | "panel-link", base: string, o: { item?: NavMenuItem; link?: NavLink; label?: string } = {}): Attrs {
  switch (part) {
    case "root":
      return { "data-slot": "navigation-menu", role: "navigation", "aria-label": o.label }
    case "list":
      return { "data-part": "list" }
    case "item":
      return { "data-part": "item", "data-open": s.open === o.item!.id ? "true" : undefined }
    case "trigger": {
      const i = o.item!
      return { "data-part": "trigger", type: "button", id: `${base}-t-${i.id}`, "data-id": i.id, "aria-expanded": String(s.open === i.id), "aria-controls": `${base}-p-${i.id}`, tabindex: s.active === i.id ? "0" : "-1", "data-active": i.active ? "true" : undefined }
    }
    case "link": {
      const i = o.item!
      return { "data-part": "link", href: i.href, "data-id": i.id, tabindex: s.active === i.id ? "0" : "-1", "aria-current": i.active ? "page" : undefined, "data-active": i.active ? "true" : undefined }
    }
    case "panel": {
      const i = o.item!
      return { "data-part": "content", id: `${base}-p-${i.id}`, role: "group", "aria-labelledby": `${base}-t-${i.id}`, hidden: s.open !== i.id }
    }
    case "panel-link": {
      const l = o.link!
      return { "data-part": "panel-link", href: l.href, tabindex: "-1", "aria-current": l.active ? "page" : undefined, "data-active": l.active ? "true" : undefined }
    }
  }
}

export interface NavigationMenuBindOptions {
  openDelay?: number
  closeDelay?: number
}
/** Gatilhos: clique, hover com atraso, setas (esquerda/direita entre itens, baixo entra no painel), Esc e clique/foco fora fecham. */
export function bindNavigationMenu(root: HTMLElement, machine: NavigationMenuMachine, opt: NavigationMenuBindOptions = {}): () => void {
  const { openDelay = 80, closeDelay = 160 } = opt
  let timer: ReturnType<typeof setTimeout> | undefined
  const clear = () => timer !== undefined && (clearTimeout(timer), (timer = undefined))
  const focusItem = (id: string | null) => root.querySelector<HTMLElement>(`[data-part=trigger][data-id="${id}"], [data-part=link][data-id="${id}"]`)?.focus()
  const links = (panel: Element) => [...panel.querySelectorAll<HTMLElement>("[data-part=panel-link]")]
  const trig = (t: EventTarget | null) => (t as Element | null)?.closest?.<HTMLElement>("[data-part=trigger]") ?? null
  const onClick = (e: MouseEvent) => {
    const t = trig(e.target)
    if (t && root.contains(t)) {
      clear()
      machine.send({ type: "TOGGLE", id: t.getAttribute("data-id")! })
    } else if ((e.target as Element).closest?.("[data-part=panel-link]")) machine.send({ type: "CLOSE" })
  }
  const onOver = (e: PointerEvent) => {
    if (e.pointerType === "touch") return
    const item = (e.target as Element).closest?.<HTMLElement>("[data-part=item]")
    clear()
    if (!item) return
    const t = item.querySelector<HTMLElement>("[data-part=trigger]")
    if (t) timer = setTimeout(() => machine.send({ type: "OPEN", id: t.getAttribute("data-id")! }), machine.state.open ? 0 : openDelay)
    else if (machine.state.open) timer = setTimeout(() => machine.send({ type: "CLOSE" }), closeDelay)
  }
  const onLeave = () => {
    clear()
    if (machine.state.open) timer = setTimeout(() => machine.send({ type: "CLOSE" }), closeDelay)
  }
  const onKey = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement
    const panelEl = target.closest?.<HTMLElement>("[data-part=content]")
    if (panelEl) {
      const list = links(panelEl)
      const i = list.indexOf(target)
      const to = (n: number) => (e.preventDefault(), list[(n + list.length) % list.length]?.focus())
      switch (e.key) {
        case "ArrowDown": return to(i + 1)
        case "ArrowUp": return to(i - 1)
        case "Home": return to(0)
        case "End": return to(list.length - 1)
        case "Escape": {
          e.preventDefault()
          const id = machine.state.open
          machine.send({ type: "CLOSE" })
          return focusItem(id)
        }
      }
      return
    }
    const t = target.closest?.<HTMLElement>("[data-part=trigger], [data-part=link]")
    if (!t) return
    const id = t.getAttribute("data-id")!
    const rove = (to: "next" | "prev" | "first" | "last") => {
      e.preventDefault()
      machine.send({ type: "ROVE", to })
      focusItem(machine.state.active)
      setTimeout(() => focusItem(machine.state.active), 0)
    }
    switch (e.key) {
      case "ArrowRight": return rove("next")
      case "ArrowLeft": return rove("prev")
      case "Home": return rove("first")
      case "End": return rove("last")
      case "ArrowDown":
        if (t.getAttribute("data-part") === "trigger") {
          e.preventDefault()
          machine.send({ type: "OPEN", id })
          const open = () => links(root.querySelector(`[data-part=content][id="${t.getAttribute("aria-controls")}"]`)!)[0]?.focus()
          open()
          setTimeout(open, 0)
        }
        return
      case "Escape":
        if (machine.state.open) {
          e.preventDefault()
          machine.send({ type: "CLOSE" })
        }
        return
    }
  }
  const onFocusIn = (e: FocusEvent) => {
    const t = (e.target as Element).closest?.<HTMLElement>("[data-part=trigger], [data-part=link]")
    if (t) machine.send({ type: "SET_ACTIVE", id: t.getAttribute("data-id")! })
  }
  const onFocusOut = (e: FocusEvent) => {
    const to = e.relatedTarget as Node | null
    if (to && !root.contains(to)) machine.send({ type: "CLOSE" })
  }
  const onDocDown = (e: PointerEvent) => {
    if (machine.state.open && !root.contains(e.target as Node)) machine.send({ type: "CLOSE" })
  }
  root.addEventListener("click", onClick)
  root.addEventListener("pointerover", onOver)
  root.addEventListener("pointerleave", onLeave)
  root.addEventListener("keydown", onKey)
  root.addEventListener("focusin", onFocusIn)
  root.addEventListener("focusout", onFocusOut)
  document.addEventListener("pointerdown", onDocDown)
  return () => {
    clear()
    root.removeEventListener("click", onClick)
    root.removeEventListener("pointerover", onOver)
    root.removeEventListener("pointerleave", onLeave)
    root.removeEventListener("keydown", onKey)
    root.removeEventListener("focusin", onFocusIn)
    root.removeEventListener("focusout", onFocusOut)
    document.removeEventListener("pointerdown", onDocDown)
  }
}
