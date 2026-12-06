// Icones vanilla. Subconjunto usado pelos componentes do POC; a fonte da forma e lib/icon-data.ts.
// Onda 0: o catalogo completo (262) e gerado para o core e lib/icon-shapes vira re-export.
import { iconToSvg } from "./icon-shapes.ts"

const POC_ICONS = {
  x: ["M6 6l12 12", "M18 6L6 18"],
  plus: ["M12 5v14", "M5 12h14"],
  minus: ["M5 12h14"],
  "chevron-down": ["M6 9l6 6 6-6"],
  check: ["M5 12.5l4.5 4.5L19 7"],
} as const

export type PocIconName = keyof typeof POC_ICONS

/** Forma funcional: loccalIcon("x", 16) devolve a string SVG. */
export function loccalIcon(name: PocIconName, size = 16): string {
  return iconToSvg(POC_ICONS[name], { size })
}
