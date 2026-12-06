"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type MetricTone = "default" | "success" | "warning" | "destructive"

type Metric = {
  id: string
  label: string
  value: React.ReactNode
  /** Linha pequena abaixo do valor (unidade, origem, estado). */
  hint?: React.ReactNode
  tone?: MetricTone
}

const toneClass: Record<MetricTone, string> = {
  default: "text-foreground",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
}

type MetricGridProps = {
  metrics: Metric[]
  /** Colunas minimas por largura; o grid se adapta ao espaco. */
  minColumnWidth?: number
  className?: string
}

/** Grade densa de numeros de telemetria. Valores em fonte tabular para nao "pular" ao atualizar. */
function MetricGrid({ metrics, minColumnWidth = 140, className }: MetricGridProps) {
  return (
    <dl
      data-slot="metric-grid"
      style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${minColumnWidth}px, 1fr))` }}
      className={cn("grid gap-px overflow-hidden rounded-lg border bg-border", className)}
    >
      {metrics.map((m) => (
        <div key={m.id} data-metric={m.id} className="flex min-w-0 flex-col gap-0.5 bg-card px-3 py-2">
          <dt className="truncate text-[11px] text-muted-foreground">{m.label}</dt>
          <dd className={cn("truncate font-mono text-lg leading-tight font-semibold tabular", toneClass[m.tone ?? "default"])}>{m.value}</dd>
          {m.hint ? <dd className="truncate text-[11px] text-muted-foreground">{m.hint}</dd> : null}
        </div>
      ))}
    </dl>
  )
}

export { MetricGrid }
export type { Metric, MetricGridProps, MetricTone }
