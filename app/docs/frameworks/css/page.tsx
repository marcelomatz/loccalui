import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { BASE_FEATURES, baselineTailwind, baselineVanilla, CSS_FEATURES, formatBrowser, supportRows, supportTotal, TAILWIND_BASE } from "@/lib/support"
import type { BrowserMin } from "@/lib/css-features"

export const metadata = { title: "Recursos de CSS e navegadores" }

const cell = (v: number | null) => <td className="px-3 py-2 tabular">{formatBrowser(v)}</td>

function Row({ label, min, note }: { label: string; min: BrowserMin; note?: string }) {
  return (
    <tr className="border-t align-top">
      <th scope="row" className="px-3 py-2 font-normal">
        {label}
        {note && <span className="block text-xs text-muted-foreground">{note}</span>}
      </th>
      {cell(min.chrome)}
      {cell(min.firefox)}
      {cell(min.safari)}
    </tr>
  )
}

function Table({ children, caption }: { children: React.ReactNode; caption: string }) {
  return (
    <div className="max-w-full overflow-x-auto rounded-xl shadow-surface scrollbar-thin">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-muted/50 text-xs text-muted-foreground">
          <tr>
            <th scope="col" className="px-3 py-2 font-medium">Recurso</th>
            <th scope="col" className="px-3 py-2 font-medium">Chrome e Edge</th>
            <th scope="col" className="px-3 py-2 font-medium">Firefox</th>
            <th scope="col" className="px-3 py-2 font-medium">Safari</th>
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

export default function CssSupportPage() {
  const counts = Object.entries(CSS_FEATURES).map(([key, f]) => ({ key, f, n: Object.values(supportRows).filter((r) => r.features.includes(key)).length }))
  return (
    <article className="max-w-4xl">
      <DocHeader
        eyebrow="Frameworks"
        title="Recursos de CSS e navegadores"
        description="O que o CSS do Loccal UI exige e a partir de qual versão cada navegador funciona. Versões são o primeiro lançamento estável do recurso."
      />
      <div className="grid gap-px overflow-hidden rounded-xl bg-border shadow-surface sm:grid-cols-2">
        <div className="flex flex-col gap-1 bg-card p-5">
          <h2 className="text-sm font-medium">Camada vanilla (sem Tailwind)</h2>
          <p className="text-sm text-muted-foreground tabular">Chrome {formatBrowser(baselineVanilla.chrome)}, Firefox {formatBrowser(baselineVanilla.firefox)}, Safari {formatBrowser(baselineVanilla.safari)}</p>
        </div>
        <div className="flex flex-col gap-1 bg-card p-5">
          <h2 className="text-sm font-medium">React com Tailwind 4</h2>
          <p className="text-sm text-muted-foreground tabular">Chrome {formatBrowser(baselineTailwind.chrome)}, Firefox {formatBrowser(baselineTailwind.firefox)}, Safari {formatBrowser(baselineTailwind.safari)}</p>
        </div>
      </div>
      <DocSection title="Base comum">
        <Prose>
          <p>Todo componente depende destes recursos: os tokens são <strong>custom properties</strong> em <code>oklch()</code>, o CSS da camada vanilla vive em <code>@layer loccal.tokens, loccal.base, loccal.components</code> e os estados usam <code>color-mix()</code> e <code>:focus-visible</code>.</p>
        </Prose>
        <Table caption="Recursos exigidos por todos os componentes">
          {BASE_FEATURES.map((f) => <Row key={f.label} label={f.label} min={f.min} />)}
        </Table>
      </DocSection>
      <DocSection title="Somente no caminho React com Tailwind 4">
        <Table caption="Recursos adicionais exigidos pelo Tailwind 4">
          {TAILWIND_BASE.map((f) => <Row key={f.label} label={f.label} min={f.min} />)}
        </Table>
      </DocSection>
      <DocSection title="Recursos por componente">
        <Prose>
          <p>Detectados no código-fonte de cada componente e usados nos {supportTotal} da matriz. A coluna final conta quantos componentes usam o recurso; a lista por componente aparece na seção “Frameworks e CSS” de cada página.</p>
        </Prose>
        <Table caption="Recursos de CSS opcionais e navegadores mínimos">
          {counts.filter((c) => c.n > 0).sort((a, b) => b.n - a.n).map(({ key, f, n }) => <Row key={key} label={f.label} min={f.min} note={`${n} ${n === 1 ? "componente" : "componentes"}`} />)}
        </Table>
      </DocSection>
      <DocSection title="Degradação">
        <Prose>
          <p>Fora da base mínima o layout permanece legível, mas sem garantias: <code>color-mix()</code> ausente remove fundos de estado (hover, destrutivo) e <code>@layer</code> ausente descarta o CSS inteiro dos componentes. Não há prefixos nem fallbacks; atualize o navegador ou o shell (WebView2 e WebKitGTK acompanham o sistema).</p>
        </Prose>
      </DocSection>
    </article>
  )
}
