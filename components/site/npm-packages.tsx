import { Badge } from "@/components/ui/badge"
import { CopyButton } from "@/components/site/copy-button"
import { ArrowUpRightIcon } from "@/components/ui/icons"
import type { PackageInfo } from "@/lib/site-stats"
import { cn } from "@/lib/utils"

const rtf = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" })

/** "há 3 dias", "ontem"... sem dependencias. */
export function timeAgo(iso: string | null, now = Date.now()): string {
  if (!iso) return ""
  const s = Math.round((new Date(iso).getTime() - now) / 1000)
  const units: [Intl.RelativeTimeFormatUnit, number][] = [["year", 31536000], ["month", 2592000], ["day", 86400], ["hour", 3600], ["minute", 60]]
  for (const [u, n] of units) if (Math.abs(s) >= n) return rtf.format(Math.round(s / n), u)
  return "agora"
}

const role: Record<string, string> = {
  "@loccal/ui": "Componentes React, tokens e utilitários",
  "@loccal/core": "Núcleo sem framework: máquinas de estado, realce e ícones de arquivo",
  "@loccal/react": "Adaptadores React 19 e Next sobre o núcleo",
  "@loccal/vue": "Adaptadores Vue 3 sobre o núcleo",
  "@loccal/svelte": "Adaptadores Svelte 5 sobre o núcleo",
  "@loccal/angular": "Adaptadores Angular sobre o núcleo",
}

/** Cards dos pacotes publicados, com versao e downloads lidos do npm. */
export function NpmPackages({ packages, live }: { packages: PackageInfo[]; live: boolean }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {packages.map((p, i) => (
        <li key={p.name} className={cn("flex min-w-0 flex-col gap-3 rounded-xl bg-card p-5 shadow-surface", i === 0 && "lg:col-span-1 ring-1 ring-brand/30")}>
          <div className="flex items-start justify-between gap-2">
            <a href={`https://www.npmjs.com/package/${p.name}`} target="_blank" rel="noreferrer" className="group flex min-w-0 items-center gap-1 font-mono text-sm font-medium outline-none focus-visible:underline">
              <span className="truncate">{p.name}</span>
              <ArrowUpRightIcon className="size-3 shrink-0 text-muted-foreground transition-colors group-hover:text-brand" />
            </a>
            <Badge variant={i === 0 ? "brand" : "secondary"} className="font-mono">v{p.version}</Badge>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{role[p.name] ?? p.description}</p>
          <dl className="mt-auto grid grid-cols-2 gap-2 border-t pt-3 text-xs">
            <div>
              <dt className="text-muted-foreground">Downloads (7 dias)</dt>
              <dd className="font-mono text-sm tabular">{p.weeklyDownloads === null || p.weeklyDownloads === 0 ? "—" : p.weeklyDownloads.toLocaleString("pt-BR")}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{p.publishedAt ? "Publicado" : "Versões"}</dt>
              <dd className="font-mono text-sm">{p.publishedAt ? timeAgo(p.publishedAt) : p.versionCount ?? "—"}</dd>
            </div>
          </dl>
          <div className="flex items-center justify-between gap-2 rounded-md bg-canvas px-2.5 py-1.5 font-mono text-xs">
            <span className="truncate text-muted-foreground">npm i {p.name}</span>
            <CopyButton value={`npm install ${p.name}`} />
          </div>
        </li>
      ))}
      <li className="sr-only">{live ? "Dados lidos do npm" : "Dados locais: o npm não respondeu"}</li>
    </ul>
  )
}
