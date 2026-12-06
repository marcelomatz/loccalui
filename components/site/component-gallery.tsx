"use client"

import Link from "next/link"
import * as React from "react"
import { demos } from "@/components/demos"
import { ArrowRightIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

export type GalleryGroup = {
  id: string
  label: string
  /** Quantos componentes da biblioteca pertencem a este grupo (contagem real do registro). */
  count: number
  hint: string
  items: { slug: string; name: string; description: string }[]
}

/** Galeria interativa: escolha um grupo e veja os componentes funcionando, nao so a descricao. */
export function ComponentGallery({ groups }: { groups: GalleryGroup[] }) {
  const [active, setActive] = React.useState(groups[0].id)
  const group = groups.find((g) => g.id === active) ?? groups[0]
  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-[14rem_1fr]">
      <div role="tablist" aria-label="Grupos de componentes" aria-orientation="vertical" className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {groups.map((g) => (
          <button
            key={g.id}
            role="tab"
            type="button"
            id={`gallery-tab-${g.id}`}
            aria-selected={g.id === active}
            aria-controls="gallery-panel"
            onClick={() => setActive(g.id)}
            className={cn(
              "flex shrink-0 items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/60",
              g.id === active ? "bg-card font-medium text-foreground shadow-surface" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            )}
          >
            <span className="whitespace-nowrap">{g.label}</span>
            <span className={cn("rounded-full px-1.5 font-mono text-[11px] tabular", g.id === active ? "bg-brand/12 text-brand" : "bg-muted text-muted-foreground")}>{g.count}</span>
          </button>
        ))}
      </div>
      <div id="gallery-panel" role="tabpanel" aria-labelledby={`gallery-tab-${group.id}`} className="flex min-w-0 flex-col gap-4">
        <p className="text-sm text-muted-foreground">{group.hint}</p>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {group.items.map((it) => {
            const Demo = demos[it.slug]
            return (
              <div key={`${group.id}-${it.slug}`} className="group flex min-w-0 flex-col overflow-hidden rounded-xl bg-card shadow-surface transition-shadow hover:shadow-floating">
                <div className="flex h-60 items-center justify-center overflow-hidden p-5">
                  <div className="max-h-full w-full min-w-0 overflow-auto [scrollbar-width:none]">
                    <div className="mx-auto flex w-full max-w-sm justify-center">{Demo ? <Demo /> : null}</div>
                  </div>
                </div>
                <Link href={`/docs/components/${it.slug}`} className="flex flex-col gap-0.5 border-t px-4 py-3 outline-none transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/60">
                  <span className="flex items-center justify-between text-sm font-medium">
                    {it.name}
                    <ArrowRightIcon className="size-3 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="line-clamp-1 text-xs text-muted-foreground">{it.description}</span>
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
