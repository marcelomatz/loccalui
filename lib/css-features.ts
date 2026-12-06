// Recursos de CSS usados pelos componentes e suporte minimo de navegadores (versao do primeiro lancamento estavel).
// Fonte unica: usada por scripts/gen-support-matrix.mjs (deteccao por componente) e pelas paginas de /docs/frameworks.
export type BrowserMin = { chrome: number; firefox: number | null; safari: number | null }
export type CssFeature = { label: string; min: BrowserMin; re: RegExp }

// Alem da base comum a todos os componentes (custom properties, oklch, @layer, color-mix, @property), cada chave abaixo e detectada no codigo-fonte do componente.
export const CSS_FEATURES: Record<string, CssFeature> = {
  has: { label: ":has()", min: { chrome: 105, firefox: 121, safari: 15.4 }, re: /(?:^|[\s"'`:])(?:group-|peer-)?has-\[/ },
  container: { label: "Container queries", min: { chrome: 105, firefox: 110, safari: 16 }, re: /@container|(?<![\w-])@(?:xs|sm|md|lg|xl|2xl|3xl)[:/]/ },
  backdrop: { label: "backdrop-filter", min: { chrome: 76, firefox: 103, safari: 9 }, re: /backdrop-(?:blur|filter|saturate)/ },
  starting: { label: "@starting-style", min: { chrome: 117, firefox: 129, safari: 17.5 }, re: /starting:/ },
  fieldSizing: { label: "field-sizing", min: { chrome: 123, firefox: null, safari: null }, re: /field-sizing/ },
  textWrap: { label: "text-wrap: balance e pretty", min: { chrome: 117, firefox: 121, safari: 17.5 }, re: /text-(?:balance|pretty)/ },
  keyframes: { label: "@keyframes e animation", min: { chrome: 43, firefox: 16, safari: 9 }, re: /animate-(?:in|out|accordion|spin|pulse|caret)|fade-(?:in|out)|zoom-(?:in|out)|slide-(?:in|out)/ },
  dvh: { label: "Unidades dvh", min: { chrome: 108, firefox: 101, safari: 15.4 }, re: /\bdvh\b|-dvh\b|\bh-dvh|min-h-dvh|max-h-dvh|\d+dvh/ },
  scrollbar: { label: "scrollbar-width e scrollbar-color", min: { chrome: 121, firefox: 64, safari: 18.2 }, re: /scrollbar-(?:thin|none|hidden|gutter|color|width|desktop|slim)/ },
  snap: { label: "Scroll snap", min: { chrome: 69, firefox: 68, safari: 11 }, re: /\bsnap-/ },
  aspect: { label: "aspect-ratio", min: { chrome: 88, firefox: 89, safari: 15 }, re: /\baspect-/ },
  supports: { label: "@supports", min: { chrome: 28, firefox: 22, safari: 9 }, re: /supports-/ },
  nth: { label: ":nth-child()", min: { chrome: 4, firefox: 3.5, safari: 3.1 }, re: /(?<![\w-])nth-/ },
  is: { label: ":is() (seletores *: e **:)", min: { chrome: 88, firefox: 78, safari: 14 }, re: /(?:^|[\s"'`])\*{1,2}:/ },
  dark: { label: "Tema escuro por classe .dark", min: { chrome: 1, firefox: 1, safari: 1 }, re: /(?<![\w-])dark:/ },
  tabular: { label: "font-variant-numeric", min: { chrome: 52, firefox: 34, safari: 9.1 }, re: /tabular-nums|slashed-zero|lining-nums/ },
  sticky: { label: "position: sticky", min: { chrome: 56, firefox: 32, safari: 13 }, re: /(?<![\w-])sticky(?![\w-])/ },
  grid: { label: "CSS Grid", min: { chrome: 57, firefox: 52, safari: 10.1 }, re: /(?<![\w-])(?:inline-)?grid(?:-cols-|-rows-|\b)/ },
}
export const BASE_FEATURES: { label: string; min: BrowserMin }[] = [
  { label: "Custom properties (--loccal-*, tokens)", min: { chrome: 49, firefox: 31, safari: 9.1 } },
  { label: "@layer", min: { chrome: 99, firefox: 97, safari: 15.4 } },
  { label: "oklch()", min: { chrome: 111, firefox: 113, safari: 15.4 } },
  { label: "color-mix()", min: { chrome: 111, firefox: 113, safari: 16.2 } },
  { label: ":focus-visible", min: { chrome: 86, firefox: 85, safari: 15.4 } },
]
export const TAILWIND_BASE: { label: string; min: BrowserMin }[] = [
  { label: "@property", min: { chrome: 85, firefox: 128, safari: 16.4 } },
  { label: "Propriedades de transformacao individuais (translate, scale, rotate)", min: { chrome: 104, firefox: 72, safari: 14.1 } },
]

