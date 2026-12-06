// Barra de menus (WAI-ARIA menubar) sobre dropdowns: roving nos gatilhos, setas trocam de menu, hover troca com um aberto.
const TRIGGER = "[data-part=trigger]"

/** Liga o comportamento de menubar a um container que tem varios menus (gatilhos `[data-part=trigger]`). */
export function bindMenubar(root: HTMLElement): () => void {
  const triggers = () => Array.from(root.querySelectorAll<HTMLElement>(TRIGGER))
  const isOpen = (t: HTMLElement) => t.getAttribute("aria-expanded") === "true"
  const openOne = () => triggers().find(isOpen)
  const sync = (active?: HTMLElement) => {
    const list = triggers()
    const cur = active ?? list.find((t) => t.tabIndex === 0) ?? list[0]
    list.forEach((t) => {
      t.setAttribute("role", "menuitem")
      t.tabIndex = t === cur ? 0 : -1
    })
  }
  const triggerOf = (t: EventTarget | null) => {
    const el = t as Element | null
    const own = el?.closest?.<HTMLElement>(TRIGGER)
    if (own && root.contains(own)) return own
    // De dentro de um menu aberto: o gatilho aberto e o dono.
    return el && root.contains(el) ? openOne() : undefined
  }
  const move = (from: HTMLElement, dir: 1 | -1) => {
    const list = triggers()
    const next = list[(list.indexOf(from) + dir + list.length) % list.length]!
    const wasOpen = isOpen(from)
    if (wasOpen) from.click()
    sync(next)
    next.focus()
    if (wasOpen) next.click()
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
    const from = triggerOf(e.target)
    if (!from) return
    e.preventDefault()
    move(from, e.key === "ArrowRight" ? 1 : -1)
  }
  const onEnter = (e: Event) => {
    const t = (e.target as Element).closest?.<HTMLElement>(TRIGGER)
    const open = openOne()
    if (t && open && t !== open && root.contains(t)) {
      open.click()
      sync(t)
      t.click()
    }
  }
  const onFocusIn = (e: FocusEvent) => {
    const t = (e.target as Element).closest?.<HTMLElement>(TRIGGER)
    if (t && root.contains(t)) sync(t)
  }
  sync()
  const mo = new MutationObserver(() => sync())
  mo.observe(root, { childList: true, subtree: true })
  root.addEventListener("keydown", onKey)
  root.addEventListener("pointerover", onEnter)
  root.addEventListener("focusin", onFocusIn)
  return () => {
    mo.disconnect()
    root.removeEventListener("keydown", onKey)
    root.removeEventListener("pointerover", onEnter)
    root.removeEventListener("focusin", onFocusIn)
  }
}
