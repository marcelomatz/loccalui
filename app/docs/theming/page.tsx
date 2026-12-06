import { CodeBlock } from "@/components/site/code-block"
import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { BrandSwatches } from "@/components/site/theme-controls"

export const metadata = { title: "Tokens & Temas" }

const swatches = [
  { token: "background", cls: "bg-background" },
  { token: "card", cls: "bg-card" },
  { token: "muted", cls: "bg-muted" },
  { token: "border", cls: "bg-border" },
  { token: "muted-foreground", cls: "bg-muted-foreground" },
  { token: "foreground", cls: "bg-foreground" },
  { token: "brand", cls: "bg-brand" },
  { token: "success", cls: "bg-success" },
  { token: "warning", cls: "bg-warning" },
  { token: "destructive", cls: "bg-destructive" },
]

const elevations = [
  { name: "Plana", cls: "shadow-[inset_0_0_0_1px_var(--hairline)]", note: "Inputs, áreas de conteúdo" },
  { name: "Superfície", cls: "shadow-surface", note: "Cards, painéis, tabelas" },
  { name: "Flutuante", cls: "shadow-floating", note: "Menus, popovers, diálogos" },
]

export default function ThemingPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader
        eyebrow="Fundamentos"
        title="Tokens & Temas"
        description="Neutros frios levemente azulados em OKLCH, um único acento e três níveis de elevação. Todo o resto deriva disso."
      />
      <DocSection title="Acento" className="pt-0">
        <Prose><p>Escolha um acento — a página inteira, incluindo foco, seleção e gráficos, se ajusta em tempo real.</p></Prose>
        <BrandSwatches />
      </DocSection>
      <DocSection title="Paleta">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {swatches.map((s) => (
            <div key={s.token} className="flex flex-col gap-2">
              <div className={`h-16 rounded-lg shadow-surface ${s.cls}`} />
              <code className="font-mono text-xs text-muted-foreground">--{s.token}</code>
            </div>
          ))}
        </div>
      </DocSection>
      <DocSection title="Elevação">
        <div className="grid gap-4 rounded-xl bg-canvas p-6 sm:grid-cols-3">
          {elevations.map((e) => (
            <div key={e.name} className={`flex h-28 flex-col justify-end gap-0.5 rounded-xl bg-card p-4 ${e.cls}`}>
              <span className="text-sm font-medium">{e.name}</span>
              <span className="text-xs text-muted-foreground">{e.note}</span>
            </div>
          ))}
        </div>
        <Prose><p>O realce especular é um <code>inset 0 1px 0</code> com <code>--highlight</code>: a borda superior capta luz como vidro usinado.</p></Prose>
      </DocSection>
      <DocSection title="Tipografia">
        <div className="flex flex-col gap-4 rounded-xl bg-card p-6 shadow-surface">
          <p className="text-4xl font-semibold tracking-tight">Geist Display</p>
          <p className="text-base leading-relaxed text-muted-foreground">Geist para texto, com ss01 e cv11 ativados para numerais e letras mais legíveis.</p>
          <p className="font-mono text-sm tabular">Geist Mono — 0123456789 R$ 48.290,00</p>
        </div>
      </DocSection>
      <DocSection title="Criando um acento">
        <CodeBlock
          lang="css"
          title="globals.css"
          code={`[data-brand="indigo"] {
  --brand: oklch(0.52 0.14 275);
  --brand-foreground: oklch(0.985 0.01 275);
}
.dark[data-brand="indigo"] {
  --brand: oklch(0.74 0.11 275);
  --brand-foreground: oklch(0.2 0.04 275);
}`}
        />
      </DocSection>
    </article>
  )
}
