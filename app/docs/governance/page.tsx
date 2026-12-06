import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { TokenTable } from "@/components/site/ds"
import { StatusBadge } from "@/components/site/status-badge"
import audit from "@/lib/component-audit.json"
import { auditSummary, auditedSlugs, checklistItems, statusLabels, statusOf, type ComponentStatus } from "@/lib/component-status"
import { getEntry } from "@/lib/registry"

export const metadata = { title: "Governança" }

const order: ComponentStatus[] = ["stable", "beta", "experimental"]

export default function GovernancePage() {
  const sum = auditSummary()
  const slugs = auditedSlugs().filter((s) => getEntry(s))
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Design system" title="Governança" description="Como um componente entra, evolui e sai. Regras simples, verificáveis e aplicadas igualmente a quem contribui de dentro e de fora." />
      <DocSection title="Critérios de aceite" className="pt-0">
        <Prose><p>Um componente só vira <strong>estável</strong> quando cumpre todos os itens. Os itens marcados como verificáveis são checados por <code>npm run audit:components</code> e pelos testes.</p></Prose>
        <TokenTable head={["Item", "Critério"]} rows={checklistItems.map((i) => [i.title, i.rule])} />
        <Prose><p>Hoje, entre {sum.total} componentes auditados, as lacunas por item são: {checklistItems.map((i) => `${i.title} ${sum.gaps[i.key]}`).join(", ")}.</p></Prose>
      </DocSection>
      <DocSection title="Status">
        <TokenTable head={["Status", "Significado"]} rows={order.map((s) => [statusLabels[s].pt, statusLabels[s].description])} />
        <Prose><p>Regra atual: <em>estável</em> é componente consolidado no contrato; <em>beta</em> é componente recente no contrato, cuja API ainda pode receber ajustes; <em>experimental</em> é qualquer coisa fora do contrato publicado. Sobrescritas editoriais ficam em <code>lib/component-status.ts</code>. Totais: {sum.stable} estáveis, {sum.beta} beta, {sum.experimental} experimentais.</p></Prose>
        <div className="overflow-x-auto rounded-xl bg-card shadow-surface">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b text-xs text-muted-foreground"><th scope="col" className="px-4 py-2 font-medium">Componente</th><th scope="col" className="px-4 py-2 font-medium">Status</th><th scope="col" className="px-4 py-2 font-medium">Desde</th></tr></thead>
            <tbody>
              {slugs.map((s) => (
                <tr key={s} className="border-b last:border-0">
                  <th scope="row" className="px-4 py-1.5 text-left font-medium">{getEntry(s)?.name}</th>
                  <td className="px-4 py-1.5"><StatusBadge status={statusOf(s)} /></td>
                  <td className="px-4 py-1.5 font-mono text-xs tabular-nums text-muted-foreground">{auditedSince(s)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>
      <DocSection title="Política de depreciação">
        <Prose>
          <p>1. <strong>Anunciar</strong>: marcar com <code>@deprecated</code> (TSDoc) indicando o substituto, registrar no CHANGELOG. A API continua funcionando.</p>
          <p>2. <strong>Janela mínima</strong>: duas versões minor ou 90 dias, o que for maior, antes de qualquer remoção. Durante a janela, avisos de desenvolvimento no console (não em produção).</p>
          <p>3. <strong>Remover</strong>: somente em versão major, com guia de migração. Tokens e variáveis CSS seguem a mesma regra: nenhum nome ou valor público muda sem passar por 1 e 2.</p>
          <p>4. <strong>Experimentais</strong> não têm garantia, mas mudanças relevantes entram no CHANGELOG.</p>
          <p>Evolução é aditiva por padrão: preferir uma prop nova, uma variante nova ou um token novo a alterar o comportamento existente. O contrato (<code>packages/ui/contract/api.json</code>) falha o build se algo público sumir. Um campo <code>deprecated</code> no contrato é uma evolução planejada.</p>
        </Prose>
      </DocSection>
      <DocSection title="Fluxo de proposta">
        <Prose>
          <p>Proposta com caso de uso em pelo menos dois apps (sem duplicação), esboço de API, estados e densidades; revisão de acessibilidade e i18n; implementação com demo e testes; entra como <em>experimental</em>, vira <em>beta</em> ao entrar no contrato e <em>estável</em> ao cumprir o checklist completo e permanecer uma minor sem mudança de API.</p>
        </Prose>
      </DocSection>
    </article>
  )
}

function auditedSince(slug: string) {
  return (audit as Record<string, { since: string | null }>)[slug]?.since ?? "-"
}
