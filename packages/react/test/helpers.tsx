import { act, type ReactElement } from "react"
import { createRoot, type Root } from "react-dom/client"
import { resetLocale } from "@loccal/core"

;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let roots: Root[] = []
export async function render(ui: ReactElement) {
  const host = document.createElement("div")
  document.body.append(host)
  const root = createRoot(host)
  roots.push(root)
  await act(async () => root.render(ui))
  return { host, root, rerender: (next: ReactElement) => act(async () => root.render(next)) }
}
export async function flush() {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 5))
  })
}
export const click = (el: Element) => act(async () => (el as HTMLElement).click())
export const key = (el: Element, k: string, init: KeyboardEventInit = {}) =>
  act(async () => void el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true, ...init })))
export async function cleanup() {
  await act(async () => roots.forEach((r) => r.unmount()))
  roots = []
  document.body.innerHTML = ""
  document.body.style.overflow = ""
  resetLocale()
}
