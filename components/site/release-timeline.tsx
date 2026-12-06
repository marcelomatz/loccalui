import type { ReleaseInfo } from "@/lib/site-stats"
import { timeAgo } from "@/components/site/npm-packages"

const fmt = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" })

/** Linha do tempo das ultimas publicacoes de @loccal/ui, lida do npm. */
export function ReleaseTimeline({ releases }: { releases: ReleaseInfo[] }) {
  if (releases.length === 0) return <p className="text-sm text-muted-foreground">O histórico de versões aparece quando o npm responde.</p>
  return (
    <ol className="relative flex flex-col gap-0 border-l pl-6">
      {releases.map((r, i) => (
        <li key={r.version} className="relative flex flex-wrap items-baseline gap-x-3 gap-y-0.5 pb-5 last:pb-0">
          <span aria-hidden className={`absolute top-1.5 -left-[1.9rem] size-2.5 rounded-full ring-4 ring-background ${i === 0 ? "bg-brand" : "bg-border"}`} />
          <span className="font-mono text-sm font-medium">v{r.version}</span>
          {i === 0 ? <span className="rounded-full bg-brand/12 px-2 text-[11px] font-medium text-brand">atual</span> : null}
          <time dateTime={r.date} className="text-xs text-muted-foreground">{fmt.format(new Date(r.date))} · {timeAgo(r.date)}</time>
        </li>
      ))}
    </ol>
  )
}
