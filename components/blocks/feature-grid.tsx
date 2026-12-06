import * as React from "react"
import { cn } from "@/lib/utils"

type Feature = { icon?: React.ReactNode; title: React.ReactNode; description: React.ReactNode; href?: string }

type FeatureGridProps = {
  items: readonly Feature[]
  columns?: 2 | 3 | 4
  className?: string
}

const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }

/** Grade de recursos com hairlines de 1px entre as celulas. */
function FeatureGrid({ items, columns = 3, className }: FeatureGridProps) {
  return (
    <ul data-slot="feature-grid" className={cn("grid gap-px overflow-hidden rounded-xl bg-border shadow-surface", cols[columns], className)}>
      {items.map((f, i) => {
        const body = (
          <>
            {f.icon ? <span className="flex size-8 items-center justify-center rounded-lg bg-brand/10 text-brand [&_svg]:size-4">{f.icon}</span> : null}
            <h3 className="text-sm font-medium">{f.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
          </>
        )
        return (
          <li key={i} className="min-w-0 bg-card">
            {f.href ? (
              <a href={f.href} className="flex h-full flex-col gap-2 p-5 transition-colors hover:bg-muted/50">{body}</a>
            ) : (
              <div className="flex h-full flex-col gap-2 p-5">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export { FeatureGrid }
export type { Feature }
