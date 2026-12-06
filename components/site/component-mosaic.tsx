"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowRightIcon } from "@/components/ui/icons"
import { demos } from "@/components/demos"
import { cn } from "@/lib/utils"

const tiles: { slug: string; label: string; className?: string }[] = [
  { slug: "field", label: "Field", className: "lg:row-span-2" },
  { slug: "toggle-group", label: "Segmented Control" },
  { slug: "switch", label: "Switch" },
  { slug: "stepper", label: "Stepper", className: "lg:col-span-2" },
  { slug: "tree-view", label: "Tree View", className: "lg:row-span-2" },
  { slug: "input-otp", label: "Input OTP" },
  { slug: "timeline", label: "Timeline" },
  { slug: "slider", label: "Slider" },
]

function Tile({ slug, label, className, children }: { slug: string; label: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("group flex flex-col overflow-hidden rounded-xl bg-card shadow-surface", className)}>
      <div className="flex flex-1 items-center justify-center p-6">{children}</div>
      <Link
        href={`/docs/components/${slug}`}
        className="flex h-10 items-center justify-between border-t px-4 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        {label}
        <ArrowRightIcon className="size-3 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  )
}

export function ComponentMosaic() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {tiles.map((t) => {
        const Demo = demos[t.slug]
        return (
          <Tile key={t.slug} {...t}>
            <Demo />
          </Tile>
        )
      })}
    </div>
  )
}
