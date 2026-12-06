import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { DoDont, TokenTable } from "@/components/site/ds"
import { core } from "@/packages/tokens/dist/tokens"

export const metadata = { title: "Tipografia" }

const sizes = Object.entries(core.font.size)
const usage: Record<string, string> = { "2xs": "Legendas de StatusBar, kbd", xs: "Rótulos densos, metadados", sm: "Corpo desktop compacto", base: "Corpo web e controles", md: "Texto longo", lg: "Subtítulos", xl: "Títulos de seção", "2xl": "Títulos de página", "3xl": "Display", "4xl": "Display grande" }

export default function TypographyPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Tipografia" description="Geist para interface e Geist Mono para código, atalhos e números. Escala modular curta, pesos limitados e números tabulares onde o alinhamento importa." />
      <DocSection title="Famílias" className="pt-0">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-card p-5 shadow-surface"><p className="font-sans text-2xl">Geist Sans</p><p className="mt-2 text-xs text-muted-foreground">--loccal-font-family-sans: interface. Fallback: Segoe UI, Cantarell, Noto Sans.</p></div>
          <div className="rounded-xl bg-card p-5 shadow-surface"><p className="font-mono text-2xl">Geist Mono</p><p className="mt-2 text-xs text-muted-foreground">--loccal-font-family-mono: código, kbd, hashes, métricas. Fallback: Cascadia Mono.</p></div>
        </div>
      </DocSection>
      <DocSection title="Escala">
        <div className="flex flex-col gap-3 rounded-xl bg-card p-5 shadow-surface">
          {sizes.map(([k, v]) => (
            <div key={k} className="flex items-baseline gap-4 border-b pb-3 last:border-0 last:pb-0">
              <code className="w-12 shrink-0 font-mono text-xs text-muted-foreground">{k}</code>
              <span style={{ fontSize: v }} className="truncate">Auditoria de comandos 0123456789</span>
            </div>
          ))}
        </div>
        <TokenTable rows={sizes.map(([k, v]) => [`--loccal-font-size-${k}`, `${v} (${parseFloat(v) * 16}px)`, usage[k] ?? ""])} />
      </DocSection>
      <DocSection title="Pesos, altura de linha e tracking">
        <TokenTable
          rows={[
            ...Object.entries(core.font.weight).map(([k, v]) => [`--loccal-font-weight-${k}`, String(v), k === "regular" ? "Texto corrido" : k === "medium" ? "Rótulos, botões, itens de menu" : "Títulos"]),
            ...Object.entries(core.font.leading).map(([k, v]) => [`--loccal-font-leading-${k}`, String(v), k === "tight" ? "Títulos grandes" : k === "snug" ? "Títulos e linhas densas" : k === "normal" ? "Corpo" : "Texto longo"]),
            ...Object.entries(core.font.tracking).map(([k, v]) => [`--loccal-font-tracking-${k}`, v, k === "tight" ? "Títulos acima de 24px" : k === "wide" ? "Rótulos em caixa-alta, raros" : "Padrão"]),
          ]}
        />
      </DocSection>
      <DocSection title="Números tabulares">
        <Prose><p>Todo número que muda ou fica em coluna (tabelas, métricas, tamanhos, horas, StatusBar) usa <code>tabular-nums</code>, via o utilitário <code>tabular</code>.</p></Prose>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-card p-4 font-sans text-sm shadow-surface"><p className="mb-2 text-xs text-muted-foreground">Proporcional</p><p>1.111,11</p><p>8.888,88</p></div>
          <div className="rounded-xl bg-card p-4 font-sans text-sm tabular-nums shadow-surface"><p className="mb-2 text-xs text-muted-foreground">tabular-nums</p><p>1.111,11</p><p>8.888,88</p></div>
        </div>
        <DoDont doText="Alinhar valores monetários e contagens à direita com tabular-nums." dontText="Usar peso 700 ou mais, ou três tamanhos diferentes no mesmo painel denso." />
      </DocSection>
      <DocSection title="Regras de uso">
        <Prose>
          <p>Linhas de texto longo ficam entre 60 e 80 caracteres (<code>max-w-2xl</code>). O usuário deve poder ampliar o texto em 200% sem perda de conteúdo: use <code>rem</code>, nunca <code>px</code> para tamanho de fonte. Textos em outros idiomas podem ser 30% mais longos: prefira <code>text-balance</code>, quebra e <code>min-w-0</code> a larguras fixas.</p>
        </Prose>
      </DocSection>
    </article>
  )
}
