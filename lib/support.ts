// Matriz de suporte componente x alvo. Os dados vem de lib/support-matrix.json (gerado por scripts/gen-support-matrix.mjs).
import matrix from "./support-matrix.json" with { type: "json" }
import { BASE_FEATURES, CSS_FEATURES, TAILWIND_BASE, type BrowserMin, type CssFeature } from "./css-features.ts"

export type Level = "full" | "partial" | "absent"
export type Target = "vanilla" | "css" | "react" | "next" | "vue" | "svelte" | "angular"

export const targets: { id: Target; label: string; short: string; description: string }[] = [
  { id: "vanilla", label: "HTML e JavaScript", short: "Vanilla", description: "Custom elements (`<loccal-*>`, Light DOM) via `@loccal/ui/wc` ou CDN, em HTML puro ou TypeScript." },
  { id: "css", label: "CSS puro", short: "CSS", description: "Somente `@loccal/ui/wc/styles.css` e markup com `data-slot` e `data-part`, sem JavaScript." },
  { id: "react", label: "React", short: "React", description: "Componentes React de `@loccal/ui` (Tailwind 4) e adaptadores `@loccal/react`." },
  { id: "next", label: "Next.js", short: "Next", description: "App Router: componentes de `@loccal/ui` em Client Components e `@loccal/react` em Server Components." },
  { id: "vue", label: "Vue", short: "Vue", description: "Adaptadores `@loccal/vue` (Vue 3.5+) com o mesmo markup dos custom elements." },
  { id: "svelte", label: "Svelte", short: "Svelte", description: "Adaptadores `@loccal/svelte` (Svelte 5, runes)." },
  { id: "angular", label: "Angular", short: "Angular", description: "Componentes standalone `@loccal/angular` sobre os custom elements (Angular 19+)." },
]

export const levelLabels: Record<Level, string> = { full: "Suportado", partial: "Parcial", absent: "Ausente" }

export type SupportRow = Record<Target, Level> & { client: boolean; features: string[]; /** Motivo de um nivel parcial na camada vanilla. */ note?: string }
const data = matrix as unknown as { total: number; summary: Record<Target, Record<Level, number>>; components: Record<string, SupportRow> }

export const supportSummary = data.summary
export const supportTotal = data.total
export const supportRows = data.components

export function supportOf(slug: string): SupportRow | undefined {
  return data.components[slug]
}

/** Explica um nivel que não e `full` (texto curto, para tooltip e legenda). */
export function noteFor(target: Target, level: Level, slug?: string): string | null {
  if (level === "full") return null
  const own = slug ? data.components[slug]?.note : undefined
  if (own && level === "partial" && ["vanilla", "vue", "svelte", "angular"].includes(target)) return own
  if (target === "css") return level === "partial" ? "Estilos prontos; o comportamento (abrir, foco, teclado) exige JavaScript." : "Sem CSS publicado para este componente."
  if (target === "react" || target === "next") return level === "partial" ? "Existe apenas neste repositório, fora do pacote publicado @loccal/ui 0.2.0 (copie o arquivo ou aguarde a promoção)." : null
  return "Ainda não migrado para a camada vanilla; use React ou os custom elements quando existirem."
}

export function featuresOf(slug: string): CssFeature[] {
  return (data.components[slug]?.features ?? []).map((k) => CSS_FEATURES[k]).filter(Boolean)
}

const maxMin = (items: { min: BrowserMin }[]) => {
  const pick = (k: keyof BrowserMin) => {
    const vals = items.map((i) => i.min[k])
    return vals.some((v) => v === null) ? null : Math.max(...(vals as number[]))
  }
  return { chrome: pick("chrome") as number, firefox: pick("firefox"), safari: pick("safari") }
}

/** Navegadores mínimos: camada vanilla (sem Tailwind) e caminho React + Tailwind 4. */
export const baselineVanilla = maxMin(BASE_FEATURES)
export const baselineTailwind = maxMin([...BASE_FEATURES, ...TAILWIND_BASE])

export function minBrowsersFor(slug: string, path: "vanilla" | "tailwind") {
  const base = path === "vanilla" ? BASE_FEATURES : [...BASE_FEATURES, ...TAILWIND_BASE]
  return maxMin([...base, ...(path === "tailwind" ? featuresOf(slug) : [])])
}

export const formatBrowser = (v: number | null) => (v === null ? "sem suporte" : `${v}+`)
export { BASE_FEATURES, CSS_FEATURES, TAILWIND_BASE }
