"use client"
import { useEffect, useState } from "react"
import { DEFAULT_LOCALE, getLocale, onLocaleChange, type Locale } from "@loccal/core"

/** Idioma efetivo: prop > global. Comeca no padrao e ajusta apos hidratar (evita mismatch de texto). */
export function useLocale(prop?: Locale): Locale {
  const [locale, setLocale] = useState<Locale>(prop ?? DEFAULT_LOCALE)
  useEffect(() => {
    if (prop) return setLocale(prop)
    setLocale(getLocale())
    return onLocaleChange(setLocale)
  }, [prop])
  return prop ?? locale
}
