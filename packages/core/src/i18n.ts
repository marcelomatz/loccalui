// i18n do Loccal Core (pt-BR, en-US, es-ES). Mesmo contrato de `@loccal/ui/lib/i18n-core`.

export type Locale = "pt-BR" | "en-US" | "es-ES"

export const LOCALES: { id: Locale; short: string; label: string }[] = [
  { id: "pt-BR", short: "PT", label: "Português (Brasil)" },
  { id: "en-US", short: "EN", label: "English (US)" },
  { id: "es-ES", short: "ES", label: "Español" },
]

export const LOCALE_STORAGE_KEY = "loccal-locale"
export const LOCALE_EVENT = "loccal:locale-changed"
export const DEFAULT_LOCALE: Locale = "pt-BR"

export function isLocale(value: unknown): value is Locale {
  return value === "pt-BR" || value === "en-US" || value === "es-ES"
}

export function detectLocale(stored?: string | null, navigatorLanguage?: string): Locale {
  if (isLocale(stored)) return stored
  const lang = (navigatorLanguage ?? "").toLowerCase()
  if (lang.startsWith("pt")) return "pt-BR"
  if (lang.startsWith("es")) return "es-ES"
  if (lang.startsWith("en")) return "en-US"
  return DEFAULT_LOCALE
}

export function pick<T>(locale: Locale, values: Partial<Record<Locale, T>> & { "pt-BR": T }): T {
  return values[locale] ?? values["pt-BR"]
}

let current: Locale | null = null

/** Idioma atual (valor salvo, depois navegador). No servidor devolve o padrao. */
export function getLocale(): Locale {
  if (current) return current
  if (typeof window === "undefined") return DEFAULT_LOCALE
  let stored: string | null = null
  try {
    stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
  } catch {}
  current = detectLocale(stored, window.navigator?.language)
  return current
}

export function setLocale(locale: Locale): void {
  current = locale
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {}
  window.dispatchEvent(new CustomEvent(LOCALE_EVENT, { detail: locale }))
}

/** Observa trocas de idioma. Devolve a funcao de limpeza. */
export function onLocaleChange(fn: (locale: Locale) => void): () => void {
  if (typeof window === "undefined") return () => {}
  const handler = (e: Event) => fn((e as CustomEvent<Locale>).detail ?? getLocale())
  window.addEventListener(LOCALE_EVENT, handler)
  return () => window.removeEventListener(LOCALE_EVENT, handler)
}

/** Somente para testes. */
export function resetLocale(): void {
  current = null
}
