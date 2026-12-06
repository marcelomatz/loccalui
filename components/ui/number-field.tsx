"use client"

import * as React from "react"

import { MinusIcon, PlusIcon } from "@/components/ui/icons"
import { clamp, formatNumber, parseNumber, stepValue } from "@/lib/number-field"
import { cn } from "@/lib/utils"

type NumberFieldLabels = { increase: string; decrease: string }
const DEFAULT_LABELS: NumberFieldLabels = { increase: "Aumentar", decrease: "Diminuir" }

type NumberFieldProps = {
  value: number | null
  onValueChange: (value: number | null) => void
  min?: number
  max?: number
  step?: number
  /** Casas decimais exibidas apos confirmar (ex.: 2 -> "1,50"). */
  fractionDigits?: number
  /** Sufixo fixo, como "px", "ms" ou "MB". */
  unit?: string
  disabled?: boolean
  invalid?: boolean
  id?: string
  "aria-label"?: string
  labels?: Partial<NumberFieldLabels>
  className?: string
}

/**
 * Campo numerico denso (h-7) com botoes e teclado: setas somam o passo, Shift multiplica por 10,
 * PageUp/PageDown por 10, Home/End vao ao minimo/maximo. Aceita virgula decimal e confirma no blur/Enter.
 */
function NumberField({ value, onValueChange, min, max, step = 1, fractionDigits, unit, disabled, invalid, id, labels, className, "aria-label": ariaLabel }: NumberFieldProps) {
  const l = { ...DEFAULT_LABELS, ...labels }
  const [draft, setDraft] = React.useState<string | null>(null)
  const shown = draft ?? formatNumber(value, fractionDigits)
  const bounds = { min, max, step }

  const commit = (text: string) => {
    const parsed = parseNumber(text)
    setDraft(null)
    onValueChange(parsed === null ? null : clamp(parsed, bounds))
  }
  const bump = (dir: 1 | -1, mult = 1) => {
    setDraft(null)
    onValueChange(stepValue(value ?? min ?? 0, dir, bounds, mult))
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case "ArrowUp":
        e.preventDefault()
        return bump(1, e.shiftKey ? 10 : 1)
      case "ArrowDown":
        e.preventDefault()
        return bump(-1, e.shiftKey ? 10 : 1)
      case "PageUp":
        e.preventDefault()
        return bump(1, 10)
      case "PageDown":
        e.preventDefault()
        return bump(-1, 10)
      case "Home":
        if (min !== undefined) {
          e.preventDefault()
          setDraft(null)
          onValueChange(min)
        }
        return
      case "End":
        if (max !== undefined) {
          e.preventDefault()
          setDraft(null)
          onValueChange(max)
        }
        return
      case "Enter":
        return commit(e.currentTarget.value)
      case "Escape":
        return setDraft(null)
    }
  }

  const atMin = value !== null && min !== undefined && value <= min
  const atMax = value !== null && max !== undefined && value >= max
  const btn = "grid h-full w-6 shrink-0 place-items-center text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:bg-muted disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3"

  return (
    <div
      data-slot="number-field"
      aria-invalid={invalid || undefined}
      className={cn(
        "inline-flex h-7 w-32 items-stretch overflow-hidden rounded-md border border-input bg-transparent text-sm transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <button type="button" tabIndex={-1} aria-label={l.decrease} disabled={disabled || atMin} onClick={() => bump(-1)} className={cn(btn, "border-r")}>
        <MinusIcon />
      </button>
      <input
        id={id}
        role="spinbutton"
        inputMode="decimal"
        aria-label={ariaLabel}
        aria-valuenow={value ?? undefined}
        aria-valuemin={min}
        aria-valuemax={max}
        disabled={disabled}
        value={shown}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={(e) => draft !== null && commit(e.target.value)}
        onKeyDown={onKeyDown}
        className="min-w-0 flex-1 bg-transparent px-1.5 text-center font-mono text-xs tabular-nums outline-none"
      />
      {unit ? <span className="grid place-items-center pr-1.5 text-[11px] text-muted-foreground select-none">{unit}</span> : null}
      <button type="button" tabIndex={-1} aria-label={l.increase} disabled={disabled || atMax} onClick={() => bump(1)} className={cn(btn, "border-l")}>
        <PlusIcon />
      </button>
    </div>
  )
}

export { NumberField }
export type { NumberFieldProps }
