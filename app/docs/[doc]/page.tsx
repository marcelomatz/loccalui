import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { DocHeader } from "@/components/site/doc-page"
import { Markdown } from "@/components/site/markdown"
import { markdownDocs } from "@/lib/docs-structure"
import { readSource } from "@/lib/highlight"

// Paginas geradas a partir dos arquivos .md do repositorio (docs/ e packages/ui/docs/). Nada e duplicado: a fonte e o proprio arquivo.
export const dynamicParams = false

export function generateStaticParams() {
  return markdownDocs.map((d) => ({ doc: d.slug }))
}

export async function generateMetadata({ params }: PageProps<"/docs/[doc]">): Promise<Metadata> {
  const { doc } = await params
  const d = markdownDocs.find((x) => x.slug === doc)
  return d ? { title: d.title, description: d.description } : {}
}

export default async function MarkdownDocPage({ params }: PageProps<"/docs/[doc]">) {
  const { doc } = await params
  const d = markdownDocs.find((x) => x.slug === doc)
  if (!d) notFound()
  const source = await readSource(d.file)
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Documentação" title={d.title} description={d.description} />
      <Markdown source={source} />
      <p className="mt-10 font-mono text-xs text-muted-foreground">Fonte: {d.file}</p>
    </article>
  )
}
