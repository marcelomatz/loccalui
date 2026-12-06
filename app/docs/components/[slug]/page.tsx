import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ArrowRightIcon, MonitorIcon } from "@/components/ui/icons"
import { CodeBlock } from "@/components/site/code-block"
import { ComponentPreview } from "@/components/site/component-preview"
import { ComponentFrameworks } from "@/components/site/component-frameworks"
import { DocHeader, DocSection } from "@/components/site/doc-page"
import { StatusBadge } from "@/components/site/status-badge"
import { Badge } from "@/components/ui/badge"
import { statusOf } from "@/lib/component-status"
import { importLine } from "@/lib/contract-info"
import { readSource } from "@/lib/highlight"
import { getEntry, registry } from "@/lib/registry"

export function generateStaticParams() {
  return registry.map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: PageProps<"/docs/components/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const entry = getEntry(slug)
  return entry ? { title: entry.name, description: entry.description } : {}
}

export default async function ComponentPage({ params }: PageProps<"/docs/components/[slug]">) {
  const { slug } = await params
  const entry = getEntry(slug)
  if (!entry) notFound()

  const index = registry.findIndex((e) => e.slug === slug)
  const prev = registry[index - 1]
  const next = registry[index + 1]

  const demoSource = await readSource(`components/demos/${slug}.tsx`)
  const sourcePath = entry.source ?? `components/ui/${slug}.tsx`
  const uiSource = await readSource(sourcePath).catch(() => null)

  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow={entry.category} title={entry.name} description={entry.description}>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={statusOf(slug)} />
          {entry.desktop && (
            <Badge variant="secondary">
              <MonitorIcon />
              Pronto para Wails
            </Badge>
          )}
        </div>
      </DocHeader>

      <ComponentPreview slug={slug} code={<CodeBlock code={demoSource} title={`demos/${slug}.tsx`} />} />

      <DocSection title="Importação">
        <CodeBlock lang="ts" code={importLine(slug) ?? `// Fora do pacote publicado @loccal/ui 0.2.0: copie o arquivo para o seu projeto.
import * as Mod from "@/${sourcePath.replace(/.tsx$/, "")}"`} />
      </DocSection>

      <ComponentFrameworks slug={slug} demoSource={demoSource} />

      {uiSource && (
        <DocSection title="Código-fonte">
          <CodeBlock code={uiSource} title={sourcePath} />
        </DocSection>
      )}

      <nav aria-label="Paginação da documentação" className="mt-14 flex justify-between gap-4 border-t pt-6">
        {prev ? (
          <Link href={`/docs/components/${prev.slug}`} className="group flex flex-col gap-1 text-sm">
            <span className="flex items-center gap-1 text-xs text-muted-foreground"><ArrowLeftIcon className="size-3" />Anterior</span>
            <span className="font-medium group-hover:text-brand">{prev.name}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/docs/components/${next.slug}`} className="group flex flex-col items-end gap-1 text-sm">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">Próximo<ArrowRightIcon className="size-3" /></span>
            <span className="font-medium group-hover:text-brand">{next.name}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
