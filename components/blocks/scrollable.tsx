import * as React from "react"
import { cn } from "@/lib/utils"

/** Modelos de barra de rolagem: fina, desktop, oculta, com sombras de borda e com trilho. */
type ScrollVariant = "thin" | "desktop" | "hidden" | "shadow" | "track"
type ScrollAxis = "y" | "x" | "both"

const variantClass: Record<ScrollVariant, string> = {
  thin: "scrollbar-thin",
  desktop: "scrollbar-desktop",
  hidden: "no-scrollbar",
  shadow: "scrollbar-thin",
  track: "scrollbar-track",
}

const axisClass: Record<ScrollAxis, string> = {
  y: "overflow-y-auto overflow-x-hidden",
  x: "overflow-x-auto overflow-y-hidden",
  both: "overflow-auto",
}

type ScrollableProps = React.ComponentProps<"div"> & {
  variant?: ScrollVariant
  axis?: ScrollAxis
  /** Nome acessivel da regiao rolavel (obrigatorio para leitores de tela e teclado). */
  label: string
}

function Scrollable({ variant = "thin", axis = "y", label, className, children, ...props }: ScrollableProps) {
  const shadow = variant === "shadow" ? (axis === "x" ? "scroll-shadow-x" : "scroll-shadow-y") : null
  return (
    <div
      data-slot="scrollable"
      data-variant={variant}
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn("min-h-0 max-w-full outline-none focus-visible:ring-2 focus-visible:ring-ring/60", axisClass[axis], variantClass[variant], shadow, className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { Scrollable }
export type { ScrollVariant, ScrollAxis }
