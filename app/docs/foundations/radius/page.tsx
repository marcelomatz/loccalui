import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { TokenTable } from "@/components/site/ds"

export const metadata = { title: "Raio" }

const radii = [
  { k: "sm", f: "0.6 x", use: "Itens de menu, kbd, badges pequenos" },
  { k: "md", f: "0.8 x", use: "Botões xs/sm, itens de lista" },
  { k: "lg", f: "1 x", use: "Botões, inputs, popovers" },
  { k: "xl", f: "1.4 x", use: "Cards, diálogos" },
  { k: "2xl", f: "1.8 x", use: "Painéis grandes, sheets" },
]

export default function RadiusPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Raio" description="Um único valor de referência, --radius (0.625rem), gera toda a escala. Ajustar um app inteiro é mudar uma variável." />
      <DocSection title="Escala" className="pt-0">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {radii.map((r) => (
            <div key={r.k} className="flex flex-col gap-2">
              <div className="h-20 bg-card shadow-surface" style={{ borderRadius: `var(--radius-${r.k})` }} />
              <code className="font-mono text-xs">radius-{r.k}</code>
            </div>
          ))}
        </div>
        <TokenTable rows={radii.map((r) => [`--radius-${r.k}`, `${r.f} --radius`, r.use])} />
      </DocSection>
      <DocSection title="Regras">
        <Prose>
          <p>Elementos aninhados reduzem o raio pelo padding: raio interno = raio externo menos o espaçamento. Chips e avatares usam <code>--loccal-radius-full</code>. Janelas maximizadas e painéis encostados na borda da janela têm raio 0 nos cantos coincidentes.</p>
        </Prose>
      </DocSection>
    </article>
  )
}
