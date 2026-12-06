import { resetLocale, setLocale, type Locale } from "@loccal/core"

export const tick = () => new Promise<void>((r) => setTimeout(r, 0))

export function mount<T extends HTMLElement>(html: string): T {
  const host = document.createElement("div")
  host.innerHTML = html
  document.body.append(host)
  return host.firstElementChild as T
}

export function key(el: Element, k: string, init: KeyboardEventInit = {}) {
  el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true, ...init }))
}

export function useLocale(l: Locale) {
  setLocale(l)
}

export function cleanup() {
  document.body.innerHTML = ""
  document.body.style.overflow = ""
  resetLocale()
  try {
    localStorage.clear()
  } catch {}
}
