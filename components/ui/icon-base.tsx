import * as React from "react"

import { ICON_GRID, ICON_STROKE, parseShape } from "@/lib/icon-shapes"

export type IconProps = Omit<React.SVGProps<SVGSVGElement>, "ref"> & {
  /** Largura e altura em px (padrao 24; use className "size-4" para dimensionar via Tailwind). */
  size?: number | string
  /** Espessura do traco em unidades da grade 24 (padrao 1.75). */
  strokeWidth?: number | string
  /** Rotulo acessivel. Sem rotulo o icone e decorativo (aria-hidden). */
  title?: string
}

export function renderShapes(shapes: readonly string[]) {
  return shapes.map((shape, i) => {
    const { tag, attrs } = parseShape(shape)
    return React.createElement(tag, { key: i, ...attrs })
  })
}

/** Cria um componente de icone a partir das formas. Sem dependencia do catalogo, para tree-shaking. */
export function createIcon(name: string, shapes: readonly string[]) {
  function Icon({ size = ICON_GRID, strokeWidth = ICON_STROKE, title, ...props }: IconProps) {
    const labelled = Boolean(title || props["aria-label"])
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox={`0 0 ${ICON_GRID} ${ICON_GRID}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        data-icon-name={name}
        aria-hidden={labelled ? undefined : true}
        role={labelled ? "img" : undefined}
        {...props}
      >
        {title ? <title>{title}</title> : null}
        {renderShapes(shapes)}
      </svg>
    )
  }
  Icon.displayName = `${name}Icon`
  return Icon
}
