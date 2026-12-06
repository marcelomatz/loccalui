import * as React from "react"
import { Container } from "@/components/blocks/container"
import { cn } from "@/lib/utils"

type HeroProps = Omit<React.ComponentProps<"section">, "title"> & {
  /** Selo acima do titulo (ex.: novidade com link). */
  badge?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Botoes de acao. */
  actions?: React.ReactNode
  /** Linha extra (comando de instalacao, notas). */
  footnote?: React.ReactNode
  /** Midia/preview abaixo (center) ou ao lado (split). */
  media?: React.ReactNode
  layout?: "center" | "split"
}

/** Secao hero: selo, titulo, descricao, acoes e midia, centralizada ou dividida. */
function Hero({ badge, title, description, actions, footnote, media, layout = "center", className, ...props }: HeroProps) {
  const split = layout === "split"
  return (
    <section data-slot="hero" data-layout={layout} className={cn("min-w-0 py-14 md:py-24", className)} {...props}>
      <Container className={cn("flex flex-col gap-12", split && "lg:grid lg:grid-cols-2 lg:items-center")}>
        <div className={cn("flex min-w-0 flex-col gap-6", split ? "items-start text-left" : "items-center text-center")}>
          {badge}
          <h1 className={cn("text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-6xl", !split && "max-w-3xl")}>{title}</h1>
          {description ? <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">{description}</p> : null}
          {actions ? <div className={cn("flex flex-col gap-3 sm:flex-row", !split && "items-center")}>{actions}</div> : null}
          {footnote}
        </div>
        {media ? <div className="min-w-0">{media}</div> : null}
      </Container>
    </section>
  )
}

export { Hero }
