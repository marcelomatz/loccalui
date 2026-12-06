import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CodeBlock } from "@/components/site/code-block"
import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { FrameworkSnippets } from "@/components/site/framework-snippets"
import { frameworks, getFramework } from "@/lib/frameworks"
import { readSource } from "@/lib/highlight"
import { getEntry } from "@/lib/registry"
import { supportRows, supportSummary, supportTotal, type Target } from "@/lib/support"

export const dynamicParams = false

export function generateStaticParams() {
  return frameworks.map((f) => ({ target: f.id }))
}

export async function generateMetadata({ params }: PageProps<"/docs/frameworks/[target]">): Promise<Metadata> {
  const { target } = await params
  const f = getFramework(target)
  return f ? { title: f.title, description: f.summary } : {}
}

export default async function FrameworkPage({ params }: PageProps<"/docs/frameworks/[target]">) {
  const { target } = await params
  const f = getFramework(target)
  if (!f) notFound()
  const id = f.id as Target
  const summary = supportSummary[id]
  const supported = Object.entries(supportRows).filter(([, r]) => r[id] === "full").map(([slug]) => slug)
  const setup = await Promise.all(f.setup.map(async (s) => ({ ...s, code: await readSource(s.file) })))
  const examples = f.snippetFile
    ? await Promise.all(
        ["button", "dialog", "select", "tabs", "terminal-tabs", "status-bar"].map(async (slug) => ({
          id: slug,
          label: getEntry(slug)?.name ?? slug,
          content: <CodeBlock code={await readSource(`packages/examples/snippets/${slug}/${f.snippetFile}`)} lang={f.snippetLang} title={`packages/examples/snippets/${slug}/${f.snippetFile}`} />,
        })),
      )
    : []

  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Frameworks" title={f.title} description={f.summary.replaceAll("`", "")} />
      <DocSection title="Instalação" className="pt-0">
        <CodeBlock lang="bash" code={f.install} />
      </DocSection>
      <DocSection title="Configuração">
        <div className="flex flex-col gap-4">
          {setup.map((s) => (
            <CodeBlock key={s.file} code={s.code} lang={s.lang} title={s.file} />
          ))}
        </div>
      </DocSection>
      {examples.length > 0 && (
        <DocSection title="Exemplos por componente">
          <FrameworkSnippets tabs={examples} />
        </DocSection>
      )}
      <DocSection title="Cobertura">
        <Prose>
          <p>
            {summary.full} de {supportTotal} componentes e blocos suportados, {summary.partial} parciais, {summary.absent} ausentes.
            {supported.length <= 12 && (
              <>
                {" "}Suportados:{" "}
                {supported.map((s, i) => (
                  <span key={s}>
                    {i > 0 && ", "}
                    <Link href={`/docs/components/${s}`}>{getEntry(s)?.name ?? s}</Link>
                  </span>
                ))}
                .
              </>
            )}{" "}
            A lista por componente está na <Link href="/docs/frameworks/matrix">matriz de suporte</Link>.
          </p>
        </Prose>
      </DocSection>
      <DocSection title="Notas">
        <ul className="flex max-w-2xl list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          {f.notes.map((n) => (
            <li key={n}>{n.split("`").map((part, i) => (i % 2 ? <code key={i} className="rounded bg-muted px-1 py-0.5 font-mono text-[12.5px] text-foreground">{part}</code> : part))}</li>
          ))}
        </ul>
      </DocSection>
    </article>
  )
}
