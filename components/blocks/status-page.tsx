import * as React from "react"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { cn } from "@/lib/utils"

type StatusPageProps = {
  /** Codigo exibido em destaque (404, 500) ou nada para estados vazios. */
  code?: string
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Botoes de saida (voltar, tentar de novo, contato). */
  actions?: React.ReactNode
  /** Detalhe tecnico opcional (id do erro). */
  detail?: React.ReactNode
  className?: string
}

/** Pagina de estado: vazio, nao encontrado, erro e manutencao, centralizada na area disponivel. */
function StatusPage({ code, icon, title, description, actions, detail, className }: StatusPageProps) {
  return (
    <div data-slot="status-page" className={cn("flex min-h-full w-full min-w-0 items-center justify-center p-6", className)}>
      <Empty className="max-w-md">
        <EmptyHeader>
          {code ? <p className="font-mono text-5xl font-semibold tracking-tight text-muted-foreground/60 tabular">{code}</p> : null}
          {icon ? <EmptyMedia variant="icon">{icon}</EmptyMedia> : null}
          <EmptyTitle>{title}</EmptyTitle>
          {description ? <EmptyDescription>{description}</EmptyDescription> : null}
        </EmptyHeader>
        {actions ? <EmptyContent><div className="flex flex-wrap justify-center gap-2">{actions}</div></EmptyContent> : null}
        {detail ? <p className="font-mono text-[11px] text-muted-foreground">{detail}</p> : null}
      </Empty>
    </div>
  )
}

export { StatusPage }
