import * as React from "react"
import { Container, type ContainerSize } from "@/components/blocks/container"
import { cn } from "@/lib/utils"

type FooterColumn = { title: string; links: readonly { label: string; href: string }[] }

type SiteFooterProps = {
  brand: React.ReactNode
  description?: React.ReactNode
  columns?: readonly FooterColumn[]
  /** Texto legal (copyright, autoria). */
  legal?: React.ReactNode
  /** Slot a direita da linha legal (idioma, status, redes). */
  extra?: React.ReactNode
  navLabel?: string
  size?: ContainerSize
  className?: string
}

/** Rodape de site com marca, colunas de links e linha legal. */
function SiteFooter({ brand, description, columns = [], legal, extra, navLabel = "Rodapé", size = "xl", className }: SiteFooterProps) {
  return (
    <footer data-slot="site-footer" className={cn("border-t bg-canvas", className)}>
      <Container size={size} className="flex flex-col gap-10 py-12">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)]">
          <div className="flex max-w-sm flex-col gap-3">
            {brand}
            {description ? <p className="text-sm leading-relaxed text-muted-foreground">{description}</p> : null}
          </div>
          <nav aria-label={navLabel} className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title} className="flex min-w-0 flex-col gap-3">
                <h3 className="text-xs font-medium text-foreground">{c.title}</h3>
                <ul className="flex flex-col gap-2">
                  {c.links.map((link) => (
                    <li key={link.href + link.label}>
                      <a href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        {legal || extra ? (
          <div className="flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <div>{legal}</div>
            <div className="flex items-center gap-2">{extra}</div>
          </div>
        ) : null}
      </Container>
    </footer>
  )
}

export { SiteFooter }
export type { FooterColumn }
