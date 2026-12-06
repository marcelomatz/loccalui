import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CodeBlock } from "@/components/site/code-block"
import { DocSection, Prose } from "@/components/site/doc-page"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { TemplateFrame } from "@/components/site/template-frame"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeftIcon } from "@/components/ui/icons"
import { readSource } from "@/lib/highlight"
import { analyzeImports, getTemplate, templateGroups, templates } from "@/lib/templates"

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const t = getTemplate(slug)
  return t ? { title: `${t.name} — Modelos`, description: t.description } : {}
}

export default async function TemplatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const t = getTemplate(slug)
  if (!t) notFound()
  const path = `components/templates/${t.file}.tsx`
  const source = await readSource(path)
  const used = analyzeImports(source)
  const group = templateGroups.find((g) => g.id === t.group)
  const uniq = (xs: string[]) => [...new Set(xs)]
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full min-w-0 max-w-screen-xl flex-col gap-2 px-4 py-8 md:px-6 md:py-12">
        <Button variant="ghost" size="sm" className="self-start" nativeButton={false} render={<Link href="/templates" />}>
          <ArrowLeftIcon />
          Todos os modelos
        </Button>
        <header className="flex flex-col gap-3 pt-2 pb-6">
          <p className="text-xs font-medium tracking-wide text-brand">{group?.title}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">{t.name}</h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{t.description}</p>
          <div className="flex flex-wrap gap-1.5">{t.tags.map((x) => <Badge key={x} variant="secondary">{x}</Badge>)}</div>
        </header>
        <TemplateFrame slug={t.slug} name={t.name} mobile={t.mobile} labels={{ desktop: "Desktop", mobile: "Mobile", frame: "Pré-visualização" }} />
        <DocSection title="Como usar">
          <Prose>
            <p>1. Instale o Loccal UI no projeto (veja <Link href="/docs/installation" className="underline underline-offset-4">Instalação</Link>) e garanta o alias <code>@/</code> apontando para a raiz.</p>
            <p>2. Copie os componentes usados por este modelo para o seu projeto: {uniq([...used.ui, ...used.blocks]).map((m) => <code key={m} className="mr-1 inline-block max-w-full break-all">{m.replace("@/", "")}</code>)}</p>
            {used.other.length > 0 ? <p>3. Instale as dependências externas: <code>npm install {uniq(used.other).join(" ")}</code></p> : null}
            <p>{used.other.length > 0 ? "4" : "3"}. Salve o código abaixo em <code className="break-all">{path}</code> e importe o componente padrão na sua página.</p>
            <p>Todos os textos ficam no próprio arquivo: troque-os pelos seus ou conecte ao seu mecanismo de idiomas. Os blocos aceitam <code>labels</code> para rótulos acessíveis.</p>
          </Prose>
        </DocSection>
        <DocSection title="Código completo">
          <CodeBlock code={source} title={path} />
        </DocSection>
      </main>
      <SiteFooter />
    </>
  )
}
