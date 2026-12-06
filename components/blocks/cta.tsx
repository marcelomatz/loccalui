import * as React from "react"
import { cn } from "@/lib/utils"

/** Faixa de chamada para acao com titulo, descricao e botoes. */
function Cta({ title, description, actions, className }: { title: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode; className?: string }) {
  return (
    <div data-slot="cta" className={cn("flex flex-col items-start gap-6 rounded-2xl bg-card p-6 shadow-surface md:flex-row md:items-center md:justify-between md:p-10", className)}>
      <div className="flex max-w-xl min-w-0 flex-col gap-2">
        <h2 className="text-xl font-semibold tracking-tight text-balance md:text-2xl">{title}</h2>
        {description ? <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-col gap-2 sm:flex-row">{actions}</div> : null}
    </div>
  )
}

export { Cta }
