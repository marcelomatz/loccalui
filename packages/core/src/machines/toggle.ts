import { createMachine, type Attrs } from "../machine.ts"

export type CheckedValue = boolean | "indeterminate"
export type ToggleKind = "switch" | "checkbox"

export interface ToggleState {
  checked: CheckedValue
  disabled: boolean
  required: boolean
}
export type ToggleEvent = { type: "TOGGLE" } | { type: "SET"; checked: CheckedValue }

export function reduceToggle(s: ToggleState, e: ToggleEvent): ToggleState {
  if (s.disabled) return s
  switch (e.type) {
    case "TOGGLE":
      // indeterminado vira marcado, como no checkbox nativo.
      return { ...s, checked: s.checked === true ? false : true }
    case "SET":
      return s.checked === e.checked ? s : { ...s, checked: e.checked }
  }
}

export function createToggle(initial: Partial<ToggleState> = {}, onCheckedChange?: (checked: boolean) => void) {
  return createMachine<ToggleState, ToggleEvent>({
    initial: { checked: false, disabled: false, required: false, ...initial },
    reduce: reduceToggle,
    onEvent(e, prev, next) {
      if (e.type === "TOGGLE" && next.checked !== prev.checked) onCheckedChange?.(next.checked === true)
    },
  })
}

export interface ToggleOptions {
  size?: string
  name?: string
}

const dataState = (c: CheckedValue) => (c === "indeterminate" ? "indeterminate" : c ? "checked" : "unchecked")

/** Atributos do `<button role=switch|checkbox>`. Espaco aciona o botao nativamente; Enter nao alterna checkbox (padrao ARIA). */
export function getToggleProps(kind: ToggleKind, s: ToggleState, o: ToggleOptions = {}): Attrs {
  return {
    "data-slot": kind,
    type: "button",
    role: kind,
    "aria-checked": s.checked === "indeterminate" ? "mixed" : String(s.checked),
    "aria-required": s.required ? "true" : undefined,
    disabled: s.disabled || undefined,
    "data-state": dataState(s.checked),
    "data-size": kind === "switch" ? (o.size ?? "default") : undefined,
    "data-disabled": s.disabled ? "" : undefined,
  }
}

/** Indicador interno (check/traco do checkbox, thumb do switch). */
export function getToggleIndicatorProps(kind: ToggleKind, s: ToggleState): Attrs {
  return { "data-slot": `${kind}-${kind === "switch" ? "thumb" : "indicator"}`, "data-state": dataState(s.checked), "aria-hidden": "true" }
}

/** Entrada oculta para formularios nativos (so quando ha `name`). */
export function getToggleInputProps(s: ToggleState, o: ToggleOptions & { value?: string } = {}): Attrs | undefined {
  if (!o.name) return undefined
  return { type: "checkbox", name: o.name, value: o.value ?? "on", checked: s.checked === true, disabled: s.disabled || undefined, required: s.required || undefined, tabindex: -1, "aria-hidden": "true", "data-loccal-sr-only": "" }
}

export function bindToggle(el: HTMLElement, machine: ReturnType<typeof createToggle>, onClick?: (e: MouseEvent) => void): () => void {
  const handler = (e: MouseEvent) => {
    if (machine.state.disabled) {
      e.preventDefault()
      return
    }
    machine.send({ type: "TOGGLE" })
    onClick?.(e)
  }
  el.addEventListener("click", handler)
  return () => el.removeEventListener("click", handler)
}

/** `Toggle` (botao de alternancia): reaproveita a maquina do Button (`pressed`) com outro data-slot. */
export function getTogglePressedProps(pressed: boolean, o: { variant?: "default" | "outline"; size?: "default" | "sm" | "lg"; disabled?: boolean } = {}): Attrs {
  return {
    "data-slot": "toggle",
    type: "button",
    "aria-pressed": String(pressed),
    "data-state": pressed ? "on" : "off",
    "data-variant": o.variant ?? "default",
    "data-size": o.size ?? "default",
    disabled: o.disabled || undefined,
  }
}

/** SVG constante do indicador do checkbox ("" quando desmarcado). Mesmo markup em todos os alvos. */
export function checkboxMarkSvg(checked: CheckedValue): string {
  if (checked === false) return ""
  const body = checked === "indeterminate" ? '<path d="M6 12h12"/>' : '<path d="M5 12.5l4.5 4.5L19 7"/>'
  return `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
}
