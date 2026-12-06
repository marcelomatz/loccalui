// Foco: elementos focaveis, armadilha de foco, retorno de foco, scroll lock e inert.

const TABBABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type=hidden])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
  "[contenteditable='true']",
].join(",")

export function getTabbables(root: Element): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(TABBABLE)).filter(
    (el) => !el.hasAttribute("hidden") && !el.closest("[hidden],[inert]") && el.getAttribute("aria-hidden") !== "true",
  )
}

/** Mantem Tab/Shift+Tab dentro de `container`. Devolve a funcao de limpeza. */
export function trapFocus(container: HTMLElement): () => void {
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Tab") return
    const items = getTabbables(container)
    if (items.length === 0) {
      e.preventDefault()
      container.focus()
      return
    }
    const first = items[0]
    const last = items[items.length - 1]
    const active = container.ownerDocument.activeElement
    if (e.shiftKey && (active === first || active === container || !container.contains(active))) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && (active === last || !container.contains(active))) {
      e.preventDefault()
      first.focus()
    }
  }
  container.addEventListener("keydown", onKeyDown)
  return () => container.removeEventListener("keydown", onKeyDown)
}

/** Foca o elemento inicial: `[data-autofocus]`, senao o primeiro focavel, senao o proprio container. */
export function focusInitial(container: HTMLElement): void {
  const target = container.querySelector<HTMLElement>("[data-autofocus]") ?? getTabbables(container)[0] ?? container
  if (target === container && !container.hasAttribute("tabindex")) container.setAttribute("tabindex", "-1")
  target.focus()
}

/** Guarda o elemento focado e o restaura depois. */
export function captureFocus(doc: Document): () => void {
  const previous = doc.activeElement as HTMLElement | null
  return () => {
    if (previous && previous.isConnected && typeof previous.focus === "function") previous.focus()
  }
}

let lockCount = 0
let savedOverflow = ""
/** Trava a rolagem do body (com contagem, para dialogos empilhados). */
export function lockScroll(doc: Document): () => void {
  if (lockCount === 0) {
    savedOverflow = doc.body.style.overflow
    doc.body.style.overflow = "hidden"
  }
  lockCount += 1
  let released = false
  return () => {
    if (released) return
    released = true
    lockCount -= 1
    if (lockCount === 0) doc.body.style.overflow = savedOverflow
  }
}

/** Marca como `inert` tudo fora de `content` (irmaos de cada ancestral ate o body). */
export function inertOutside(content: HTMLElement): () => void {
  const changed: HTMLElement[] = []
  let node: HTMLElement | null = content
  while (node && node.parentElement && node !== node.ownerDocument.body) {
    const parent: HTMLElement = node.parentElement
    for (const sibling of Array.from(parent.children)) {
      if (sibling !== node && sibling instanceof HTMLElement && !sibling.hasAttribute("inert") && sibling.tagName !== "SCRIPT" && sibling.dataset.part !== "backdrop") {
        sibling.setAttribute("inert", "")
        changed.push(sibling)
      }
    }
    node = parent
  }
  return () => changed.forEach((el) => el.removeAttribute("inert"))
}
