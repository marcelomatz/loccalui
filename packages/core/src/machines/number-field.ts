import { createMachine, type Attrs } from "../machine.ts"

export interface NumberFieldState {
  value: number | null
  min?: number
  max?: number
  step: number
  /** Casas decimais exibidas apos confirmar (2 -> "1,50"). */
  fractionDigits?: number
  disabled: boolean
  invalid: boolean
  /** Texto em edicao (antes de confirmar). */
  draft: string | null
}
export type NumberFieldEvent =
  | { type: "INPUT"; text: string }
  | { type: "COMMIT"; text?: string }
  | { type: "CANCEL" }
  | { type: "BUMP"; dir: 1 | -1; mult?: number }
  | { type: "SET"; value: number | null }
  | { type: "TO_MIN" }
  | { type: "TO_MAX" }

const decimals = (n: number) => {
  const s = String(n)
  if (s.includes("e-")) return Number(s.split("e-")[1])
  return s.includes(".") ? s.split(".")[1]!.length : 0
}
export const clampNumber = (v: number, min = -Infinity, max = Infinity) => Math.min(max, Math.max(min, v))

/** Soma passos sem erro de ponto flutuante (0.1 + 0.2) e respeitando limites. */
export function stepNumber(value: number, dir: 1 | -1, o: { min?: number; max?: number; step?: number }, mult = 1): number {
  const step = o.step ?? 1
  const d = Math.max(decimals(step), decimals(value))
  return clampNumber(Number((value + dir * step * mult).toFixed(d)), o.min, o.max)
}
/** Aceita virgula decimal. Vazio ou invalido -> null. */
export function parseNumber(text: string): number | null {
  const t = text.trim().replace(/\s/g, "").replace(",", ".")
  if (t === "" || t === "-" || t === "." || t === "-.") return null
  const n = Number(t)
  return Number.isFinite(n) ? n : null
}
export function formatNumber(value: number | null, fractionDigits?: number): string {
  if (value === null) return ""
  return (fractionDigits === undefined ? String(value) : value.toFixed(fractionDigits)).replace(".", ",")
}

export function reduceNumberField(s: NumberFieldState, e: NumberFieldEvent): NumberFieldState {
  if (s.disabled) return s
  switch (e.type) {
    case "INPUT":
      return { ...s, draft: e.text }
    case "COMMIT": {
      const text = e.text ?? s.draft
      if (text === null) return s
      const n = parseNumber(text)
      return { ...s, draft: null, value: n === null ? null : clampNumber(n, s.min, s.max) }
    }
    case "CANCEL":
      return s.draft === null ? s : { ...s, draft: null }
    case "BUMP":
      return { ...s, draft: null, value: stepNumber(s.value ?? s.min ?? 0, e.dir, s, e.mult) }
    case "SET":
      return { ...s, draft: null, value: e.value === null ? null : clampNumber(e.value, s.min, s.max) }
    case "TO_MIN":
      return s.min === undefined ? s : { ...s, draft: null, value: s.min }
    case "TO_MAX":
      return s.max === undefined ? s : { ...s, draft: null, value: s.max }
  }
}

export function createNumberField(initial: Partial<NumberFieldState> = {}, onValueChange?: (v: number | null) => void) {
  return createMachine<NumberFieldState, NumberFieldEvent>({
    initial: { value: null, step: 1, disabled: false, invalid: false, draft: null, ...initial },
    reduce: reduceNumberField,
    onEvent(_e, prev, next) {
      if (prev.value !== next.value) onValueChange?.(next.value)
    },
  })
}

export const numberFieldText = (s: NumberFieldState) => s.draft ?? formatNumber(s.value, s.fractionDigits)

export type NumberFieldPart = "root" | "input" | "decrease" | "increase"
export function getNumberFieldProps(s: NumberFieldState, part: NumberFieldPart, labels?: { increase?: string; decrease?: string }): Attrs {
  switch (part) {
    case "root":
      return { "data-slot": "number-field", "aria-invalid": s.invalid ? "true" : undefined, "data-disabled": s.disabled ? "" : undefined }
    case "input":
      return { "data-part": "input", role: "spinbutton", inputmode: "decimal", "aria-valuenow": s.value ?? undefined, "aria-valuemin": s.min, "aria-valuemax": s.max, disabled: s.disabled || undefined }
    case "decrease":
      return { "data-part": "decrease", type: "button", tabindex: -1, "aria-label": labels?.decrease, disabled: s.disabled || (s.value !== null && s.min !== undefined && s.value <= s.min) || undefined }
    case "increase":
      return { "data-part": "increase", type: "button", tabindex: -1, "aria-label": labels?.increase, disabled: s.disabled || (s.value !== null && s.max !== undefined && s.value >= s.max) || undefined }
  }
}

/** Teclado (setas somam o passo, Shift x10, PageUp/PageDown x10, Home/End), digitacao, blur e botoes. */
export function bindNumberField(root: HTMLElement, machine: ReturnType<typeof createNumberField>): () => void {
  const input = () => root.querySelector<HTMLInputElement>("[data-part=input]")!
  const onKey = (e: KeyboardEvent) => {
    if (e.target !== input()) return
    const send = (ev: NumberFieldEvent) => (e.preventDefault(), machine.send(ev))
    switch (e.key) {
      case "ArrowUp": return send({ type: "BUMP", dir: 1, mult: e.shiftKey ? 10 : 1 })
      case "ArrowDown": return send({ type: "BUMP", dir: -1, mult: e.shiftKey ? 10 : 1 })
      case "PageUp": return send({ type: "BUMP", dir: 1, mult: 10 })
      case "PageDown": return send({ type: "BUMP", dir: -1, mult: 10 })
      case "Home": return machine.state.min !== undefined ? send({ type: "TO_MIN" }) : undefined
      case "End": return machine.state.max !== undefined ? send({ type: "TO_MAX" }) : undefined
      case "Enter": return machine.send({ type: "COMMIT", text: input().value })
      case "Escape": return machine.send({ type: "CANCEL" })
    }
  }
  const onInput = (e: Event) => {
    if (e.target === input()) machine.send({ type: "INPUT", text: input().value })
  }
  const onBlur = (e: FocusEvent) => {
    if (e.target === input() && machine.state.draft !== null) machine.send({ type: "COMMIT", text: input().value })
  }
  const onClick = (e: MouseEvent) => {
    const b = (e.target as Element).closest<HTMLElement>("[data-part=increase],[data-part=decrease]")
    if (b && root.contains(b)) machine.send({ type: "BUMP", dir: b.getAttribute("data-part") === "increase" ? 1 : -1 })
  }
  root.addEventListener("keydown", onKey)
  root.addEventListener("input", onInput)
  root.addEventListener("focusout", onBlur)
  root.addEventListener("click", onClick)
  return () => {
    root.removeEventListener("keydown", onKey)
    root.removeEventListener("input", onInput)
    root.removeEventListener("focusout", onBlur)
    root.removeEventListener("click", onClick)
  }
}
