"use client"

import * as React from "react"
import { RefreshIcon as RefreshCwIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type ConnectionState = "disabled" | "connecting" | "online" | "degraded" | "offline"
type CircuitState = "closed" | "half-open" | "open"

type ConnectionStatusLabels = {
  disabled: string
  connecting: string
  online: string
  degraded: string
  offline: string
  test: string
  circuit: Record<CircuitState, string>
}

const DEFAULT_LABELS: ConnectionStatusLabels = {
  disabled: "Desativado",
  connecting: "Conectando",
  online: "Conectado",
  degraded: "Instável",
  offline: "Indisponível",
  test: "Testar conexão",
  circuit: { closed: "Circuito fechado", "half-open": "Circuito em teste", open: "Circuito aberto" },
}

const tone: Record<ConnectionState, string> = {
  disabled: "bg-muted-foreground/50",
  connecting: "bg-warning animate-pulse",
  online: "bg-success",
  degraded: "bg-warning",
  offline: "bg-destructive",
}

type ConnectionStatusProps = {
  state: ConnectionState
  latencyMs?: number
  /** Versao do servico remoto, por exemplo a do Ollama. */
  version?: string
  circuit?: CircuitState
  /** Mensagem de erro curta mostrada quando offline/instavel. */
  detail?: string
  onTest?: () => void
  labels?: Partial<Omit<ConnectionStatusLabels, "circuit">> & { circuit?: Partial<Record<CircuitState, string>> }
  className?: string
}

function ConnectionStatus({ state, latencyMs, version, circuit, detail, onTest, labels, className }: ConnectionStatusProps) {
  const l: ConnectionStatusLabels = { ...DEFAULT_LABELS, ...labels, circuit: { ...DEFAULT_LABELS.circuit, ...labels?.circuit } }
  return (
    <div
      data-slot="connection-status"
      data-state={state}
      className={cn("flex min-h-8 flex-wrap items-center gap-x-3 gap-y-1 text-sm", className)}
    >
      <span role="status" aria-live="polite" className="inline-flex items-center gap-2 font-medium">
        <span aria-hidden className={cn("size-2 rounded-full", tone[state])} />
        {l[state]}
      </span>
      {state === "online" || state === "degraded" ? (
        <span className="font-mono text-xs text-muted-foreground tabular">
          {version ? `v${version}` : null}
          {version && latencyMs !== undefined ? " · " : null}
          {latencyMs !== undefined ? `${Math.round(latencyMs)} ms` : null}
        </span>
      ) : null}
      {circuit && circuit !== "closed" ? (
        <span className={cn("text-xs", circuit === "open" ? "text-destructive" : "text-warning")}>{l.circuit[circuit]}</span>
      ) : null}
      {detail && (state === "offline" || state === "degraded") ? (
        <span className="min-w-0 truncate text-xs text-muted-foreground" title={detail}>
          {detail}
        </span>
      ) : null}
      {onTest ? (
        <Button type="button" size="sm" variant="outline" className="ml-auto" disabled={state === "connecting"} onClick={onTest}>
          <RefreshCwIcon className={cn(state === "connecting" && "animate-spin")} />
          {l.test}
        </Button>
      ) : null}
    </div>
  )
}

export { ConnectionStatus }
export type { ConnectionState, CircuitState, ConnectionStatusProps }
