"use client"

import * as React from "react"

import { ArrowDownIcon, SearchIcon, TrashIcon, XIcon } from "@/components/ui/icons"
import { countByLevel, filterLogs, logLevels, splitHighlight, type LogLevel, type LogLine } from "@/lib/log-filter"
import { cn } from "@/lib/utils"

type LogPanelLabels = {
  search: string
  clear: string
  follow: string
  empty: string
  noMatch: string
  clearSearch: string
  levels: Record<LogLevel, string>
}
const DEFAULT_LABELS: LogPanelLabels = {
  search: "Filtrar logs",
  clear: "Limpar",
  follow: "Seguir fim",
  empty: "Sem registros",
  noMatch: "Nenhum registro corresponde ao filtro",
  clearSearch: "Limpar busca",
  levels: { debug: "Debug", info: "Info", warn: "Aviso", error: "Erro" },
}

const levelTone: Record<LogLevel, string> = {
  debug: "text-muted-foreground",
  info: "text-foreground",
  warn: "text-warning",
  error: "text-destructive",
}
const levelTag: Record<LogLevel, string> = { debug: "DBG", info: "INF", warn: "WRN", error: "ERR" }

type LogPanelProps = {
  lines: readonly LogLine[]
  onClear?: () => void
  /** Segue o fim automaticamente enquanto o usuario nao rolar para cima. */
  follow?: boolean
  /** Formata `time` numerico (epoch ms). Padrao: HH:mm:ss.SSS local. */
  formatTime?: (ms: number) => string
  height?: string
  labels?: Partial<Omit<LogPanelLabels, "levels">> & { levels?: Partial<LogPanelLabels["levels"]> }
  className?: string
}

function defaultTime(ms: number) {
  const d = new Date(ms)
  const p = (n: number, w = 2) => String(n).padStart(w, "0")
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.${p(d.getMilliseconds(), 3)}`
}

/** Painel de logs para apps desktop: filtro por nivel e texto, destaque da busca, seguir fim e limpar. */
function LogPanel({ lines, onClear, follow = true, formatTime = defaultTime, height = "16rem", labels, className }: LogPanelProps) {
  const l: LogPanelLabels = { ...DEFAULT_LABELS, ...labels, levels: { ...DEFAULT_LABELS.levels, ...labels?.levels } }
  const [levels, setLevels] = React.useState<Set<LogLevel>>(new Set(logLevels))
  const [query, setQuery] = React.useState("")
  const [following, setFollowing] = React.useState(follow)
  const scroller = React.useRef<HTMLDivElement>(null)

  const counts = React.useMemo(() => countByLevel(lines), [lines])
  const visible = React.useMemo(() => filterLogs(lines, { levels, query }), [lines, levels, query])

  React.useLayoutEffect(() => {
    const el = scroller.current
    if (following && el) el.scrollTop = el.scrollHeight
  }, [visible, following])

  const onScroll = () => {
    const el = scroller.current
    if (!el) return
    const atEnd = el.scrollHeight - el.scrollTop - el.clientHeight < 8
    setFollowing((f) => (f === atEnd ? f : atEnd))
  }

  const toggleLevel = (level: LogLevel) =>
    setLevels((prev) => {
      const next = new Set(prev)
      if (next.has(level)) next.delete(level)
      else next.add(level)
      return next
    })

  return (
    <div data-slot="log-panel" className={cn("flex min-h-0 flex-col overflow-hidden rounded-lg border bg-card", className)}>
      <div className="flex h-8 shrink-0 items-center gap-1.5 border-b bg-sidebar px-1.5">
        <div className="relative min-w-0 flex-1">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-1.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={l.search}
            aria-label={l.search}
            className="h-6 w-full rounded-md border border-transparent bg-transparent pr-6 pl-6 text-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
          />
          {query ? (
            <button type="button" aria-label={l.clearSearch} onClick={() => setQuery("")} className="absolute top-1/2 right-1 grid size-4 -translate-y-1/2 place-items-center rounded text-muted-foreground hover:text-foreground">
              <XIcon className="size-3" />
            </button>
          ) : null}
        </div>
        <div className="flex items-center gap-0.5" role="group" aria-label="Níveis">
          {logLevels.map((level) => (
            <button
              key={level}
              type="button"
              aria-pressed={levels.has(level)}
              onClick={() => toggleLevel(level)}
              title={l.levels[level]}
              className={cn(
                "h-6 rounded px-1.5 font-mono text-[10px] tabular-nums transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                levels.has(level) ? cn("bg-muted", levelTone[level]) : "text-muted-foreground/50 line-through hover:text-muted-foreground"
              )}
            >
              {levelTag[level]} {counts[level]}
            </button>
          ))}
        </div>
        {onClear ? (
          <button type="button" aria-label={l.clear} title={l.clear} onClick={onClear} className="grid size-6 place-items-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <TrashIcon className="size-3.5" />
          </button>
        ) : null}
      </div>

      <div className="relative min-h-0 flex-1">
        <div ref={scroller} onScroll={onScroll} role="log" aria-live="off" tabIndex={0} style={{ height }} className="overflow-auto py-1 font-mono text-[11.5px] leading-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50">
          {visible.length === 0 ? (
            <p className="grid h-full place-items-center font-sans text-xs text-muted-foreground">{lines.length === 0 ? l.empty : l.noMatch}</p>
          ) : (
            visible.map((line) => (
              <div key={line.id} data-level={line.level} className="flex gap-2 px-2 hover:bg-muted/40">
                {line.time !== undefined ? <span className="shrink-0 text-muted-foreground tabular-nums">{typeof line.time === "number" ? formatTime(line.time) : line.time}</span> : null}
                <span className={cn("w-7 shrink-0", levelTone[line.level])}>{levelTag[line.level]}</span>
                {line.source ? <span className="shrink-0 text-brand">{line.source}</span> : null}
                <span className={cn("min-w-0 break-words whitespace-pre-wrap", levelTone[line.level])}>
                  {splitHighlight(line.message, query).map((part, i) =>
                    part.match ? (
                      <mark key={i} className="rounded-sm bg-warning/30 text-inherit">
                        {part.text}
                      </mark>
                    ) : (
                      <React.Fragment key={i}>{part.text}</React.Fragment>
                    )
                  )}
                </span>
              </div>
            ))
          )}
        </div>
        {!following && visible.length > 0 ? (
          <button
            type="button"
            onClick={() => setFollowing(true)}
            className="absolute right-3 bottom-2 inline-flex h-6 items-center gap-1 rounded-full border bg-popover px-2 text-[11px] text-popover-foreground shadow-floating hover:bg-muted"
          >
            <ArrowDownIcon className="size-3" />
            {l.follow}
          </button>
        ) : null}
      </div>
    </div>
  )
}

export { LogPanel }
export type { LogPanelProps, LogLine, LogLevel }
