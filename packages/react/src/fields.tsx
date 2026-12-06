"use client"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { bindNumberField, bindOtp, bindResizable, createNumberField, createOtp, createResizable, equalSizes, getNumberFieldProps, getOtpProps, getOtpSlots, getResizableGroupProps, getResizableHandleProps, getResizablePanelProps, getResizablePanelStyle, NUMBER_FIELD_LABELS, numberFieldText, resolveLabels, type Locale, type NumberFieldLabels, type OtpPattern } from "@loccal/core"
import { Icon } from "./icon.tsx"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export interface NumberFieldProps {
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  min?: number
  max?: number
  step?: number
  fractionDigits?: number
  unit?: string
  disabled?: boolean
  invalid?: boolean
  id?: string
  "aria-label"?: string
  labels?: Partial<NumberFieldLabels>
  locale?: Locale
}

export function NumberField({ value, defaultValue = null, onValueChange, min, max, step = 1, fractionDigits, unit, disabled = false, invalid = false, id, "aria-label": ariaLabel, labels, locale: localeProp }: NumberFieldProps) {
  const l = resolveLabels(NUMBER_FIELD_LABELS, useLocale(localeProp), labels)
  const latest = useRef({ value, onValueChange })
  latest.current = { value, onValueChange }
  const ref = useRef<ReturnType<typeof createNumberField>>(null)
  const [machine] = useState(() =>
    createNumberField({ value: value === undefined ? defaultValue : value, min, max, step, fractionDigits, disabled, invalid }, (next) => {
      latest.current.onValueChange?.(next)
      if (latest.current.value !== undefined) queueMicrotask(() => ref.current?.patch({ value: latest.current.value! }))
    }),
  )
  ref.current = machine
  const s = useMachine(machine)
  const rootRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (value !== undefined) machine.patch({ value })
  }, [value, machine])
  useEffect(() => {
    machine.patch({ min, max, step, fractionDigits, disabled, invalid })
  }, [min, max, step, fractionDigits, disabled, invalid, machine])
  useEffect(() => bindNumberField(rootRef.current!, machine), [machine])
  return (
    <div ref={rootRef} {...toReactProps(getNumberFieldProps(s, "root"))}>
      <button {...toReactProps(getNumberFieldProps(s, "decrease", l))}>
        <Icon name="minus" size={12} />
      </button>
      <input id={id} aria-label={ariaLabel} {...toReactProps(getNumberFieldProps(s, "input"))} value={numberFieldText(s)} onChange={() => {}} />
      {unit ? <span data-part="unit">{unit}</span> : null}
      <button {...toReactProps(getNumberFieldProps(s, "increase", l))}>
        <Icon name="plus" size={12} />
      </button>
    </div>
  )
}

export interface InputOtpProps {
  length?: number
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onComplete?: (value: string) => void
  pattern?: OtpPattern
  /** Tamanhos dos grupos de slots, ex.: [3, 3] (soma = length). */
  groups?: number[]
  disabled?: boolean
  invalid?: boolean
  "aria-label"?: string
}

export function InputOtp({ length = 6, value, defaultValue = "", onValueChange, onComplete, pattern = "digits", groups, disabled = false, invalid = false, "aria-label": ariaLabel }: InputOtpProps) {
  const latest = useRef({ value, onValueChange, onComplete })
  latest.current = { value, onValueChange, onComplete }
  const ref = useRef<ReturnType<typeof createOtp>>(null)
  const [machine] = useState(() =>
    createOtp({ length, pattern, disabled, invalid, value: value ?? defaultValue }, {
      onValueChange: (v) => {
        latest.current.onValueChange?.(v)
        if (latest.current.value !== undefined) queueMicrotask(() => ref.current?.patch({ value: latest.current.value! }))
      },
      onComplete: (v) => latest.current.onComplete?.(v),
    }),
  )
  ref.current = machine
  const s = useMachine(machine)
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (value !== undefined) machine.patch({ value })
  }, [value, machine])
  useEffect(() => {
    machine.patch({ length, pattern, disabled, invalid })
  }, [length, pattern, disabled, invalid, machine])
  useEffect(() => bindOtp(inputRef.current!, machine), [machine])
  const slots = getOtpSlots(s)
  const layout = groups && groups.reduce((a, b) => a + b, 0) === length ? groups : [length]
  let at = 0
  const out: ReactNode[] = []
  layout.forEach((n, gi) => {
    if (gi > 0) out.push(<div key={`s${gi}`} data-part="separator" role="separator" />)
    out.push(
      <div key={`g${gi}`} data-part="group">
        {slots.slice(at, at + n).map((slot, i) => (
          <div key={at + i} {...toReactProps(getOtpProps(s, "slot", slot))}>
            {slot.char}
            {slot.caret && <span data-part="caret" />}
          </div>
        ))}
      </div>,
    )
    at += n
  })
  return (
    <div {...toReactProps(getOtpProps(s, "root"))}>
      <input ref={inputRef} {...toReactProps(getOtpProps(s, "input", undefined, ariaLabel))} value={s.value} onChange={() => {}} />
      {out}
    </div>
  )
}

export interface ResizableProps {
  orientation?: "horizontal" | "vertical"
  /** Conteudo de cada painel, em ordem. Os separadores entram entre eles. */
  panels: ReactNode[]
  sizes?: number[]
  defaultSizes?: number[]
  onSizesChange?: (sizes: number[]) => void
  /** Minimo por painel (%). */
  min?: number
  /** Passo do teclado (%). */
  step?: number
}

export function Resizable({ orientation = "horizontal", panels, sizes, defaultSizes, onSizesChange, min = 10, step = 5 }: ResizableProps) {
  const base = useId()
  const latest = useRef({ sizes, onSizesChange })
  latest.current = { sizes, onSizesChange }
  const ref = useRef<ReturnType<typeof createResizable>>(null)
  const [machine] = useState(() =>
    createResizable({ sizes: sizes ?? defaultSizes ?? equalSizes(panels.length), orientation, min, step }, (next) => {
      latest.current.onSizesChange?.(next)
      if (latest.current.sizes !== undefined) queueMicrotask(() => ref.current?.patch({ sizes: latest.current.sizes! }))
    }),
  )
  ref.current = machine
  const s = useMachine(machine)
  const groupRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (sizes) machine.patch({ sizes })
  }, [sizes, machine])
  useEffect(() => {
    machine.patch({ orientation, min, step })
  }, [orientation, min, step, machine])
  useEffect(() => bindResizable(groupRef.current!, machine), [machine])
  const out: ReactNode[] = []
  panels.forEach((p, i) => {
    out.push(
      <div key={`p${i}`} {...toReactProps(getResizablePanelProps(s, i, `${base}-p${i}`))} style={getResizablePanelStyle(s, i)}>
        {p}
      </div>,
    )
    if (i < panels.length - 1) out.push(<div key={`h${i}`} {...toReactProps(getResizableHandleProps(s, i, `${base}-p${i}`))} />)
  })
  return (
    <div ref={groupRef} {...toReactProps(getResizableGroupProps(s))}>
      {out}
    </div>
  )
}
