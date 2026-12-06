import Link from "next/link"
import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { docsSections } from "@/lib/docs-structure"
import { groupedRegistry, registry } from "@/lib/registry"
import { supportSummary, supportTotal, targets } from "@/lib/support"

export const metadata = { title: "Introdução" }

const principles = [
  { title: "Acabamento antes de ornamento", body: "Hairlines de 1px, um realce especular no topo de cada superfície e sombras em camadas. Nada de gradientes decorativos." },
  { title: "Um token de acento", body: "Toda a identidade vive em --brand. Troque latão por cobalto, sálvia ou bordô sem tocar em componente nenhum." },
  { title: "Desktop é cidadão de primeira classe", body: "Title bars arrastáveis, menubar, menus de contexto, árvore e barra de status pensados para Go + Wails." },
  { title: "Acessível por padrão", body: "Primitivas acessíveis com foco gerenciado, navegação por teclado e ARIA corretos em todos os componentes." },
]

export default function DocsIntro() {
  return (
    <article className="max-w-4xl">
      <DocHeader
        eyebrow="Introdução"
        title="Um design system para interfaces que duram"
        description="Loccal UI é a biblioteca de interface: tokens próprios, primitivas acessíveis e atenção a detalhes de densidade, foco e controles nativos de janela no Windows e Linux."
      />
      <div className="grid gap-px overflow-hidden rounded-xl bg-border shadow-surface sm:grid-cols-2">
        {principles.map((p) => (
          <div key={p.title} className="flex flex-col gap-2 bg-card p-6">
            <h3 className="text-sm font-medium">{p.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </div>
      <DocSection title="O que está incluído">
        <Prose>
          <p>
            <strong>{registry.length} componentes</strong> organizados em {groupedRegistry().length} categorias, dois temas
            (<strong>Obsidian</strong> escuro e <strong>Alabaster</strong> claro), cinco acentos e blocos prontos para
            dashboards e apps desktop.
          </p>
        </Prose>
        <div className="flex flex-wrap gap-2">
          {groupedRegistry().map(({ category, items }) => (
            <Link
              key={category}
              href={`/docs/components/${items[0].slug}`}
              className="rounded-md bg-card px-3 py-1.5 text-sm shadow-surface transition-colors hover:text-brand"
            >
              {category} <span className="text-muted-foreground tabular">{items.length}</span>
            </Link>
          ))}
        </div>
      </DocSection>
      <DocSection title="Onde roda">
        <Prose>
          <p>
            Todos os {supportTotal} componentes e blocos existem em React e Next. A camada vanilla (custom elements, CSS puro, Vue, Svelte e
            Angular) cobre hoje {supportSummary.vanilla.full} componentes, e cresce por ondas. A <Link href="/docs/frameworks/matrix">matriz de suporte</Link> mostra
            cada componente por alvo, sem arredondar: suportado, parcial ou ausente.
          </p>
        </Prose>
        <div className="flex flex-wrap gap-2">
          {targets.map((t) => (
            <Link key={t.id} href={t.id === "css" ? "/docs/frameworks/css" : `/docs/frameworks/${t.id}`} className="rounded-md bg-card px-3 py-1.5 text-sm shadow-surface transition-colors hover:text-brand">
              {t.short} <span className="text-muted-foreground tabular">{supportSummary[t.id].full}/{supportTotal}</span>
            </Link>
          ))}
        </div>
      </DocSection>
      <DocSection title="Mapa da documentação">
        <div className="grid gap-px overflow-hidden rounded-xl bg-border shadow-surface sm:grid-cols-2 lg:grid-cols-3">
          {docsSections.map((s) => {
            const first = s.groups[0].items[0]
            const count = s.groups.reduce((n, g) => n + g.items.length, 0)
            return (
              <Link key={s.id} href={first.href} className="flex flex-col gap-1 bg-card p-4 transition-colors hover:bg-accent/40">
                <span className="text-sm font-medium">{s.title}</span>
                <span className="text-xs text-muted-foreground tabular">{count} {count === 1 ? "página" : "páginas"}</span>
              </Link>
            )
          })}
        </div>
      </DocSection>
    </article>
  )
}
