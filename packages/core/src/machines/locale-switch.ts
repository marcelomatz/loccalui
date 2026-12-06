import { isLocale, LOCALES, setLocale, type Locale } from "../i18n.ts"
import type { Attrs } from "../machine.ts"

export const LOCALE_SWITCH_LABELS = {
  "pt-BR": { label: "Idioma" },
  "en-US": { label: "Language" },
  "es-ES": { label: "Idioma" },
} as const

export function getLocaleSwitchProps(label?: string): Attrs {
  return { "data-slot": "locale-switch", role: "radiogroup", "aria-label": label }
}
export function getLocaleOptionProps(current: Locale, item: (typeof LOCALES)[number]): Attrs {
  const checked = item.id === current
  return { "data-part": "option", type: "button", role: "radio", "aria-checked": String(checked), "aria-label": item.label, title: item.label, tabindex: checked ? 0 : -1, "data-state": checked ? "on" : "off" }
}

/** Indice seguinte/anterior (circular) para setas esquerda/direita; -1 para as demais teclas. */
export function nextLocaleIndex(key: string, index: number, count: number): number {
  if (key === "ArrowRight") return (index + 1) % count
  if (key === "ArrowLeft") return (index - 1 + count) % count
  return -1
}

/** Clique e setas nos botoes `[data-part=option]`; troca o idioma global. */
export function bindLocaleSwitch(root: HTMLElement): () => void {
  const options = () => Array.from(root.querySelectorAll<HTMLElement>("[data-part=option]"))
  const onClick = (e: MouseEvent) => {
    const o = (e.target as Element).closest<HTMLElement>("[data-part=option]")
    const i = o ? options().indexOf(o) : -1
    if (i >= 0 && isLocale(LOCALES[i]?.id)) setLocale(LOCALES[i]!.id)
  }
  const onKey = (e: KeyboardEvent) => {
    const o = (e.target as Element).closest<HTMLElement>("[data-part=option]")
    const list = options()
    const i = o ? list.indexOf(o) : -1
    const next = i < 0 ? -1 : nextLocaleIndex(e.key, i, LOCALES.length)
    if (next < 0) return
    e.preventDefault()
    setLocale(LOCALES[next]!.id)
    queueMicrotask(() => list[next]?.focus())
    list[next]?.focus()
  }
  root.addEventListener("click", onClick)
  root.addEventListener("keydown", onKey)
  return () => {
    root.removeEventListener("click", onClick)
    root.removeEventListener("keydown", onKey)
  }
}
