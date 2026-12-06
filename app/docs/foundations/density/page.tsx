import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { Callout, TokenTable } from "@/components/site/ds"
import { core } from "@/packages/tokens/dist/tokens"

export const metadata = { title: "Densidade" }

const chrome = [
  { k: "titlebar", label: "TitleBar", note: "Arrastável à esquerda e à direita do OmniCommand" },
  { k: "ribbon", label: "Ribbon", note: "Barra de ações do contexto atual" },
  { k: "statusbar", label: "StatusBar", note: "Telemetria real, tabular-nums" },
] as const

export default function DensityPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Densidade" description="Dois modos: web confortável e desktop compacto. O cromo da janela tem alturas fixas, contrato do sistema, para que todos os apps pareçam o mesmo programa." />
      <DocSection title="Cromo da janela" className="pt-0">
        <div className="overflow-hidden rounded-xl bg-card shadow-surface" aria-label="Maquete de proporção do cromo">
          {chrome.map((c) => (
            <div key={c.k} className="flex items-center justify-between border-b bg-muted/50 px-4 text-xs last:border-0" style={{ height: core.density[c.k] }}>
              <span className="font-medium">{c.label}</span>
              <span className="font-mono tabular-nums text-muted-foreground">{core.density[c.k]}</span>
            </div>
          ))}
          <div className="h-24 p-4 text-xs text-muted-foreground">Área de conteúdo</div>
        </div>
        <TokenTable rows={chrome.map((c) => [`--loccal-density-${c.k}`, core.density[c.k], c.note])} />
      </DocSection>
      <DocSection title="Controles e linhas">
        <TokenTable
          head={["Token", "Valor", "Quando"]}
          rows={[
            ["--loccal-density-control-compact", core.density["control-compact"], "Desktop: toolbars, painéis laterais"],
            ["--loccal-density-control-default", core.density["control-default"], "Padrão (h-8)"],
            ["--loccal-density-control-comfortable", core.density["control-comfortable"], "Web e toque"],
            ["--loccal-density-row-compact", core.density["row-compact"], "Tabelas e árvores no desktop"],
            ["--loccal-density-row-comfortable", core.density["row-comfortable"], "Tabelas na web"],
            ["--loccal-density-hit-target-min", core.density["hit-target-min"], "Alvo mínimo (WCAG 2.2, 2.5.8)"],
          ]}
        />
      </DocSection>
      <DocSection title="Regras">
        <Prose>
          <p>Sem cards gigantes nem rolagem horizontal no desktop. Em apps Wails use controles compactos e linhas de 28px; na web, confortáveis. Dispositivos de toque sempre usam o modo confortável. Texto nunca abaixo de 11px (<code>2xs</code>), e só em StatusBar e kbd.</p>
        </Prose>
        <Callout title="Contrato">Os valores 38px, 44px e 24px são verificados em <code>npm test</code>. Mudar um deles é uma mudança incompatível para todos os consumidores.</Callout>
      </DocSection>
    </article>
  )
}
