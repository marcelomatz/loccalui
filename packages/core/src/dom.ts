// Aplicacao de atributos (objetos `Attrs`) em elementos. So usa DOM quando chamado.
import type { Attrs } from "./machine.ts"

export function applyAttrs(el: Element, attrs: Attrs): void {
  for (const [name, value] of Object.entries(attrs)) {
    if (value === undefined || value === false) el.removeAttribute(name)
    else el.setAttribute(name, value === true ? "" : String(value))
  }
}
