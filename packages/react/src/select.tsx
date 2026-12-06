"use client"
import { useEffect, useId, useRef, useState } from "react"
import { bindSelect, createSelect, getSelectProps, resolveLabels, selectedLabel, SELECT_LABELS, type Locale, type SelectLabels, type SelectOption } from "@loccal/core"
import { Icon } from "./icon.tsx"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export interface SelectProps {
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onOpenChange?: (open: boolean) => void
  placeholder?: string
  name?: string
  disabled?: boolean
  labels?: Partial<SelectLabels>
  locale?: Locale
  className?: string
}

export function Select({ options, value, defaultValue, onValueChange, onOpenChange, placeholder, name, disabled = false, labels, locale: localeProp, className }: SelectProps) {
  const base = useId()
  const locale = useLocale(localeProp)
  const latest = useRef({ value, onValueChange, onOpenChange })
  latest.current = { value, onValueChange, onOpenChange }
  const ref = useRef<ReturnType<typeof createSelect>>(null)
  const [machine] = useState(() =>
    createSelect(
      { options, value: value ?? defaultValue, disabled },
      (v) => {
        latest.current.onValueChange?.(v)
        if (latest.current.value !== undefined) queueMicrotask(() => ref.current?.patch({ value: latest.current.value }))
      },
      (o) => latest.current.onOpenChange?.(o),
    ),
  )
  ref.current = machine
  const s = useMachine(machine)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const key = JSON.stringify(options)
  useEffect(() => {
    machine.send({ type: "SET_OPTIONS", options })
    if (value !== undefined) machine.patch({ value })
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (value !== undefined) machine.patch({ value })
  }, [value, machine])
  useEffect(() => {
    machine.patch({ disabled })
  }, [disabled, machine])
  useEffect(() => bindSelect({ trigger: triggerRef.current!, listbox: listRef.current! }, machine), [machine])

  const l = resolveLabels(SELECT_LABELS, locale, labels)
  const ids = { trigger: `${base}-trigger`, listbox: `${base}-listbox`, option: `${base}-opt` }
  return (
    <div {...toReactProps(getSelectProps(s, "root", ids))} className={className}>
      <button ref={triggerRef} {...toReactProps(getSelectProps(s, "trigger", ids))}>
        <span data-part="value">{selectedLabel(s) ?? placeholder ?? l.placeholder}</span>
        <Icon name="chevron-down" />
      </button>
      <div ref={listRef} {...toReactProps(getSelectProps(s, "listbox", ids))}>
        {s.options.map((o, i) => (
          <div key={o.value} {...toReactProps(getSelectProps(s, "option", ids, { index: i }))}>
            <span data-part="option-label">{o.label}</span>
            <Icon name="check" size={14} />
          </div>
        ))}
        {s.options.length === 0 && <div data-part="empty">{l.empty}</div>}
      </div>
      <input {...toReactProps(getSelectProps(s, "input", ids, { name }))} readOnly />
    </div>
  )
}
