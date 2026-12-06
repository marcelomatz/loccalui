import * as React from "react"

import { iconData, isIconName, type IconDef, type IconName } from "@/lib/icon-data"
import { renderShapes, createIcon, type IconProps } from "./icon-base"

export type { IconName, IconProps }

const cache = new Map<string, ReturnType<typeof createIcon>>()

function resolve(name: IconName) {
  let Icon = cache.get(name)
  if (!Icon) {
    const [, , ...shapes] = iconData[name] as IconDef
    Icon = createIcon(name, shapes)
    cache.set(name, Icon)
  }
  return Icon
}

/**
 * Icone por nome: <LoccalIcon name="terminal" size={16} />.
 * Carrega o catalogo inteiro; prefira os componentes nomeados de "@/components/ui/icons" (tree-shakeable) em codigo de producao.
 * Nome desconhecido renderiza um quadrado tracejado (e avisa no console em dev) em vez de quebrar a tela.
 */
function LoccalIcon({ name, ...props }: IconProps & { name: IconName | (string & {}) }) {
  if (!isIconName(name)) {
    if (process.env.NODE_ENV !== "production") console.warn(`[loccal-icon] icone desconhecido: "${name}"`)
    return createIcon("missing", ["r 4 4 16 16 2"])({ strokeDasharray: "3 3", ...props })
  }
  const Icon = resolve(name)
  return <Icon {...props} />
}

/** Forma funcional: loccalIcon("terminal", 16). */
function loccalIcon(name: IconName | (string & {}), size: number = 16, props: Omit<IconProps, "size"> = {}) {
  return <LoccalIcon name={name} size={size} {...props} />
}

export { LoccalIcon, loccalIcon, renderShapes }
