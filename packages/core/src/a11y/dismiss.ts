// Fechamento de camadas flutuantes: Escape e clique/foco fora. Pilha: so a camada do topo reage ao Escape.
const stack: object[] = []

export interface DismissOptions {
  /** Elementos considerados "dentro" (a camada e o gatilho). */
  inside: HTMLElement[]
  onDismiss(reason: "escape" | "outside"): void
  escape?: boolean
  outside?: boolean
}

export function dismissable(o: DismissOptions): () => void {
  const doc = o.inside[0]!.ownerDocument
  const token = {}
  stack.push(token)
  const onKey = (e: KeyboardEvent) => {
    if (o.escape === false || e.key !== "Escape" || e.defaultPrevented || stack[stack.length - 1] !== token) return
    e.stopPropagation()
    o.onDismiss("escape")
  }
  const onDown = (e: Event) => {
    if (o.outside === false) return
    const t = e.target as Node | null
    if (t && o.inside.some((el) => el.contains(t))) return
    o.onDismiss("outside")
  }
  doc.addEventListener("keydown", onKey, true)
  doc.addEventListener("pointerdown", onDown, true)
  return () => {
    doc.removeEventListener("keydown", onKey, true)
    doc.removeEventListener("pointerdown", onDown, true)
    const i = stack.indexOf(token)
    if (i >= 0) stack.splice(i, 1)
  }
}
