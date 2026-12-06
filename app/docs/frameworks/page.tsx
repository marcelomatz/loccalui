import Link from "next/link"
import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { SupportBadge } from "@/components/site/support-badge"
import { supportSummary, supportTotal, targets } from "@/lib/support"

export const metadata = { title: "Frameworks" }

const href = (id: string) => (id === "css" ? "/docs/frameworks/css" : `/docs/frameworks/${id}`)

export default function FrameworksPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader
        eyebrow="Frameworks"
        title="Onde o Loccal UI roda"
        description="React e Next têm todos os componentes. A camada vanilla, base de HTML puro, CSS puro, Vue, Svelte e Angular, é migrada por ondas e os números abaixo são os reais."
      />
      <div className="max-w-full overflow-x-auto rounded-xl shadow-surface scrollbar-thin">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Quantidade de componentes e blocos por alvo</caption>
          <thead className="bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-medium">Alvo</th>
              <th scope="col" className="px-4 py-2.5 font-medium">Suportado</th>
              <th scope="col" className="px-4 py-2.5 font-medium">Parcial</th>
              <th scope="col" className="px-4 py-2.5 font-medium">Ausente</th>
              <th scope="col" className="px-4 py-2.5 font-medium max-md:hidden">O que é</th>
            </tr>
          </thead>
          <tbody>
            {targets.map((t) => (
              <tr key={t.id} className="border-t align-top">
                <th scope="row" className="px-4 py-2.5 font-medium">
                  <Link href={href(t.id)} className="hover:text-brand">{t.label}</Link>
                </th>
                <td className="px-4 py-2.5 tabular">{supportSummary[t.id].full}</td>
                <td className="px-4 py-2.5 tabular">{supportSummary[t.id].partial}</td>
                <td className="px-4 py-2.5 tabular">{supportSummary[t.id].absent}</td>
                <td className="px-4 py-2.5 text-muted-foreground max-md:hidden">{t.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="pt-3 text-xs text-muted-foreground">Total: {supportTotal} componentes e blocos. Dados gerados por <code>npm run matrix</code> a partir do código.</p>
      <DocSection title="Como ler os níveis">
        <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2"><SupportBadge level="full" /> Existe, está no pacote publicado e tem exemplo testado.</li>
          <li className="flex items-center gap-2"><SupportBadge level="partial" /> Existe, mas com restrição: só no repositório (fora de @loccal/ui 0.2.0) ou só estilos, sem comportamento.</li>
          <li className="flex items-center gap-2"><SupportBadge level="absent" /> Ainda não existe nesse alvo.</li>
        </ul>
      </DocSection>
      <DocSection title="Como escolher">
        <Prose>
          <p><strong>Tem React ou Next e quer a lista completa:</strong> use <code>@loccal/ui</code> (Tailwind 4).</p>
          <p><strong>Vue, Svelte, Angular ou HTML puro:</strong> use a camada vanilla; os 6 componentes migrados cobrem a base de um app desktop (botão, diálogo, seleção, abas, abas de terminal e barra de status).</p>
          <p><strong>Sem JavaScript:</strong> <code>@loccal/ui/wc/styles.css</code> estiliza <code>button</code> e <code>status-bar</code> por completo; os demais precisam de comportamento.</p>
          <p>Veja a <Link href="/docs/frameworks/matrix">matriz completa</Link>, os <Link href="/docs/frameworks/css">recursos de CSS e navegadores</Link> e a <Link href="/docs/architecture-vanilla">arquitetura da camada vanilla</Link>.</p>
        </Prose>
      </DocSection>
    </article>
  )
}
