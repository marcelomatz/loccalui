import Link from "next/link"
import { DocHeader } from "@/components/site/doc-page"
import { foundations } from "@/lib/foundations"

export const metadata = { title: "Fundamentos" }

export default function FoundationsIndex() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Design system" title="Fundamentos" description="As decisões de base do Loccal UI. Cada página documenta o papel, os tokens (fonte única em @loccal/tokens) e as regras de uso." />
      <ul className="grid gap-px overflow-hidden rounded-xl bg-border shadow-surface sm:grid-cols-2">
        {foundations.map((f) => (
          <li key={f.slug} className="bg-card">
            <Link href={`/docs/foundations/${f.slug}`} className="flex h-full flex-col gap-1 p-5 transition-colors hover:bg-accent focus-visible:bg-accent">
              <span className="text-sm font-medium">{f.title}</span>
              <span className="text-sm text-muted-foreground">{f.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  )
}
