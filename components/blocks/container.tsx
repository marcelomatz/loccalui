import * as React from "react"
import { cn } from "@/lib/utils"

type ContainerSize = "sm" | "md" | "lg" | "xl" | "full"
const containerSize: Record<ContainerSize, string> = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-screen-xl",
  full: "max-w-none",
}

/** Largura maxima centralizada com respiro lateral responsivo. */
function Container({ size = "xl", className, ...props }: React.ComponentProps<"div"> & { size?: ContainerSize }) {
  return <div data-slot="container" className={cn("mx-auto w-full min-w-0 px-4 md:px-6", containerSize[size], className)} {...props} />
}

type SectionProps = Omit<React.ComponentProps<"section">, "title"> & {
  eyebrow?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  align?: "start" | "center"
  size?: ContainerSize
  /** Fundo da secao: base, canvas (area rebaixada) ou card. */
  tone?: "base" | "canvas"
  actions?: React.ReactNode
}

/** Secao de pagina com cabecalho opcional (eyebrow, titulo, descricao) e container interno. */
function Section({ eyebrow, title, description, align = "start", size = "xl", tone = "base", actions, className, children, ...props }: SectionProps) {
  const hasHeader = eyebrow || title || description || actions
  return (
    <section data-slot="section" data-tone={tone} className={cn("min-w-0 py-14 md:py-20 data-[tone=canvas]:border-y data-[tone=canvas]:bg-canvas", className)} {...props}>
      <Container size={size} className="flex flex-col gap-10">
        {hasHeader ? (
          <div className={cn("flex flex-col gap-4 md:flex-row md:items-end md:justify-between", align === "center" && "items-center text-center md:flex-col md:items-center")}>
            <div className={cn("flex max-w-2xl flex-col gap-3", align === "center" && "items-center")}>
              {eyebrow ? <p className="text-xs font-medium tracking-wide text-brand">{eyebrow}</p> : null}
              {title ? <h2 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">{title}</h2> : null}
              {description ? <p className="leading-relaxed text-pretty text-muted-foreground">{description}</p> : null}
            </div>
            {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
          </div>
        ) : null}
        {children}
      </Container>
    </section>
  )
}

/** Regiao principal da pagina: alvo do link "pular para o conteudo". */
function Main({ className, id = "conteudo", ...props }: React.ComponentProps<"main">) {
  return <main id={id} data-slot="main" className={cn("min-w-0 flex-1 outline-none", className)} tabIndex={-1} {...props} />
}

/** Coluna lateral complementar (indice, filtros, resumo). Fixa no topo ao rolar em telas largas. */
function Aside({ sticky = true, className, ...props }: React.ComponentProps<"aside"> & { sticky?: boolean }) {
  return (
    <aside
      data-slot="aside"
      className={cn("min-w-0 shrink-0", sticky && "lg:sticky lg:top-16 lg:max-h-[calc(100svh-5rem)] lg:self-start lg:overflow-y-auto", className)}
      {...props}
    />
  )
}

/** Cabecalho de pagina de aplicacao: trilha, titulo, descricao e acoes. */
function PageHeader({
  title,
  description,
  breadcrumb,
  actions,
  className,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  breadcrumb?: React.ReactNode
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <header data-slot="page-header" className={cn("flex flex-col gap-3 pb-6 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="flex min-w-0 flex-col gap-1.5">
        {breadcrumb ? <div className="text-xs text-muted-foreground">{breadcrumb}</div> : null}
        <h1 className="truncate text-xl font-semibold tracking-tight md:text-2xl">{title}</h1>
        {description ? <p className="max-w-2xl text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  )
}

export { Container, Section, Main, Aside, PageHeader }
export type { ContainerSize }
