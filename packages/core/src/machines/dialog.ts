import { createMachine, type Attrs } from "../machine.ts"
import { captureFocus, focusInitial, inertOutside, lockScroll, trapFocus } from "../a11y/focus.ts"
import type { DialogLabels } from "../labels.ts"

export interface DialogState {
  open: boolean
  modal: boolean
  closeOnEscape: boolean
  closeOnOutside: boolean
}
export type DialogEvent =
  | { type: "OPEN" }
  | { type: "CLOSE"; reason?: "escape" | "outside" | "close-button" | "api" }
  | { type: "TOGGLE" }

export function reduceDialog(s: DialogState, e: DialogEvent): DialogState {
  switch (e.type) {
    case "OPEN":
      return s.open ? s : { ...s, open: true }
    case "CLOSE":
      if (!s.open) return s
      if (e.reason === "escape" && !s.closeOnEscape) return s
      if (e.reason === "outside" && !s.closeOnOutside) return s
      return { ...s, open: false }
    case "TOGGLE":
      return { ...s, open: !s.open }
  }
}

export function createDialog(initial: Partial<DialogState> = {}, onOpenChange?: (open: boolean) => void) {
  return createMachine<DialogState, DialogEvent>({
    initial: { open: false, modal: true, closeOnEscape: true, closeOnOutside: true, ...initial },
    reduce: reduceDialog,
    onEvent(_e, prev, next) {
      if (prev.open !== next.open) onOpenChange?.(next.open)
    },
  })
}

export type DialogVariant = "dialog" | "sheet" | "drawer" | "alert"
export type DialogSide = "top" | "right" | "bottom" | "left"
export type DialogPart = "trigger" | "backdrop" | "content" | "title" | "description" | "close"
export interface DialogIds {
  content: string
  title: string
  description: string
}

/** Atributos por parte. Serve ao servidor (mesmo resultado no custom element e nos adaptadores). */
export function getDialogProps(s: DialogState, part: DialogPart, ids: DialogIds, labels?: Partial<DialogLabels>, has: { title?: boolean; description?: boolean; variant?: DialogVariant; side?: DialogSide } = { title: true }): Attrs {
  const state = s.open ? "open" : "closed"
  switch (part) {
    case "trigger":
      return { "data-part": "trigger", type: "button", "aria-haspopup": "dialog", "aria-expanded": String(s.open), "aria-controls": ids.content, "data-state": state }
    case "backdrop":
      return { "data-part": "backdrop", "data-state": state, hidden: !s.open || undefined, "aria-hidden": "true" }
    case "content":
      return {
        "data-part": "content",
        id: ids.content,
        role: has.variant === "alert" ? "alertdialog" : "dialog",
        "data-variant": has.variant && has.variant !== "dialog" ? has.variant : undefined,
        "data-side": has.variant === "sheet" || has.variant === "drawer" ? (has.side ?? (has.variant === "drawer" ? "bottom" : "right")) : undefined,
        "aria-modal": s.modal ? "true" : undefined,
        "aria-labelledby": has.title === false ? undefined : ids.title,
        "aria-describedby": has.description ? ids.description : undefined,
        tabindex: -1,
        hidden: !s.open || undefined,
        "data-state": state,
      }
    case "title":
      return { "data-part": "title", id: ids.title }
    case "description":
      return { "data-part": "description", id: ids.description }
    case "close":
      return { "data-part": "close", type: "button", "aria-label": labels?.close }
  }
}

export interface DialogElements {
  trigger?: HTMLElement | null
  content: HTMLElement
  backdrop?: HTMLElement | null
}

/** Liga comportamento: foco preso, retorno de foco, ESC, clique fora, scroll lock e inert. */
export function bindDialog(els: DialogElements, machine: ReturnType<typeof createDialog>): () => void {
  const doc = els.content.ownerDocument
  let release: (() => void)[] = []
  const teardown = () => {
    // Ordem inversa: tira o inert antes de devolver o foco (inert bloqueia focus()).
    release.reverse().forEach((fn) => fn())
    release = []
  }
  const apply = (open: boolean) => {
    teardown()
    if (!open) return
    const modal = machine.state.modal
    release.push(captureFocus(doc))
    if (modal) {
      release.push(lockScroll(doc), inertOutside(els.content), trapFocus(els.content))
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) {
        e.stopPropagation()
        machine.send({ type: "CLOSE", reason: "escape" })
      }
    }
    doc.addEventListener("keydown", onKey, true)
    release.push(() => doc.removeEventListener("keydown", onKey, true))
    // O framework pode ainda nao ter removido [hidden]: tenta de novo em ticks curtos.
    const tryFocus = (left: number) => {
      if (!machine.state.open) return
      if (els.content.hidden && left > 0) {
        setTimeout(() => tryFocus(left - 1), 0)
        return
      }
      focusInitial(els.content)
    }
    queueMicrotask(() => tryFocus(10))
  }
  const onTrigger = () => machine.send({ type: "TOGGLE" })
  const onBackdrop = (e: MouseEvent) => {
    if (e.target === els.backdrop) machine.send({ type: "CLOSE", reason: "outside" })
  }
  const onClose = (e: MouseEvent) => {
    if ((e.target as Element).closest?.("[data-part=close]")) machine.send({ type: "CLOSE", reason: "close-button" })
  }
  els.trigger?.addEventListener("click", onTrigger)
  els.backdrop?.addEventListener("click", onBackdrop)
  els.content.addEventListener("click", onClose)
  let wasOpen = false
  const unsub = machine.subscribe((s) => {
    if (s.open !== wasOpen) {
      wasOpen = s.open
      apply(s.open)
    }
  })
  if (machine.state.open) {
    wasOpen = true
    apply(true)
  }
  return () => {
    unsub()
    teardown()
    els.trigger?.removeEventListener("click", onTrigger)
    els.backdrop?.removeEventListener("click", onBackdrop)
    els.content.removeEventListener("click", onClose)
  }
}
