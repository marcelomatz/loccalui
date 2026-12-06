import Link from "next/link"
import { Fragment } from "react"
import { CodeBlock } from "@/components/site/code-block"
import { parseInline, parseMarkdown, resolveDocLink } from "@/lib/markdown"

function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((p, i) => {
        if (p.kind === "code") return <code key={i} className="rounded bg-muted px-1 py-0.5 font-mono text-[12.5px] text-foreground">{p.text}</code>
        if (p.kind === "strong") return <strong key={i} className="font-medium text-foreground">{p.text}</strong>
        if (p.kind === "em") return <em key={i}>{p.text}</em>
        if (p.kind === "link") {
          const href = resolveDocLink(p.href!)
          if (!href) return <Fragment key={i}>{p.text}</Fragment>
          return href.startsWith("/") || href.startsWith("#")
            ? <Link key={i} href={href} className="text-brand underline-offset-4 hover:underline">{p.text}</Link>
            : <a key={i} href={href} className="text-brand underline-offset-4 hover:underline" rel="noreferrer">{p.text}</a>
        }
        return <Fragment key={i}>{p.text}</Fragment>
      })}
    </>
  )
}

/** Renderiza Markdown do repositorio com os mesmos estilos das paginas de documentacao. */
export async function Markdown({ source }: { source: string }) {
  const blocks = parseMarkdown(source)
  return (
    <div className="flex max-w-3xl flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
      {await Promise.all(
        blocks.map(async (b, i) => {
          switch (b.type) {
            case "heading": {
              if (b.level === 1) return null
              const Tag = (`h${Math.min(b.level + 0, 4)}`) as "h2" | "h3" | "h4"
              const cls = b.level === 2 ? "mt-8 text-xl font-semibold tracking-tight text-foreground" : "mt-4 text-base font-semibold text-foreground"
              return <Tag key={i} id={b.id} className={`${cls} scroll-mt-20`}><Inline text={b.text} /></Tag>
            }
            case "paragraph":
              return <p key={i}><Inline text={b.text} /></p>
            case "list": {
              const Tag = b.ordered ? "ol" : "ul"
              return <Tag key={i} className={`${b.ordered ? "list-decimal" : "list-disc"} flex flex-col gap-1 pl-5`}>{b.items.map((it, j) => <li key={j}><Inline text={it} /></li>)}</Tag>
            }
            case "table":
              return (
                <div key={i} className="max-w-full overflow-x-auto rounded-lg shadow-surface scrollbar-thin">
                  <table className="w-full text-left text-[13px]">
                    <thead className="bg-muted/50 text-foreground"><tr>{b.head.map((c, j) => <th key={j} className="px-3 py-2 font-medium"><Inline text={c} /></th>)}</tr></thead>
                    <tbody>{b.rows.map((r, j) => <tr key={j} className="border-t">{r.map((c, k) => <td key={k} className="px-3 py-2 align-top"><Inline text={c} /></td>)}</tr>)}</tbody>
                  </table>
                </div>
              )
            case "code":
              return <CodeBlock key={i} code={b.code} lang={b.lang === "text" ? "txt" : b.lang} />
            case "quote":
              return <blockquote key={i} className="border-l-2 border-brand pl-4"><Inline text={b.text} /></blockquote>
            case "hr":
              return <hr key={i} className="my-4" />
          }
        }),
      )}
    </div>
  )
}
