// Teclado de menus (WAI-ARIA menu): setas, Home/End, digitacao para buscar, Enter/Espaco ativam.
import type { Attrs } from "../machine.ts"

export interface MenuItem {
  label: string
  value?: string
  disabled?: boolean
  /** Item de acao destrutiva (estilo). */
  destructive?: boolean
  separator?: boolean
}

export function getMenuItemProps(item: MenuItem): Attrs {
  if (item.separator) return { "data-part": "separator", role: "separator" }
  return { "data-part": "item", role: "menuitem", tabindex: -1, disabled: item.disabled || undefined, "aria-disabled": item.disabled ? "true" : undefined, "data-value": item.value ?? item.label, "data-variant": item.destructive ? "destructive" : undefined }
}

const enabledItems = (root: HTMLElement) => Array.from(root.querySelectorAll<HTMLElement>("[role=menuitem]")).filter((i) => !i.hasAttribute("disabled") && i.getAttribute("aria-disabled") !== "true")

export function focusFirstItem(root: HTMLElement, last = false): void {
  const list = enabledItems(root)
  ;(last ? list[list.length - 1] : list[0])?.focus()
}

export interface MenuBindOptions {
  /** Ativacao (clique, Enter ou Espaco) de um item habilitado. */
  onSelect(item: HTMLElement): void
  /** Tab ou Escape dentro do menu. */
  onClose?(reason: "tab"): void
}

/** Liga o teclado ao conteudo do menu. Retorna a limpeza. */
export function bindMenuKeys(content: HTMLElement, o: MenuBindOptions): () => void {
  let buffer = ""
  let timer: ReturnType<typeof setTimeout> | undefined
  const onKey = (e: KeyboardEvent) => {
    const items = enabledItems(content)
    if (!items.length) return
    const cur = items.indexOf(content.ownerDocument.activeElement as HTMLElement)
    const go = (i: number) => {
      e.preventDefault()
      items[(i + items.length) % items.length]!.focus()
    }
    switch (e.key) {
      case "ArrowDown": return go(cur + 1)
      case "ArrowUp": return go(cur < 0 ? items.length - 1 : cur - 1)
      case "Home": return go(0)
      case "End": return go(items.length - 1)
      case "Tab": return o.onClose?.("tab")
      case "Enter":
      case " ":
        if (cur >= 0) {
          e.preventDefault()
          o.onSelect(items[cur]!)
        }
        return
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          buffer += e.key.toLowerCase()
          clearTimeout(timer)
          timer = setTimeout(() => (buffer = ""), 500)
          const order = [...items.slice(cur + 1), ...items.slice(0, cur + 1)]
          // Mesma letra repetida avanca para o proximo item que comeca com ela.
          const needle = /^(.)\1*$/.test(buffer) ? buffer[0]! : buffer
          const hit = order.find((i) => (i.textContent ?? "").trim().toLowerCase().startsWith(needle))
          if (hit) {
            e.preventDefault()
            hit.focus()
          }
        }
    }
  }
  const onClick = (e: MouseEvent) => {
    const item = (e.target as Element).closest?.<HTMLElement>("[role=menuitem]")
    if (item && content.contains(item) && !item.hasAttribute("disabled") && item.getAttribute("aria-disabled") !== "true") o.onSelect(item)
  }
  content.addEventListener("keydown", onKey)
  content.addEventListener("click", onClick)
  return () => {
    clearTimeout(timer)
    content.removeEventListener("keydown", onKey)
    content.removeEventListener("click", onClick)
  }
}
