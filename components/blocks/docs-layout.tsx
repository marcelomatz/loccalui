import * as React from "react"
import { Container } from "@/components/blocks/container"
import { cn } from "@/lib/utils"

type TocItem = { id: string; label: string; level?: 2 | 3 }

type DocsLayoutProps = {
  /** Navegacao lateral esquerda (oculta abaixo de md). */
  nav?: React.ReactNode
  /** Indice da pagina (a direita, oculto abaixo de xl). */
  toc?: readonly TocItem[]
  tocTitle?: string
  tocLabel?: string
  children: React.ReactNode
  className?: string
}

/** Layout de documentacao: navegacao, artigo central e indice "nesta pagina". */
function DocsLayout({ nav, toc, tocTitle = "Nesta página", tocLabel = "Índice da página", children, className }: DocsLayoutProps) {
  return (
    <Container data-slot="docs-layout" className={cn("flex gap-10", className)}>
      {nav ? (
        <aside className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-56 shrink-0 overflow-y-auto py-8 scrollbar-thin md:block">{nav}</aside>
      ) : null}
      <article className="min-w-0 flex-1 py-8 md:py-12">{children}</article>
      {toc && toc.length > 0 ? (
        <aside className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-48 shrink-0 overflow-y-auto py-12 xl:block">
          <nav aria-label={tocLabel} className="flex flex-col gap-2">
            <p className="text-xs font-medium">{tocTitle}</p>
            <ul className="flex flex-col gap-1.5 border-l pl-3">
              {toc.map((t) => (
                <li key={t.id} className={cn(t.level === 3 && "pl-3")}>
                  <a href={`#${t.id}`} className="text-xs text-muted-foreground transition-colors hover:text-foreground">{t.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      ) : null}
    </Container>
  )
}

export { DocsLayout }
export type { TocItem }
