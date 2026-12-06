import * as React from "react"
import { CheckIcon } from "@/components/ui/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type PricingPlan = {
  name: string
  price: string
  /** Sufixo do preco, ex.: "/mes". */
  period?: string
  description?: string
  features: readonly string[]
  cta: { label: string; href: string }
  highlighted?: boolean
  badge?: string
}

/** Tabela de planos: um cartao por plano, com destaque opcional. */
function Pricing({ plans, className }: { plans: readonly PricingPlan[]; className?: string }) {
  return (
    <div data-slot="pricing" className={cn("grid gap-4 md:grid-cols-2 lg:grid-cols-3", className)}>
      {plans.map((p) => (
        <div key={p.name} data-highlighted={p.highlighted ? "" : undefined} className="flex min-w-0 flex-col gap-5 rounded-xl bg-card p-6 shadow-surface data-[highlighted]:ring-2 data-[highlighted]:ring-brand/60">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-medium">{p.name}</h3>
              {p.badge ? <Badge variant="brand">{p.badge}</Badge> : null}
            </div>
            {p.description ? <p className="text-sm text-muted-foreground">{p.description}</p> : null}
          </div>
          <p className="flex items-baseline gap-1">
            <span className="text-3xl font-semibold tracking-tight tabular">{p.price}</span>
            {p.period ? <span className="text-sm text-muted-foreground">{p.period}</span> : null}
          </p>
          <Button variant={p.highlighted ? "default" : "outline"} nativeButton={false} render={<a href={p.cta.href} />}>
            {p.cta.label}
          </Button>
          <ul className="flex flex-col gap-2 border-t pt-4">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-success" />
                <span className="min-w-0">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export { Pricing }
export type { PricingPlan }
