import { createMachine, type Attrs, type Machine } from "../machine.ts"

export type ToastType = "default" | "success" | "error" | "warning" | "info" | "loading"
export interface ToastAction {
  label: string
  onClick?: () => void
}
export interface ToastOptions {
  id?: string
  description?: string
  type?: ToastType
  /** ms; 0 ou Infinity = fica ate ser fechado. */
  duration?: number
  action?: ToastAction
}
export interface ToastItem {
  id: string
  message: string
  description?: string
  type: ToastType
  duration: number
  action?: ToastAction
}
export interface ToasterState {
  toasts: ToastItem[]
  /** Maximo de toasts visiveis; os mais antigos saem primeiro. */
  max: number
  paused: boolean
}
export type ToasterEvent = { type: "ADD"; toast: ToastItem } | { type: "DISMISS"; id: string } | { type: "CLEAR" } | { type: "PAUSE" } | { type: "RESUME" }

export function reduceToaster(s: ToasterState, e: ToasterEvent): ToasterState {
  switch (e.type) {
    case "ADD": {
      const rest = s.toasts.filter((t) => t.id !== e.toast.id)
      return { ...s, toasts: [...rest, e.toast].slice(-s.max) }
    }
    case "DISMISS":
      return s.toasts.some((t) => t.id === e.id) ? { ...s, toasts: s.toasts.filter((t) => t.id !== e.id) } : s
    case "CLEAR":
      return s.toasts.length ? { ...s, toasts: [] } : s
    case "PAUSE":
      return s.paused ? s : { ...s, paused: true }
    case "RESUME":
      return s.paused ? { ...s, paused: false } : s
  }
}

export interface Toaster extends Machine<ToasterState, ToasterEvent> {
  /** Cria um toast e devolve o id. */
  add(message: string, options?: ToastOptions): string
  dismiss(id?: string): void
  pause(): void
  resume(): void
}

let counter = 0

/** Fila de toasts com temporizadores (pausam com hover/foco) e limite de visiveis. */
export function createToaster(initial: Partial<ToasterState> & { duration?: number } = {}): Toaster {
  const defaultDuration = initial.duration ?? 4000
  const timers = new Map<string, { handle?: ReturnType<typeof setTimeout>; started: number; left: number }>()
  const machine = createMachine<ToasterState, ToasterEvent>({
    initial: { toasts: [], max: 3, paused: false, ...initial },
    reduce: reduceToaster,
    onEvent(_e, _prev, next) {
      // Remove temporizadores de toasts que sairam e arma os dos novos.
      const ids = new Set(next.toasts.map((t) => t.id))
      for (const [id, t] of timers) if (!ids.has(id)) (clearTimeout(t.handle), timers.delete(id))
      for (const t of next.toasts) if (!timers.has(t.id) && t.duration > 0 && Number.isFinite(t.duration)) arm(t.id, t.duration)
    },
  })
  const arm = (id: string, ms: number) => {
    const entry = { started: Date.now(), left: ms, handle: undefined as ReturnType<typeof setTimeout> | undefined }
    timers.set(id, entry)
    if (!machine.state.paused) entry.handle = setTimeout(() => machine.send({ type: "DISMISS", id }), ms)
  }
  return {
    ...machine,
    get state() {
      return machine.state
    },
    add(message, o = {}) {
      const id = o.id ?? `toast-${++counter}`
      machine.send({ type: "ADD", toast: { id, message, description: o.description, type: o.type ?? "default", duration: o.duration ?? defaultDuration, action: o.action } })
      return id
    },
    dismiss(id) {
      machine.send(id ? { type: "DISMISS", id } : { type: "CLEAR" })
    },
    pause() {
      if (machine.state.paused) return
      machine.send({ type: "PAUSE" })
      for (const t of timers.values()) {
        clearTimeout(t.handle)
        t.left -= Date.now() - t.started
      }
    },
    resume() {
      if (!machine.state.paused) return
      machine.send({ type: "RESUME" })
      for (const [id, t] of timers) {
        t.started = Date.now()
        t.handle = setTimeout(() => machine.send({ type: "DISMISS", id }), Math.max(0, t.left))
      }
    },
  }
}

/** Fila global: `toast("Salvo")`, `toast.success(...)`. Cada Toaster (React, Vue, Svelte, custom element) le esta fila. */
export const toaster = createToaster()
const make = (type: ToastType) => (message: string, o: ToastOptions = {}) => toaster.add(message, { ...o, type })
export const toast = Object.assign((message: string, o?: ToastOptions) => toaster.add(message, o), {
  success: make("success"),
  error: make("error"),
  warning: make("warning"),
  info: make("info"),
  loading: make("loading"),
  dismiss: (id?: string) => toaster.dismiss(id),
})

export type ToastPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"

export function getToasterProps(position: ToastPosition, label?: string): Attrs {
  return { "data-slot": "toaster", role: "region", "aria-label": label, "data-position": position, tabindex: -1 }
}
export function getToastProps(t: ToastItem): Attrs {
  return { "data-part": "toast", "data-type": t.type, "data-id": t.id, role: t.type === "error" ? "alert" : "status", "aria-live": t.type === "error" ? "assertive" : "polite", "aria-atomic": "true" }
}
