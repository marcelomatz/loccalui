import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function DocHeader({ eyebrow, title, description, children }: { eyebrow?: string; title: string; description: string; children?: ReactNode }) {
  return (
    <header className="flex flex-col gap-3 pb-8">
      {eyebrow && <p className="text-xs font-medium tracking-wide text-brand">{eyebrow}</p>}
      <h1 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h1>
      <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground">{description}</p>
      {children}
    </header>
  )
}

export function DocSection({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("flex flex-col gap-4 pt-10", className)}>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="flex max-w-2xl flex-col gap-3 text-sm leading-relaxed text-muted-foreground [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-foreground [&_strong]:font-medium [&_strong]:text-foreground">{children}</div>
}
