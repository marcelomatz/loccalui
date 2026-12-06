// Governanca: status por componente (estavel/beta/experimental) e checklist de aceitacao derivados
// de fatos auditados (lib/component-audit.json, gerado por scripts/audit-components.mjs).
import audit from "./component-audit.json" with { type: "json" }
import { getEntry } from "./registry.ts"

export type ComponentStatus = "stable" | "beta" | "experimental"

export const statusLabels: Record<ComponentStatus, { pt: string; en: string; es: string; description: string }> = {
  stable: { pt: "Estável", en: "Stable", es: "Estable", description: "API no contrato do pacote, coberta pela política de depreciação. Mudanças incompatíveis só em major." },
  beta: { pt: "Beta", en: "Beta", es: "Beta", description: "No contrato, mas a API pode receber ajustes em minor com aviso no CHANGELOG." },
  experimental: { pt: "Experimental", en: "Experimental", es: "Experimental", description: "Fora do contrato publicado. Pode mudar ou sair a qualquer versão; não use em produção sem fixar a versão." },
}

/** Sobrescritas manuais (decisão editorial). Ex.: { "terminal-view": "beta" }. */
export const statusOverrides: Record<string, ComponentStatus> = {}

export type ChecklistKey = "api" | "a11y" | "i18n" | "density" | "tests" | "demo" | "docs" | "tokens"
export const checklistItems: { key: ChecklistKey; title: string; rule: string }[] = [
  { key: "api", title: "API", rule: "Exportado e registrado no contrato (packages/ui/contract/api.json) com `since`." },
  { key: "a11y", title: "Acessibilidade", rule: "Semântica nativa ou primitiva acessível, nome acessível, teclado completo, foco visível, ARIA correta." },
  { key: "i18n", title: "i18n", rule: "Textos visíveis vêm de props `labels` com padrão pt-BR, en-US e es-ES (n/a se não há texto)." },
  { key: "density", title: "Densidade", rule: "Funciona em compacto (desktop) e confortável (web); alvo mínimo 24px; tabular-nums em números." },
  { key: "tests", title: "Testes", rule: "Lógica pura coberta por node:test; contrato e a11y verificados." },
  { key: "demo", title: "Demo", rule: "Demonstração em components/demos com estados (padrão, foco, desabilitado, erro, carregando)." },
  { key: "docs", title: "Docs", rule: "Página em /docs/components/<slug> com descrição, uso e fonte." },
  { key: "tokens", title: "Tokens", rule: "Somente tokens semânticos; nenhuma cor literal (hex/oklch/rgb) no componente." },
]

type Audit = { demo: boolean; contract: boolean; since: string | null; labels: boolean; ariaOrBaseUi: boolean; rawColors: boolean; dataSlot: boolean; testedInRepo: boolean }
const data = audit as Record<string, Audit>

export function statusOf(slug: string): ComponentStatus {
  if (statusOverrides[slug]) return statusOverrides[slug]
  const a = data[slug]
  if (!a?.contract) return "experimental"
  return getEntry(slug)?.origin === "loccal" ? "beta" : "stable"
}

export type ChecklistResult = Record<ChecklistKey, "pass" | "gap" | "na">

export function checklistOf(slug: string): ChecklistResult {
  const a = data[slug]
  const entry = getEntry(slug)
  return {
    api: a?.contract ? "pass" : "gap",
    a11y: a?.ariaOrBaseUi ? "pass" : "gap",
    i18n: a?.labels ? "pass" : "na",
    density: entry?.desktop || a?.dataSlot ? "pass" : "gap",
    tests: a?.testedInRepo ? "pass" : "gap",
    demo: a?.demo ? "pass" : "gap",
    docs: entry ? "pass" : "gap",
    tokens: a && !a.rawColors ? "pass" : "gap",
  }
}

export function auditSummary() {
  const slugs = Object.keys(data)
  const count = (s: ComponentStatus) => slugs.filter((x) => statusOf(x) === s).length
  const gaps = (k: ChecklistKey) => slugs.filter((x) => checklistOf(x)[k] === "gap").length
  return { total: slugs.length, stable: count("stable"), beta: count("beta"), experimental: count("experimental"), gaps: Object.fromEntries(checklistItems.map((i) => [i.key, gaps(i.key)])) as Record<ChecklistKey, number> }
}

export const auditedSlugs = () => Object.keys(data)
