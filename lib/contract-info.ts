// Leitura do contrato publico (packages/ui/contract/api.json) para as paginas de componente.
import contract from "../packages/ui/contract/api.json" with { type: "json" }

type Mod = { since: string; exports: Record<string, { kind: string; since: string }> }
const modules = contract.modules as unknown as Record<string, Mod>

/** Exports de valor (nao tipos) do modulo `@loccal/ui/<slug>`, ou null se o modulo nao esta no pacote. */
export function publishedExports(slug: string): { names: string[]; since: string } | null {
  const m = modules[slug]
  if (!m) return null
  const names = Object.entries(m.exports).filter(([, e]) => e.kind !== "type").map(([n]) => n)
  return { names, since: m.since }
}

export function importLine(slug: string): string | null {
  const p = publishedExports(slug)
  if (!p || p.names.length === 0) return null
  const shown = p.names.slice(0, 8)
  const more = p.names.length > shown.length ? `, /* +${p.names.length - shown.length} */` : ""
  return `import { ${shown.join(", ")}${more} } from "@loccal/ui/${slug}"`
}
