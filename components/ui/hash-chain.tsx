"use client"

import * as React from "react"
import { LinkIcon, ShieldAlertIcon, ShieldCheckIcon, ShieldQuestionIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

type HashChainEntry = {
  sequence: number
  event: string
  /** Recurso ou ator, por exemplo "pty.command". */
  source?: string
  payload?: string
  hash: string
  prevHash: string
  /** Epoca em ms. */
  timestampMs?: number
}

type HashChainStatus = "unknown" | "verifying" | "valid" | "invalid"

type HashChainLabels = {
  title: string
  length: string // marcador {n}
  head: string
  verify: string
  verifying: string
  unknown: string
  valid: string
  invalid: string
  empty: string
  copyHash: string
}

const DEFAULT_LABELS: HashChainLabels = {
  title: "Cadeia de auditoria",
  length: "{n} elos",
  head: "Topo",
  verify: "Verificar",
  verifying: "Verificando…",
  unknown: "Não verificada",
  valid: "Íntegra",
  invalid: "Quebrada",
  empty: "Nenhum elo registrado.",
  copyHash: "Copiar hash",
}

type HashChainProps = {
  entries: HashChainEntry[]
  /** Quantidade total de elos (a lista pode mostrar apenas os mais recentes). */
  total?: number
  head?: string
  status?: HashChainStatus
  /** Indice (sequence) do primeiro elo invalido, destacado na lista. */
  invalidSequence?: number
  onVerify?: () => void
  /** Conteudo extra sob o cabecalho, por exemplo o relatorio da verificacao. */
  children?: React.ReactNode
  labels?: Partial<HashChainLabels>
  className?: string
}

const short = (h: string) => (h.length > 12 ? `${h.slice(0, 6)}…${h.slice(-4)}` : h)

const statusMeta: Record<HashChainStatus, { icon: React.ComponentType<{ className?: string }>; tone: string }> = {
  unknown: { icon: ShieldQuestionIcon, tone: "text-muted-foreground" },
  verifying: { icon: ShieldQuestionIcon, tone: "text-muted-foreground" },
  valid: { icon: ShieldCheckIcon, tone: "text-success" },
  invalid: { icon: ShieldAlertIcon, tone: "text-destructive" },
}

/** Lista de elos SHA-256 encadeados (cada elo aponta para o anterior) com status e verificacao sob demanda. */
function HashChain({ entries, total, head, status = "unknown", invalidSequence, onVerify, children, labels, className }: HashChainProps) {
  const l = { ...DEFAULT_LABELS, ...labels }
  const { icon: StatusIcon, tone } = statusMeta[status]
  const count = total ?? entries.length
  const copy = (h: string) => void navigator.clipboard?.writeText(h).catch(() => {})

  return (
    <section data-slot="hash-chain" data-status={status} className={cn("flex min-w-0 flex-col gap-2", className)}>
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h3 className="flex items-center gap-1.5 text-sm font-medium">
          <LinkIcon className="size-4 text-muted-foreground" />
          {l.title}
        </h3>
        <span className="font-mono text-xs text-muted-foreground tabular">{l.length.replace("{n}", String(count))}</span>
        <span role="status" className={cn("flex items-center gap-1 text-xs font-medium", tone)}>
          <StatusIcon className="size-4" />
          {status === "verifying" ? l.verifying : l[status]}
        </span>
        {onVerify ? (
          <Button size="sm" variant="outline" className="ml-auto" disabled={status === "verifying"} onClick={onVerify}>
            {status === "verifying" ? <Spinner /> : <ShieldCheckIcon />}
            {l.verify}
          </Button>
        ) : null}
      </header>
      {head ? (
        <p className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <span>{l.head}</span>
          <button type="button" title={l.copyHash} aria-label={`${l.copyHash}: ${head}`} onClick={() => copy(head)} className="rounded px-1 text-foreground hover:bg-accent">
            {short(head)}
          </button>
        </p>
      ) : null}
      {children}
      {entries.length === 0 ? (
        <p className="py-3 text-center text-xs text-muted-foreground">{l.empty}</p>
      ) : (
        <ol className="flex flex-col divide-y rounded-lg border text-xs">
          {entries.map((e) => (
            <li
              key={e.sequence}
              data-invalid={invalidSequence === e.sequence}
              className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-3 px-3 py-1.5 data-[invalid=true]:bg-destructive/10"
            >
              <span className="font-mono text-muted-foreground tabular">#{e.sequence}</span>
              <span className="min-w-0 truncate">
                <span className="font-medium">{e.event}</span>
                {e.source ? <span className="ml-2 text-muted-foreground">{e.source}</span> : null}
                {e.payload ? <code className="ml-2 font-mono text-muted-foreground">{e.payload}</code> : null}
              </span>
              <button type="button" title={`${l.copyHash}: ${e.hash}`} onClick={() => copy(e.hash)} className="rounded px-1 font-mono text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground">
                {short(e.hash)}
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export { HashChain }
export type { HashChainEntry, HashChainProps, HashChainStatus }
