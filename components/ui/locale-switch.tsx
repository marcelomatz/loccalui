"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { LOCALES, isLocale, useLocale } from "@/lib/i18n"

type LocaleSwitchProps = {
  className?: string
  /** Texto acessivel do grupo. */
  label?: string
}

/** Seletor compacto PT | EN | ES para a title bar. Requer <LocaleProvider>. */
function LocaleSwitch({ className, label = "Idioma" }: LocaleSwitchProps) {
  const { locale, setLocale } = useLocale()
  const refs = React.useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next = -1
    if (e.key === "ArrowRight") next = (index + 1) % LOCALES.length
    else if (e.key === "ArrowLeft") next = (index - 1 + LOCALES.length) % LOCALES.length
    if (next === -1) return
    e.preventDefault()
    const target = LOCALES[next].id
    if (isLocale(target)) setLocale(target)
    refs.current[next]?.focus()
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      data-slot="locale-switch"
      className={cn("wails-no-drag inline-flex h-6 items-center rounded-md bg-muted p-0.5 font-mono text-[11px]", className)}
    >
      {LOCALES.map((item, index) => {
        const checked = item.id === locale
        return (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[index] = el
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={item.label}
            title={item.label}
            tabIndex={checked ? 0 : -1}
            onClick={() => setLocale(item.id)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              "h-5 rounded-sm px-1.5 font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60",
              checked && "bg-background text-foreground shadow-sm"
            )}
          >
            {item.short}
          </button>
        )
      })}
    </div>
  )
}

export { LocaleSwitch }
