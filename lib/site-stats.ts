// Fonte unica dos numeros do site: contagens locais (registro, contrato, icones, modelos) e dados vivos do npm.
// As contagens locais vem do proprio codigo, entao nunca ficam defasadas; o npm e consultado no servidor
// (revalidado a cada hora) e, se estiver indisponivel (build offline, limite de requisicoes), cai para as versoes locais.
import contract from "../packages/ui/contract/api.json" with { type: "json" }
import core from "../packages/core/package.json" with { type: "json" }
import ui from "../packages/ui/package.json" with { type: "json" }
import react from "../packages/react/package.json" with { type: "json" }
import vue from "../packages/vue/package.json" with { type: "json" }
import svelte from "../packages/svelte/package.json" with { type: "json" }
import angular from "../packages/angular/package.json" with { type: "json" }
import { iconEntries } from "./icon-data.ts"
import { registry } from "./registry.ts"
import { templates } from "./templates.ts"

type ContractModule = { exports: Record<string, { kind: string }> }

export type PackageInfo = {
  name: string
  description: string
  /** Versao do codigo-fonte neste repositorio. */
  localVersion: string
  /** Ultima versao publicada no npm (igual a local quando o npm esta indisponivel). */
  version: string
  /** Downloads dos ultimos 7 dias (so com dados vivos). */
  weeklyDownloads: number | null
  /** Data (ISO) da ultima publicacao. */
  publishedAt: string | null
  versionCount: number | null
}

export type ReleaseInfo = { version: string; date: string }

export type NpmSnapshot = {
  /** true quando os dados vieram do npm agora; false = versoes locais. */
  live: boolean
  fetchedAt: string
  packages: PackageInfo[]
  /** Ultimas versoes de @loccal/ui, da mais nova para a mais antiga. */
  releases: ReleaseInfo[]
}

const local = [core, ui, react, vue, svelte, angular].map((p) => ({ name: p.name, description: p.description ?? "", version: p.version }))
// A ordem da lista e a da pagina: o pacote principal primeiro.
const order = ["@loccal/ui", "@loccal/core", "@loccal/react", "@loccal/vue", "@loccal/svelte", "@loccal/angular"]
const sortedLocal = [...local].sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name))

/** Versao de @loccal/ui neste repositorio (cabecalho e instalacao). */
export const uiVersion: string = ui.version

/** Contagens locais da biblioteca. */
export function libraryStats() {
  const blocks = registry.filter((e) => e.category === "Blocos").length
  const modules = contract.modules as unknown as Record<string, ContractModule>
  const exportsCount = Object.values(modules).reduce((n, m) => n + Object.values(m.exports).filter((e) => e.kind !== "type").length, 0)
  return {
    components: registry.length - blocks,
    blocks,
    icons: iconEntries().length,
    templates: templates.length,
    modules: Object.keys(modules).length,
    exports: exportsCount,
    packages: local.length,
    locales: 3,
  }
}

const REGISTRY = "https://registry.npmjs.org"
const DOWNLOADS = "https://api.npmjs.org/downloads/point/last-week"

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(6000), headers: { accept: "application/json" } })
    return res.ok ? ((await res.json()) as T) : null
  } catch {
    return null
  }
}

type RegistryDoc = { "dist-tags"?: { latest?: string }; time?: Record<string, string>; versions?: Record<string, unknown> }

/** Le o npm para cada pacote publicado; devolve as versoes locais quando nada responde. */
export async function getNpmSnapshot(): Promise<NpmSnapshot> {
  const results = await Promise.all(
    sortedLocal.map(async (p) => {
      const [doc, dl] = await Promise.all([getJson<RegistryDoc>(`${REGISTRY}/${p.name.replace("/", "%2f")}`), getJson<{ downloads?: number }>(`${DOWNLOADS}/${p.name}`)])
      return { p, doc, dl }
    })
  )
  const live = results.some((r) => r.doc?.["dist-tags"]?.latest)
  const packages: PackageInfo[] = results.map(({ p, doc, dl }) => {
    const latest = doc?.["dist-tags"]?.latest
    return {
      name: p.name,
      description: p.description,
      localVersion: p.version,
      version: latest ?? p.version,
      weeklyDownloads: typeof dl?.downloads === "number" ? dl.downloads : null,
      publishedAt: latest ? (doc?.time?.[latest] ?? null) : null,
      versionCount: doc?.versions ? Object.keys(doc.versions).filter((v) => !v.includes("-")).length : null,
    }
  })
  const uiDoc = results.find((r) => r.p.name === "@loccal/ui")?.doc
  const releases: ReleaseInfo[] = uiDoc?.time
    ? Object.entries(uiDoc.time)
        .filter(([v]) => /^\d+\.\d+\.\d+$/.test(v))
        .map(([version, date]) => ({ version, date }))
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 6)
    : []
  return { live, fetchedAt: new Date().toISOString(), packages, releases }
}
