"use client"
import { createElement, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes, type MouseEvent } from "react"
import { checkboxMarkSvg, createButton, getPartProps, getStaticProps, getTogglePressedProps, getToggleIndicatorProps, getToggleInputProps, getToggleProps, reduceToggle, type CheckedValue, type ToggleKind } from "@loccal/core"
import { toReactProps } from "./props.ts"

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  invalid?: boolean
}
export function Input({ invalid, ...rest }: InputProps) {
  return <input {...rest} {...toReactProps(getStaticProps("input", { invalid }))} />
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean
}
export function Textarea({ invalid, ...rest }: TextareaProps) {
  return <textarea {...rest} {...toReactProps(getStaticProps("textarea", { invalid }))} />
}

interface CheckableProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "value" | "role" | "type"> {
  checked?: CheckedValue
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  required?: boolean
  name?: string
  value?: string
}
function useChecked({ checked, defaultChecked, disabled, required, onCheckedChange, onClick }: CheckableProps) {
  const [inner, setInner] = useState<CheckedValue>(defaultChecked ?? false)
  const state = { checked: checked ?? inner, disabled: !!disabled, required: !!required }
  const handle = (e: MouseEvent<HTMLButtonElement>) => {
    if (state.disabled) return e.preventDefault()
    const next = reduceToggle(state, { type: "TOGGLE" }).checked
    if (checked === undefined) setInner(next)
    onCheckedChange?.(next === true)
    onClick?.(e)
  }
  return { state, handle }
}
function Checkable(kind: ToggleKind, mark: (c: CheckedValue) => ReactNode) {
  return function Component(props: CheckableProps & { size?: "default" | "sm" }) {
    const { checked: _c, defaultChecked: _d, onCheckedChange: _o, required: _r, name, value, size, onClick: _k, disabled: _x, ...rest } = props
    const { state, handle } = useChecked(props)
    const input = getToggleInputProps(state, { name, value })
    return (
      <>
        <button {...rest} {...toReactProps(getToggleProps(kind, state, { size }))} onClick={handle}>
          {mark(state.checked)}
        </button>
        {input && <input {...(toReactProps(input) as InputHTMLAttributes<HTMLInputElement>)} readOnly checked={state.checked === true} />}
      </>
    )
  }
}

/** `<Switch checked onCheckedChange>` (controlado) ou `defaultChecked` (nao controlado). */
export const Switch = Checkable("switch", (c) => <span {...toReactProps(getToggleIndicatorProps("switch", { checked: c, disabled: false, required: false }))} />)
/** `<Checkbox checked="indeterminate">` mostra o traco; o clique marca. */
export const Checkbox = Checkable("checkbox", (c) => (
  <span {...toReactProps(getToggleIndicatorProps("checkbox", { checked: c, disabled: false, required: false }))} dangerouslySetInnerHTML={{ __html: checkboxMarkSvg(c) }} />
))

export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "type"> {
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  variant?: "default" | "outline"
  size?: "default" | "sm" | "lg"
  children?: ReactNode
}
export function Toggle({ pressed, defaultPressed, onPressedChange, variant, size, disabled, onClick, children, ...rest }: ToggleProps) {
  const [inner, setInner] = useState(defaultPressed ?? false)
  const cur = pressed ?? inner
  const handle = (e: MouseEvent<HTMLButtonElement>) => {
    if (disabled) return e.preventDefault()
    const m = createButton({ pressed: cur })
    m.send({ type: "PRESS" })
    const next = m.state.pressed === true
    if (pressed === undefined) setInner(next)
    onPressedChange?.(next)
    onClick?.(e)
  }
  return (
    <button {...rest} {...toReactProps(getTogglePressedProps(cur, { variant, size, disabled }))} onClick={handle}>
      {children}
    </button>
  )
}

export interface AvatarImageProps extends Omit<InputHTMLAttributes<HTMLImageElement>, "size"> {
  src?: string
  alt?: string
}
/** Imagem do avatar: some quando falha ao carregar, revelando `AvatarFallback`. */
export function AvatarImage({ alt = "", ...rest }: AvatarImageProps) {
  const [failed, setFailed] = useState(false)
  return createElement("img", { ...rest, ...toReactProps(getPartProps("avatar", "image")), alt, hidden: failed || !rest.src, onError: () => setFailed(true), onLoad: () => setFailed(false) })
}

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  invalid?: boolean
}
/** `<input type="range">` nativo: teclado, ARIA e formularios do navegador. */
export function Slider({ invalid, ...rest }: SliderProps) {
  return <input {...rest} {...toReactProps(getStaticProps("slider", { invalid }))} />
}
