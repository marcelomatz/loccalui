import { createMachine, type Attrs } from "../machine.ts"

export type OtpPattern = "digits" | "alphanumeric" | "any"
export interface OtpState {
  value: string
  length: number
  pattern: OtpPattern
  disabled: boolean
  invalid: boolean
  focused: boolean
  /** Posicao do cursor (0..length). */
  caret: number
}
export type OtpEvent = { type: "INPUT"; text: string; caret?: number } | { type: "FOCUS" } | { type: "BLUR" } | { type: "CARET"; caret: number } | { type: "CLEAR" }

const RE: Record<OtpPattern, RegExp> = { digits: /[^0-9]/g, alphanumeric: /[^a-zA-Z0-9]/g, any: /$^/g }
export function sanitizeOtp(text: string, pattern: OtpPattern, length: number): string {
  return text.replace(RE[pattern], "").slice(0, length)
}

export function reduceOtp(s: OtpState, e: OtpEvent): OtpState {
  if (s.disabled) return s
  switch (e.type) {
    case "INPUT": {
      const value = sanitizeOtp(e.text, s.pattern, s.length)
      return { ...s, value, caret: Math.min(e.caret ?? value.length, value.length) }
    }
    case "FOCUS":
      return s.focused ? s : { ...s, focused: true }
    case "BLUR":
      return s.focused ? { ...s, focused: false } : s
    case "CARET":
      return { ...s, caret: Math.max(0, Math.min(e.caret, s.length, s.value.length)) }
    case "CLEAR":
      return { ...s, value: "", caret: 0 }
  }
}

export function createOtp(initial: Partial<OtpState> = {}, cb: { onValueChange?: (v: string) => void; onComplete?: (v: string) => void } = {}) {
  return createMachine<OtpState, OtpEvent>({
    initial: { value: "", length: 6, pattern: "digits", disabled: false, invalid: false, focused: false, caret: 0, ...initial },
    reduce: reduceOtp,
    onEvent(_e, prev, next) {
      if (prev.value !== next.value) {
        cb.onValueChange?.(next.value)
        if (next.value.length === next.length) cb.onComplete?.(next.value)
      }
    },
  })
}

export interface OtpSlotInfo {
  char: string
  active: boolean
  /** Mostra o cursor falso (slot ativo vazio). */
  caret: boolean
}
export function getOtpSlots(s: OtpState): OtpSlotInfo[] {
  return Array.from({ length: s.length }, (_, i) => {
    // Com o campo cheio o ultimo slot continua ativo (como o input-otp).
    const active = s.focused && (i === s.caret || (s.caret >= s.length && i === s.length - 1))
    const char = s.value[i] ?? ""
    return { char, active, caret: active && char === "" }
  })
}

export function getOtpProps(s: OtpState, part: "root" | "input" | "slot", slot?: OtpSlotInfo, label?: string): Attrs {
  switch (part) {
    case "root":
      return { "data-slot": "input-otp", "data-disabled": s.disabled ? "" : undefined, "aria-invalid": s.invalid ? "true" : undefined }
    case "input":
      return {
        "data-part": "input",
        type: "text",
        inputmode: s.pattern === "digits" ? "numeric" : "text",
        autocomplete: "one-time-code",
        maxlength: s.length,
        spellcheck: "false",
        "aria-label": label,
        "aria-invalid": s.invalid ? "true" : undefined,
        disabled: s.disabled || undefined,
      }
    case "slot":
      return { "data-part": "slot", "data-active": slot?.active ? "true" : undefined, "aria-hidden": "true" }
  }
}

/** Liga o input real: sanitiza digitacao e colagem, acompanha o cursor, foco e blur. */
export function bindOtp(input: HTMLInputElement, machine: ReturnType<typeof createOtp>): () => void {
  const caret = () => input.selectionStart ?? input.value.length
  const onInput = () => {
    machine.send({ type: "INPUT", text: input.value, caret: caret() })
    if (input.value !== machine.state.value) input.value = machine.state.value
  }
  const onCaret = () => machine.send({ type: "CARET", caret: caret() })
  const onFocus = () => machine.send({ type: "FOCUS" })
  const onBlur = () => machine.send({ type: "BLUR" })
  const events: [string, () => void][] = [["input", onInput], ["keyup", onCaret], ["click", onCaret], ["select", onCaret], ["focus", onFocus], ["blur", onBlur]]
  for (const [ev, fn] of events) input.addEventListener(ev, fn)
  if (input.ownerDocument.activeElement === input) onFocus()
  return () => {
    for (const [ev, fn] of events) input.removeEventListener(ev, fn)
  }
}
