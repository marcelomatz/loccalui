import * as React from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

type Testimonial = { quote: string; name: string; role: string; initials: string }

/** Depoimentos em colunas com avatar de iniciais. */
function Testimonials({ items, className }: { items: readonly Testimonial[]; className?: string }) {
  return (
    <div data-slot="testimonials" className={cn("grid gap-4 md:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((t) => (
        <figure key={t.name} className="flex min-w-0 flex-col justify-between gap-5 rounded-xl bg-card p-5 shadow-surface">
          <blockquote className="text-sm leading-relaxed text-pretty">{t.quote}</blockquote>
          <figcaption className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>{t.initials}</AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-medium">{t.name}</span>
              <span className="truncate text-xs text-muted-foreground">{t.role}</span>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

/** Faixa de logos/nomes de clientes ou projetos, com legenda acessivel. */
function LogoCloud({ names, label, className }: { names: readonly string[]; label?: string; className?: string }) {
  return (
    <div data-slot="logo-cloud" className={cn("flex flex-col items-center gap-4", className)}>
      {label ? <p className="text-xs text-muted-foreground">{label}</p> : null}
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {names.map((n) => (
          <li key={n} className="text-sm font-semibold tracking-tight text-muted-foreground/80">{n}</li>
        ))}
      </ul>
    </div>
  )
}

export { Testimonials, LogoCloud }
export type { Testimonial }
