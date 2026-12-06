import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { TokenTable } from "@/components/site/ds"
import { core } from "@/packages/tokens/dist/tokens"

export const metadata = { title: "Layout responsivo" }

export default function ResponsivePage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Layout responsivo" description="Mobile primeiro na web; no desktop, a janela redimensionável segue as mesmas faixas." />
      <DocSection title="Breakpoints" className="pt-0">
        <TokenTable rows={Object.entries(core.breakpoint).map(([k, v]) => [`--loccal-breakpoint-${k}`, v, k === "md" ? "Navegação lateral aparece" : k === "lg" ? "Painéis duplos" : ""])} />
      </DocSection>
      <DocSection title="Regras">
        <Prose>
          <p>Use consultas de largura mínima. Prefira consultas de contêiner (<code>@container</code>) em componentes que vivem em painéis redimensionáveis, pois a largura da janela não diz a largura do painel.</p>
          <p>Abaixo de <code>md</code>: navegação vira menu/sheet, tabelas viram listas ou rolam dentro do próprio contêiner, ações secundárias vão para um menu. Nenhuma página exige rolagem horizontal da janela com 320px de largura (WCAG 1.4.10, reflow).</p>
          <p>Zoom de texto até 200% e densidade confortável em toque são obrigatórios; o modo compacto é só para ponteiro preciso.</p>
        </Prose>
      </DocSection>
    </article>
  )
}
