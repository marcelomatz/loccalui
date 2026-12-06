import { createMachine, type Attrs } from "../machine.ts"
import type { ButtonLabels } from "../labels.ts"

export type ButtonVariant = "default" | "outline" | "secondary" | "ghost" | "destructive" | "link"
export type ButtonSize = "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"

export interface ButtonState {
  disabled: boolean
  loading: boolean
  /** `undefined` = botao comum; boolean = botao de alternancia. */
  pressed: boolean | undefined
}
export type ButtonEvent = { type: "PRESS" } | { type: "SET_LOADING"; loading: boolean } | { type: "SET_DISABLED"; disabled: boolean }

export function reduceButton(s: ButtonState, e: ButtonEvent): ButtonState {
  switch (e.type) {
    case "PRESS":
      if (s.disabled || s.loading || s.pressed === undefined) return s
      return { ...s, pressed: !s.pressed }
    case "SET_LOADING":
      return s.loading === e.loading ? s : { ...s, loading: e.loading }
    case "SET_DISABLED":
      return s.disabled === e.disabled ? s : { ...s, disabled: e.disabled }
  }
}

export function createButton(
  initial: Partial<ButtonState> = {},
  onPressedChange?: (pressed: boolean) => void,
) {
  return createMachine<ButtonState, ButtonEvent>({
    initial: { disabled: false, loading: false, pressed: undefined, ...initial },
    reduce: reduceButton,
    onEvent(e, prev, next) {
      if (e.type === "PRESS" && next.pressed !== prev.pressed && next.pressed !== undefined) onPressedChange?.(next.pressed)
    },
  })
}

export interface ButtonOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  type?: "button" | "submit" | "reset"
}

/** Atributos do `<button>` nativo. `loading` mantem o botao focavel mas inerte (aria-disabled). */
export function getButtonProps(s: ButtonState, opts: ButtonOptions = {}, labels?: Partial<ButtonLabels>): Attrs {
  const inert = s.disabled || s.loading
  return {
    "data-slot": "button",
    "data-variant": opts.variant ?? "default",
    "data-size": opts.size ?? "default",
    type: opts.type ?? "button",
    disabled: s.disabled || undefined,
    "aria-disabled": !s.disabled && s.loading ? "true" : undefined,
    "aria-busy": s.loading ? "true" : undefined,
    "aria-pressed": s.pressed === undefined ? undefined : String(s.pressed),
    "data-loading": s.loading ? "true" : undefined,
    "data-state": s.pressed === undefined ? undefined : s.pressed ? "on" : "off",
    title: s.loading ? labels?.loading : undefined,
    "data-inert": inert ? "true" : undefined,
  }
}

/** Liga o clique: bloqueia quando loading/disabled e alterna `pressed`. */
export function bindButton(el: HTMLElement, machine: ReturnType<typeof createButton>, onClick?: (e: MouseEvent) => void): () => void {
  const handler = (e: MouseEvent) => {
    const s = machine.state
    if (s.disabled || s.loading) {
      e.preventDefault()
      e.stopImmediatePropagation()
      return
    }
    machine.send({ type: "PRESS" })
    onClick?.(e)
  }
  el.addEventListener("click", handler)
  return () => el.removeEventListener("click", handler)
}
