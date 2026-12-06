import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { TokenTable } from "@/components/site/ds"
import { core } from "@/packages/tokens/dist/tokens"

export const metadata = { title: "Espaçamento e grid" }

const space = Object.entries(core.space)

export default function SpacingPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Espaçamento e grid" description="Tudo é múltiplo de 4px (com meio passo de 2px para ajustes finos). O espaçamento comunica proximidade: itens relacionados ficam mais perto do que itens sem relação." />
      <DocSection title="Escala" className="pt-0">
        <div className="flex flex-col gap-2 rounded-xl bg-card p-5 shadow-surface">
          {space.map(([k, v]) => (
            <div key={k} className="flex items-center gap-4">
              <code className="w-10 shrink-0 font-mono text-xs text-muted-foreground">{k.replace("_", ".")}</code>
              <span className="h-3 rounded-sm bg-brand" style={{ width: v }} />
              <span className="font-mono text-xs tabular-nums text-muted-foreground">{v}</span>
            </div>
          ))}
        </div>
        <TokenTable rows={space.map(([k, v]) => [`--loccal-space-${k}`, v, k === "1" || k === "2" ? "Entre ícone e texto, dentro de controles" : k === "4" ? "Padding de painel" : k === "6" ? "Entre seções de um painel" : ""])} />
      </DocSection>
      <DocSection title="Regras de ritmo">
        <TokenTable
          head={["Contexto", "Desktop compacto", "Web confortável"]}
          rows={[
            ["Entre ícone e rótulo", "4px a 6px", "8px"],
            ["Padding de controle (horizontal)", "8px a 10px", "12px"],
            ["Entre campos de formulário", "12px", "16px a 20px"],
            ["Padding de card/painel", "12px a 16px", "20px a 24px"],
            ["Entre seções", "24px", "40px a 64px"],
          ]}
        />
      </DocSection>
      <DocSection title="Grid">
        <Prose>
          <p>Web: contêiner máximo de <code>1536px</code> (<code>max-w-screen-2xl</code>) com gutters de 16px (base) e 24px (md+). Conteúdo de leitura usa no máximo <code>max-w-4xl</code>. Colunas: 4 no mobile, 8 no tablet, 12 no desktop, com gap de 16px a 24px.</p>
          <p>Desktop (Wails): sem contêiner máximo; a janela é preenchida por painéis redimensionáveis (<code>Resizable</code>). Padding externo de 0 nas bordas da janela e de 12px dentro de painéis.</p>
        </Prose>
        <div className="grid grid-cols-4 gap-2 rounded-xl bg-canvas p-4 sm:grid-cols-12" aria-hidden>
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className={`h-10 rounded-sm bg-brand/20 ${i >= 4 ? "hidden sm:block" : ""}`} />
          ))}
        </div>
      </DocSection>
    </article>
  )
}
