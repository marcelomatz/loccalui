import Link from "next/link"
import { DocHeader } from "@/components/site/doc-page"
import { SupportBadge } from "@/components/site/support-badge"
import { groupedRegistry } from "@/lib/registry"
import { supportRows, supportSummary, supportTotal, targets } from "@/lib/support"

export const metadata = { title: "Matriz de suporte" }

export default function MatrixPage() {
  return (
    <article className="max-w-5xl">
      <DocHeader
        eyebrow="Frameworks"
        title="Matriz de suporte"
        description="Cada componente e bloco por alvo. Gerada por script a partir do código, do contrato e dos adaptadores; nada é preenchido à mão."
      />
      <div className="flex flex-wrap gap-x-5 gap-y-2 pb-6" aria-label="Legenda">
        <SupportBadge level="full" />
        <SupportBadge level="partial" />
        <SupportBadge level="absent" />
        <span className="text-xs text-muted-foreground">Passe o mouse sobre um ícone para ver o motivo.</span>
      </div>
      <div role="region" aria-label="Matriz de suporte" tabIndex={0} className="max-w-full overflow-x-auto rounded-xl shadow-surface scrollbar-thin outline-none focus-visible:ring-2 focus-visible:ring-ring/60">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <caption className="sr-only">Suporte por componente e alvo</caption>
          <thead className="sticky top-0 z-10 bg-muted text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 py-2.5 font-medium">Componente</th>
              {targets.map((t) => (
                <th key={t.id} scope="col" className="px-2 py-2.5 text-center font-medium" title={t.description.replaceAll("`", "")}>{t.short}</th>
              ))}
            </tr>
            <tr className="border-t text-[11px]">
              <th scope="row" className="px-3 py-1.5 font-medium">Suportados</th>
              {targets.map((t) => (
                <td key={t.id} className="px-2 py-1.5 text-center tabular">{supportSummary[t.id].full}/{supportTotal}</td>
              ))}
            </tr>
          </thead>
          {groupedRegistry().map(({ category, items }) => (
            <tbody key={category}>
              <tr className="border-t bg-muted/30">
                <th scope="colgroup" colSpan={targets.length + 1} className="px-3 py-1.5 text-xs font-medium text-foreground">{category}</th>
              </tr>
              {items.map((e) => {
                const row = supportRows[e.slug]
                return (
                  <tr key={e.slug} className="border-t">
                    <th scope="row" className="px-3 py-1.5 font-normal">
                      <Link href={`/docs/components/${e.slug}`} className="hover:text-brand">{e.name}</Link>
                    </th>
                    {targets.map((t) => (
                      <td key={t.id} className="px-2 py-1.5 text-center">
                        <SupportBadge level={row[t.id]} target={t.id} slug={e.slug} compact />
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          ))}
        </table>
      </div>
      <p className="pt-4 text-xs text-muted-foreground">
        Regenerar: <code>npm run matrix</code>. Recursos de CSS por componente e navegadores mínimos em <Link href="/docs/frameworks/css" className="text-brand hover:underline">Recursos de CSS e navegadores</Link>.
      </p>
    </article>
  )
}
