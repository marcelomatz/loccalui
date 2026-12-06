// Componentes estaticos (onda 1): markup + atributos, sem estado. Uma unica tabela alimenta os custom elements e os
// adaptadores React, Vue, Svelte e Angular, entao o markup e identico nos alvos.
import type { Attrs } from "./machine.ts"
import { BREADCRUMB_LABELS, PAGINATION_LABELS, SPINNER_LABELS, type SpinnerLabels, resolveLabels } from "./labels.ts"
import { DEFAULT_LOCALE, type Locale } from "./i18n.ts"

export interface PartSpec {
  tag: string
  role?: string
}
export interface StaticSpec {
  /** Elemento HTML do componente. */
  tag: string
  role?: string
  /** Sufixo de `data-slot` -> filhos: `data-slot="<slug>-<parte>"`. */
  parts?: Record<string, PartSpec>
  variants?: readonly string[]
  sizes?: readonly string[]
}

export const STATIC_SPECS = {
  badge: { tag: "span", variants: ["default", "secondary", "destructive", "outline", "success", "warning"] },
  card: {
    tag: "div",
    sizes: ["default", "sm"],
    parts: { header: { tag: "div" }, title: { tag: "div" }, description: { tag: "div" }, action: { tag: "div" }, content: { tag: "div" }, footer: { tag: "div" } },
  },
  label: { tag: "label" },
  separator: { tag: "div" },
  kbd: { tag: "kbd" },
  spinner: { tag: "span", role: "status" },
  skeleton: { tag: "div" },
  breadcrumb: { tag: "nav", parts: { list: { tag: "ol" }, item: { tag: "li" }, link: { tag: "a" }, page: { tag: "span", role: "link" }, separator: { tag: "li", role: "presentation" }, ellipsis: { tag: "span" } } },
  pagination: { tag: "nav", parts: { content: { tag: "ul" }, item: { tag: "li" }, link: { tag: "a" }, previous: { tag: "a" }, next: { tag: "a" }, ellipsis: { tag: "span" } } },
  timeline: { tag: "ol", parts: { item: { tag: "li" }, marker: { tag: "span" }, content: { tag: "div" }, title: { tag: "div" }, time: { tag: "time" }, description: { tag: "div" } } },
  "scroll-area": { tag: "div" },
  // Composicoes de desktop: so marcacao e atributos (sem filtro, selecao ou rolagem automatica).
  "log-panel": { tag: "div", role: "log", parts: { toolbar: { tag: "div" }, lines: { tag: "div" }, line: { tag: "div" }, time: { tag: "span" }, level: { tag: "span" }, message: { tag: "span" }, empty: { tag: "div" } } },
  "hash-chain": { tag: "ol", parts: { item: { tag: "li" }, label: { tag: "span" }, hash: { tag: "code" } } },
  "settings-layout": { tag: "div", parts: { nav: { tag: "nav" }, content: { tag: "div" }, section: { tag: "section" }, title: { tag: "h2" }, description: { tag: "p" } } },
  "model-list": { tag: "ul", parts: { item: { tag: "li" }, name: { tag: "span" }, meta: { tag: "span" }, badge: { tag: "span" } } },
  "command-block": { tag: "div", parts: { header: { tag: "div" }, prompt: { tag: "span" }, command: { tag: "code" }, output: { tag: "pre" }, status: { tag: "span" } } },
  "ai-panel": { tag: "div", parts: { header: { tag: "div" }, messages: { tag: "div", role: "log" }, message: { tag: "div" }, input: { tag: "div" } } },
  "pane-tree": { tag: "div", parts: { split: { tag: "div" }, pane: { tag: "div" } } },
  scrollable: { tag: "div", role: "region", variants: ["thin", "desktop", "hidden", "shadow", "track"] },
  "split-button": { tag: "div", role: "group" },
  // Blocos de layout (so marcacao e CSS).
  container: { tag: "div", sizes: ["default","sm","lg","full"], parts: { section: { tag: "section" }, main: { tag: "main" }, aside: { tag: "aside" }, header: { tag: "header" }, title: { tag: "h1" }, description: { tag: "p" }, actions: { tag: "div" } } },
  "site-footer": { tag: "footer", parts: { brand: { tag: "div" }, columns: { tag: "div" }, column: { tag: "div" }, title: { tag: "div" }, link: { tag: "a" }, legal: { tag: "div" } } },
  hero: { tag: "section", variants: ["centered","split"], parts: { badge: { tag: "div" }, title: { tag: "h1" }, description: { tag: "p" }, actions: { tag: "div" }, media: { tag: "div" } } },
  "feature-grid": { tag: "div", parts: { item: { tag: "div" }, icon: { tag: "div" }, title: { tag: "div" }, description: { tag: "div" } } },
  pricing: { tag: "div", parts: { plan: { tag: "div" }, name: { tag: "div" }, price: { tag: "div" }, description: { tag: "div" }, features: { tag: "ul" }, feature: { tag: "li" }, action: { tag: "div" } } },
  cta: { tag: "section", parts: { title: { tag: "h2" }, description: { tag: "p" }, actions: { tag: "div" } } },
  testimonials: { tag: "section", parts: { item: { tag: "figure" }, quote: { tag: "blockquote" }, author: { tag: "figcaption" }, logos: { tag: "div" }, logo: { tag: "div" } } },
  faq: { tag: "div", parts: { item: { tag: "details" }, question: { tag: "summary" }, answer: { tag: "div" } } },
  "status-page": { tag: "div", parts: { icon: { tag: "div" }, title: { tag: "h1" }, description: { tag: "p" }, actions: { tag: "div" } } },
  "docs-layout": { tag: "div", parts: { nav: { tag: "nav" }, article: { tag: "article" }, toc: { tag: "aside" }, title: { tag: "div" }, link: { tag: "a" } } },
  "app-shell": { tag: "div", parts: { sidebar: { tag: "aside" }, topbar: { tag: "header" }, content: { tag: "main" } } },
  "desktop-shell": { tag: "div", parts: { titlebar: { tag: "header" }, ribbon: { tag: "div" }, body: { tag: "main" }, statusbar: { tag: "footer" } } },
  "site-header": { tag: "header", parts: { brand: { tag: "div" }, nav: { tag: "nav" }, link: { tag: "a" }, actions: { tag: "div" } } },
  sidebar: { tag: "aside", sizes: ["default","rail"], parts: { group: { tag: "div" }, label: { tag: "div" }, item: { tag: "a" }, footer: { tag: "div" } } },
  "settings-page": { tag: "div", parts: { nav: { tag: "nav" }, section: { tag: "section" }, title: { tag: "h2" }, description: { tag: "p" }, footer: { tag: "div" } } },
  "auth-page": { tag: "div", parts: { card: { tag: "div" }, title: { tag: "h1" }, description: { tag: "p" }, form: { tag: "form" }, footer: { tag: "div" } } },
  stepper: { tag: "ol", parts: { item: { tag: "li" }, indicator: { tag: "span" }, title: { tag: "div" }, description: { tag: "div" } } },
  progress: { tag: "div", role: "progressbar", parts: { indicator: { tag: "div" } } },
  input: { tag: "input" },
  textarea: { tag: "textarea" },
  slider: { tag: "input" },
  alert: { tag: "div", role: "alert", variants: ["default", "destructive", "success", "warning"], parts: { title: { tag: "div" }, description: { tag: "div" } } },
  avatar: { tag: "span", sizes: ["default", "sm", "lg"], parts: { image: { tag: "img" }, fallback: { tag: "span" } } },
  empty: {
    tag: "div",
    parts: { header: { tag: "div" }, media: { tag: "div" }, title: { tag: "div" }, description: { tag: "div" }, content: { tag: "div" } },
  },
  stat: { tag: "div", parts: { label: { tag: "div" }, value: { tag: "div" }, delta: { tag: "div" }, hint: { tag: "div" } } },
  table: {
    tag: "table",
    parts: { header: { tag: "thead" }, body: { tag: "tbody" }, footer: { tag: "tfoot" }, row: { tag: "tr" }, head: { tag: "th" }, cell: { tag: "td" }, caption: { tag: "caption" } },
  },
  field: { tag: "div", parts: { label: { tag: "label" }, description: { tag: "p" }, error: { tag: "p", role: "alert" } } },
  "input-group": { tag: "div", role: "group", parts: { addon: { tag: "div" } } },
  "button-group": { tag: "div", role: "group" },
  "connection-status": { tag: "span", role: "status", variants: ["connected", "connecting", "disconnected", "error"] },
  "metric-grid": { tag: "div", parts: { item: { tag: "div" } } },
  "window-frame": { tag: "div", parts: { titlebar: { tag: "div" }, title: { tag: "div" }, actions: { tag: "div" }, body: { tag: "div" } } },
} as const satisfies Record<string, StaticSpec>

export type StaticSlug = keyof typeof STATIC_SPECS

export interface StaticOptions {
  variant?: string
  size?: string
  orientation?: "horizontal" | "vertical"
  /** progress: valor atual (undefined/null = indeterminado). */
  value?: number | null
  max?: number
  decorative?: boolean
  invalid?: boolean
  locale?: Locale
  labels?: Partial<SpinnerLabels> & { breadcrumb?: string; pagination?: string }
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

/** Percentual 0-100 de um progress (ou undefined se indeterminado). */
export function progressPercent(value: number | null | undefined, max = 100): number | undefined {
  if (value === null || value === undefined || Number.isNaN(value) || max <= 0) return undefined
  return clamp((value / max) * 100, 0, 100)
}

/** Atributos do elemento raiz do componente. */
export function getStaticProps(slug: StaticSlug, o: StaticOptions = {}): Attrs {
  const spec = STATIC_SPECS[slug] as StaticSpec
  const attrs: Attrs = { "data-slot": slug }
  if (spec.role) attrs.role = spec.role
  if (spec.variants) attrs["data-variant"] = o.variant ?? spec.variants[0]
  if (spec.sizes) attrs["data-size"] = o.size ?? spec.sizes[0]
  switch (slug) {
    case "separator": {
      const vertical = o.orientation === "vertical"
      attrs["data-orientation"] = vertical ? "vertical" : "horizontal"
      if (o.decorative === false) {
        attrs.role = "separator"
        attrs["aria-orientation"] = vertical ? "vertical" : undefined
      } else attrs.role = "none"
      break
    }
    case "spinner":
      attrs["aria-label"] = resolveLabels(SPINNER_LABELS, o.locale ?? DEFAULT_LOCALE, o.labels).loading
      break
    case "progress": {
      const max = o.max ?? 100
      const pct = progressPercent(o.value, max)
      attrs["aria-valuemin"] = 0
      attrs["aria-valuemax"] = max
      attrs["aria-valuenow"] = pct === undefined ? undefined : o.value!
      attrs["data-state"] = pct === undefined ? "indeterminate" : pct >= 100 ? "complete" : "loading"
      attrs["data-value"] = pct === undefined ? undefined : Math.round(pct)
      break
    }
    case "slider":
      attrs.type = "range"
      attrs["aria-invalid"] = o.invalid ? "true" : undefined
      break
    case "input":
    case "textarea":
      attrs["aria-invalid"] = o.invalid ? "true" : undefined
      break
    case "button-group":
    case "input-group":
      attrs["data-orientation"] = o.orientation === "vertical" ? "vertical" : "horizontal"
      break
    case "breadcrumb":
      attrs["aria-label"] = resolveLabels(BREADCRUMB_LABELS, o.locale ?? DEFAULT_LOCALE, o.labels).breadcrumb
      break
    case "pagination":
      attrs["aria-label"] = resolveLabels(PAGINATION_LABELS, o.locale ?? DEFAULT_LOCALE, o.labels).pagination
      break
    case "scrollable":
      attrs["data-orientation"] = o.orientation === "horizontal" ? "horizontal" : "vertical"
      attrs.tabindex = 0
      break
    case "scroll-area":
      attrs["data-orientation"] = o.orientation ?? "vertical"
      attrs.tabindex = 0
      break
    case "connection-status":
      attrs["aria-live"] = "polite"
      break
  }
  return attrs
}

/** Atributos de uma parte (`card-header`, `table-row`...). */
/** `state` (stepper-item): "complete" | "current" | "upcoming". */
export function getPartProps(slug: StaticSlug, part: string, o: { state?: string } = {}): Attrs {
  const spec = STATIC_SPECS[slug] as StaticSpec
  const p = spec.parts?.[part]
  if (!p) throw new Error(`parte desconhecida: ${slug}.${part}`)
  const attrs: Attrs = { "data-slot": `${slug}-${part}` }
  if (p.role) attrs.role = p.role
  if (slug === "breadcrumb" && part === "page") Object.assign(attrs, { "aria-disabled": "true", "aria-current": "page" })
  if ((slug === "breadcrumb" && part === "separator") || part === "marker") attrs["aria-hidden"] = "true"
  if (o.state !== undefined && !(slug === "stepper" && part === "item")) attrs["data-state"] = o.state
  if (slug === "stepper" && part === "item") {
    attrs["data-state"] = o.state ?? "upcoming"
    if (o.state === "current") attrs["aria-current"] = "step"
  }
  if (slug === "stepper" && part === "indicator") attrs["aria-hidden"] = "true"
  if (slug === "pagination" && part === "ellipsis") attrs["aria-hidden"] = "true"
  return attrs
}

/** Estilo do indicador do progress, como string CSS (largura em %). Indeterminado: sem estilo. */
export function progressIndicatorStyle(value: number | null | undefined, max = 100): string | undefined {
  const pct = progressPercent(value, max)
  return pct === undefined ? undefined : `width:${pct}%`
}

/** Lista plana de componentes: [slug, tag do elemento raiz, tag da parte ou undefined, parte]. */
export function staticEntries(): { slug: StaticSlug; part?: string; tag: string }[] {
  const out: { slug: StaticSlug; part?: string; tag: string }[] = []
  for (const slug of Object.keys(STATIC_SPECS) as StaticSlug[]) {
    const spec = STATIC_SPECS[slug] as StaticSpec
    out.push({ slug, tag: spec.tag })
    for (const [part, p] of Object.entries(spec.parts ?? {})) out.push({ slug, part, tag: p.tag })
  }
  return out
}

const pascal = (s: string) => s.split("-").map((w) => w[0]!.toUpperCase() + w.slice(1)).join("")

/** Nome do componente nos adaptadores: ("card", "header") -> "CardHeader". */
export function componentName(slug: string, part?: string): string {
  return pascal(slug) + (part ? pascal(part) : "")
}
/** Tag do custom element: ("card", "header") -> "loccal-card-header". */
export function elementTag(slug: string, part?: string): string {
  return "loccal-" + slug + (part ? "-" + part : "")
}
