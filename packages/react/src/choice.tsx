"use client"
import { createContext, useContext, useEffect, useRef, useState, type ButtonHTMLAttributes, type HTMLAttributes } from "react"
import { bindChoice, getChoiceItemProps, getChoiceRootProps, reduceChoice, syncChoiceRoving, type ChoiceKind, type ChoiceState } from "@loccal/core"
import { toReactProps } from "./props.ts"

const Ctx = createContext<{ state: ChoiceState; select(value: string): void } | null>(null)

interface RootProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  disabled?: boolean
  orientation?: "horizontal" | "vertical"
}
function useRoot(kind: ChoiceKind, p: { value: string[]; defaultValue?: string[]; controlled: boolean; type: "single" | "multiple"; disabled?: boolean; orientation?: "horizontal" | "vertical"; onChange?: (v: string[]) => void }) {
  const [inner, setInner] = useState<string[]>(p.defaultValue ?? [])
  const state: ChoiceState = { kind, value: p.controlled ? p.value : inner, type: kind === "radio-group" ? "single" : p.type, disabled: !!p.disabled, orientation: p.orientation ?? "horizontal" }
  const select = (value: string) => {
    const next = reduceChoice(state, { type: "SELECT", value })
    if (next === state) return
    if (!p.controlled) setInner(next.value)
    p.onChange?.(next.value)
  }
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => (ref.current ? bindChoice(ref.current, kind) : undefined), [kind])
  useEffect(() => {
    if (ref.current) syncChoiceRoving(ref.current, kind)
  })
  return { state, select, ref }
}

export interface RadioGroupProps extends RootProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}
/** `<RadioGroup value onValueChange>` com `RadioGroupItem value`. Setas movem e marcam. */
export function RadioGroup({ value, defaultValue, onValueChange, disabled, orientation, children, ...rest }: RadioGroupProps) {
  const { state, select, ref } = useRoot("radio-group", { value: value === undefined ? [] : [value], defaultValue: defaultValue === undefined ? undefined : [defaultValue], controlled: value !== undefined, type: "single", disabled, orientation, onChange: (v) => onValueChange?.(v[0] ?? "") })
  return (
    <Ctx.Provider value={{ state, select }}>
      <div {...rest} ref={ref} {...toReactProps(getChoiceRootProps(state))}>
        {children}
      </div>
    </Ctx.Provider>
  )
}

export interface ToggleGroupProps extends RootProps {
  type?: "single" | "multiple"
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}
/** `<ToggleGroup type="single">` (controle segmentado) com `ToggleGroupItem value`. */
export function ToggleGroup({ type = "multiple", value, defaultValue, onValueChange, disabled, orientation, children, ...rest }: ToggleGroupProps) {
  const { state, select, ref } = useRoot("toggle-group", { value: value ?? [], defaultValue, controlled: value !== undefined, type, disabled, orientation, onChange: onValueChange })
  return (
    <Ctx.Provider value={{ state, select }}>
      <div {...rest} ref={ref} {...toReactProps(getChoiceRootProps(state))}>
        {children}
      </div>
    </Ctx.Provider>
  )
}

function Item({ who, value, disabled, onClick, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { who: string; value: string }) {
  const c = useContext(Ctx)
  if (!c) throw new Error(`${who}: usado fora do componente raiz`)
  return (
    <button {...rest} {...toReactProps(getChoiceItemProps(c.state, value, { disabled }))} onClick={(e) => (c.select(value), onClick?.(e))}>
      {children}
    </button>
  )
}
type ItemProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value"> & { value: string }
export const RadioGroupItem = (p: ItemProps) => <Item who="RadioGroupItem" {...p} />
export const ToggleGroupItem = (p: ItemProps) => <Item who="ToggleGroupItem" {...p} />
