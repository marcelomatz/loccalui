import { loccalIcon, type PocIconName } from "@loccal/core"

/** Icone do catalogo Loccal (SVG constante gerado pelo core; nao recebe entrada do usuario). */
export function Icon({ name, size = 16 }: { name: PocIconName; size?: number }) {
  return <span data-part="icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: loccalIcon(name, size) }} />
}
