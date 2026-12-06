import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { TokenTable } from "@/components/site/ds"
import { core } from "@/packages/tokens/dist/tokens"

export const metadata = { title: "Camadas (z-index)" }

const uses: Record<string, string> = { base: "Fluxo normal", sticky: "Cabeçalhos de tabela, barras fixas", titlebar: "TitleBar da janela", dropdown: "Menus e selects", overlay: "Scrim de diálogos e drawers", modal: "Diálogos e sheets", popover: "Popovers sobre modais", toast: "Notificações", tooltip: "Dicas", omni: "OmniCommand" }

export default function ZIndexPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Camadas (z-index)" description="Uma escala única e nomeada. Nunca use um número solto: escolha a camada pelo papel." />
      <DocSection title="Escala" className="pt-0">
        <TokenTable rows={Object.entries(core.z).map(([k, v]) => [`--loccal-z-${k}`, String(v), uses[k]])} />
        <Prose><p>Camadas de 10 em 10 deixam espaço para casos locais sem renumerar. Overlays usam portal e isolamento (<code>isolate</code>); não crie contextos de empilhamento nos contêineres da página para não prender popovers.</p></Prose>
      </DocSection>
    </article>
  )
}
