import Link from "next/link"
import { CodeBlock } from "@/components/site/code-block"
import { DocSection } from "@/components/site/doc-page"
import { FrameworkSnippets, type SnippetTab } from "@/components/site/framework-snippets"
import { SupportBadge } from "@/components/site/support-badge"
import { readSource } from "@/lib/highlight"
import { formatBrowser, levelLabels, minBrowsersFor, noteFor, supportOf, targets, featuresOf, type Target } from "@/lib/support"

const snippetFile: Partial<Record<Target, { file: string; lang: string }>> = {
  vanilla: { file: "html.html", lang: "html" },
  css: { file: "css.html", lang: "html" },
  vue: { file: "vue.vue", lang: "vue" },
  svelte: { file: "svelte.svelte", lang: "svelte" },
  angular: { file: "angular.ts", lang: "ts" },
}

/** Secao "Frameworks e CSS" de cada pagina de componente: suporte por alvo, codigo por alvo e recursos de CSS. */
export async function ComponentFrameworks({ slug, demoSource }: { slug: string; demoSource: string }) {
  const row = supportOf(slug)
  if (!row) return null
  const tabs: SnippetTab[] = []
  for (const t of targets) {
    const level = row[t.id]
    let content
    const snippet = snippetFile[t.id]
    if (level !== "absent" && snippet) {
      const code = await readSource(`packages/examples/snippets/${slug}/${snippet.file}`).catch(() => null)
      content = code ? <CodeBlock code={code} lang={snippet.lang} title={`packages/examples/snippets/${slug}/${snippet.file}`} /> : null
    } else if ((t.id === "react" || t.id === "next") && level !== "absent") {
      content = (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">
            {t.id === "next"
              ? row.client
                ? "Este componente usa estado e eventos: importe-o em um arquivo com \"use client\" no App Router. O código é o mesmo da aba React."
                : "Funciona em Server Components do App Router sem \"use client\". O código é o mesmo da aba React."
              : "Componente de @loccal/ui (Tailwind 4). Veja o código da demonstração abaixo."}
          </p>
          {t.id === "react" && <CodeBlock code={demoSource} title={`components/demos/${slug}.tsx`} />}
        </div>
      )
    }
    if (!content) {
      content = (
        <p className="rounded-lg bg-muted/40 p-4 text-sm text-muted-foreground">
          {levelLabels[level]}. {noteFor(t.id, level, slug) ?? ""} Veja a <Link href="/docs/frameworks/matrix" className="text-brand hover:underline">matriz de suporte</Link>.
        </p>
      )
    } else if (level === "partial") {
      content = (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">Parcial. {noteFor(t.id, level, slug)}</p>
          {content}
        </div>
      )
    }
    tabs.push({ id: t.id, label: t.short, content })
  }
  const feats = featuresOf(slug)
  const tw = minBrowsersFor(slug, "tailwind")
  const wc = minBrowsersFor(slug, "vanilla")
  const hasWc = row.vanilla !== "absent"
  return (
    <DocSection title="Frameworks e CSS">
      <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Suporte por alvo">
        {targets.map((t) => (
          <li key={t.id} className="flex items-center gap-1.5 text-sm">
            <span className="text-muted-foreground">{t.short}</span>
            <SupportBadge level={row[t.id]} target={t.id} slug={slug} />
          </li>
        ))}
      </ul>
      <FrameworkSnippets tabs={tabs} defaultTab="react" />
      <div className="rounded-lg bg-muted/40 p-4 text-sm leading-relaxed text-muted-foreground">
        <p>
          <strong className="font-medium text-foreground">Recursos de CSS:</strong>{" "}
          {feats.length ? feats.map((f) => f.label).join(", ") : "nenhum além da base comum"}. A base comum é custom properties, <code>@layer</code>, <code>oklch()</code>, <code>color-mix()</code> e <code>:focus-visible</code>.
        </p>
        <p className="mt-2">
          <strong className="font-medium text-foreground">Navegadores mínimos:</strong> React com Tailwind 4: Chrome {formatBrowser(tw.chrome)}, Firefox {formatBrowser(tw.firefox)}, Safari {formatBrowser(tw.safari)}.
          {hasWc && ` Camada vanilla: Chrome ${formatBrowser(wc.chrome)}, Firefox ${formatBrowser(wc.firefox)}, Safari ${formatBrowser(wc.safari)}.`}{" "}
          Detalhes em <Link href="/docs/frameworks/css" className="text-brand hover:underline">Recursos de CSS e navegadores</Link>.
        </p>
      </div>
    </DocSection>
  )
}
