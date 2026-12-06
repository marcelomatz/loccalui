import type { ButtonHTMLAttributes, ReactNode } from "react"
import { BUTTON_LABELS, createButton, getButtonProps, resolveLabels, type ButtonLabels, type ButtonSize, type ButtonVariant, type Locale, DEFAULT_LOCALE } from "@loccal/core"
import { toReactProps } from "./props.ts"

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  variant?: ButtonVariant
  size?: ButtonSize
  type?: "button" | "submit" | "reset"
  loading?: boolean
  /** Botao de alternancia (aria-pressed). */
  pressed?: boolean
  labels?: Partial<ButtonLabels>
  locale?: Locale
  children?: ReactNode
}

/**
 * Sem hooks e sem diretiva "use client": renderiza no servidor (RSC) sem JS. Quando usado em client component,
 * `onClick` e ignorado enquanto `loading`.
 */
export function Button({ variant, size, type, loading = false, pressed, disabled, labels, locale = DEFAULT_LOCALE, onClick, children, ...rest }: ButtonProps) {
  const state = createButton({ loading, disabled: !!disabled, pressed }).state
  const attrs = getButtonProps(state, { variant, size, type }, resolveLabels(BUTTON_LABELS, locale, labels))
  const guard = onClick && (loading ? (e: { preventDefault(): void }) => e.preventDefault() : onClick)
  return (
    <button {...rest} {...toReactProps(attrs)} onClick={guard}>
      {children}
    </button>
  )
}
