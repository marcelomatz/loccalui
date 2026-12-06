import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { TokenTable } from "@/components/site/ds"
import { core } from "@/packages/tokens/dist/tokens"

export const metadata = { title: "Elevação e bordas" }

const levels = [
  { k: "flat", cls: "shadow-[var(--loccal-shadow-flat)]", name: "Plana", note: "Inputs e áreas de conteúdo" },
  { k: "surface", cls: "shadow-surface", name: "Superfície", note: "Cards, painéis, tabelas" },
  { k: "floating", cls: "shadow-floating", name: "Flutuante", note: "Menus, popovers, diálogos" },
]

export default function ElevationPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Elevação e bordas" description="Três níveis. Profundidade vem de hairlines de 1px, um realce especular no topo e sombras suaves em camadas, nunca de bordas grossas." />
      <DocSection title="Níveis" className="pt-0">
        <div className="grid gap-4 rounded-xl bg-canvas p-6 sm:grid-cols-3">
          {levels.map((l) => (
            <div key={l.k} className={`flex h-28 flex-col justify-end gap-0.5 rounded-xl bg-card p-4 ${l.cls}`}>
              <span className="text-sm font-medium">{l.name}</span>
              <span className="text-xs text-muted-foreground">{l.note}</span>
            </div>
          ))}
        </div>
        <TokenTable head={["Token", "Valor"]} rows={levels.map((l) => [`--loccal-shadow-${l.k}`, (core.shadow as Record<string, string>)[l.k]])} />
      </DocSection>
      <DocSection title="Bordas e hairlines">
        <TokenTable
          rows={[
            ["--loccal-border-width-hairline", "1px", "Separadores e contornos de superfície (via --hairline)"],
            ["--loccal-border-width-focus", "2px", "Anel de foco (ring-3 com 50% de opacidade no componente)"],
            ["--loccal-border-width-strong", "2px", "Alto contraste e seleção"],
            ["--border / --input", "cor", "Divisórias e campos; no alto contraste atingem 3:1"],
          ]}
        />
        <Prose>
          <p>Hairlines são decorativos: o componente interativo precisa ser identificável também por preenchimento, texto ou foco. Isso não vale para o tema de alto contraste, onde <code>--border</code> e <code>--input</code> cumprem 3:1.</p>
          <p>Em tema escuro a sombra perde efeito; o realce especular (<code>--highlight</code>) e o hairline carregam a elevação.</p>
        </Prose>
      </DocSection>
    </article>
  )
}
