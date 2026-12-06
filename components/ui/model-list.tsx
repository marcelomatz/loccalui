"use client"

import * as React from "react"
import { SearchIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { formatBytes } from "@/lib/format"

type ModelInfo = {
  name: string
  sizeBytes?: number
  family?: string
  parameterSize?: string
  quantization?: string
}

type ModelListLabels = {
  search: string
  enableAll: string
  disableAll: string
  enabled: string
  defaultModel: string
  unavailable: string
  empty: string
  noMatch: string
  summary: string // marcadores {enabled} e {total}
}

const DEFAULT_LABELS: ModelListLabels = {
  search: "Filtrar modelos",
  enableAll: "Habilitar visíveis",
  disableAll: "Desabilitar visíveis",
  enabled: "Habilitar modelo",
  defaultModel: "Modelo padrão",
  unavailable: "Não instalado",
  empty: "Nenhum modelo instalado.",
  noMatch: "Nenhum modelo corresponde ao filtro.",
  summary: "{enabled} de {total} habilitados",
}

type ModelListProps = {
  /** Modelos instalados no servidor. */
  models: ModelInfo[]
  /** Nomes habilitados pelo usuario. Nomes que nao estao em `models` aparecem como nao instalados. */
  enabled: string[]
  defaultModel?: string
  onEnabledChange: (names: string[]) => void
  onDefaultChange?: (name: string) => void
  labels?: Partial<ModelListLabels>
  className?: string
}

type Row = ModelInfo & { installed: boolean }

function ModelList({ models, enabled, defaultModel, onEnabledChange, onDefaultChange, labels, className }: ModelListProps) {
  const l = { ...DEFAULT_LABELS, ...labels }
  const [query, setQuery] = React.useState("")

  const rows: Row[] = React.useMemo(() => {
    const installed = new Set(models.map((m) => m.name))
    const ghosts = enabled.filter((n) => !installed.has(n)).map((name) => ({ name, installed: false }))
    return [...models.map((m) => ({ ...m, installed: true })), ...ghosts]
  }, [models, enabled])

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? rows.filter((r) => r.name.toLowerCase().includes(q) || r.family?.toLowerCase().includes(q)) : rows
  }, [rows, query])

  const enabledSet = React.useMemo(() => new Set(enabled), [enabled])

  const toggle = (name: string, on: boolean) => {
    const next = on ? [...enabled.filter((n) => n !== name), name] : enabled.filter((n) => n !== name)
    onEnabledChange(next)
    // O padrao precisa continuar entre os habilitados.
    if (!on && defaultModel === name) {
      const fallback = next[0]
      if (fallback) onDefaultChange?.(fallback)
    } else if (on && !defaultModel) {
      onDefaultChange?.(name)
    }
  }

  const setVisible = (on: boolean) => {
    const names = new Set(visible.filter((r) => r.installed || !on).map((r) => r.name))
    const next = on ? [...new Set([...enabled, ...names])] : enabled.filter((n) => !names.has(n))
    onEnabledChange(next)
    if (on && !defaultModel && next[0]) onDefaultChange?.(next[0])
    if (!on && defaultModel && !next.includes(defaultModel) && next[0]) onDefaultChange?.(next[0])
  }

  return (
    <div data-slot="model-list" className={cn("flex min-h-0 flex-col gap-2", className)}>
      <div className="flex items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape" && query) {
                e.stopPropagation()
                setQuery("")
              }
            }}
            placeholder={l.search}
            aria-label={l.search}
            className="h-7 pl-7"
          />
        </div>
        <Button type="button" size="sm" variant="outline" onClick={() => setVisible(true)} disabled={visible.length === 0}>
          {l.enableAll}
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => setVisible(false)} disabled={visible.length === 0}>
          {l.disableAll}
        </Button>
      </div>

      {rows.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{l.empty}</p>
      ) : visible.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{l.noMatch}</p>
      ) : (
        <RadioGroup
          value={defaultModel ?? ""}
          onValueChange={(v) => typeof v === "string" && onDefaultChange?.(v)}
          aria-label={l.defaultModel}
          className="gap-0 overflow-y-auto rounded-lg shadow-surface"
        >
          {visible.map((row) => {
            const on = enabledSet.has(row.name)
            const meta = [row.family, row.parameterSize, row.quantization, formatBytes(row.sizeBytes)].filter(Boolean)
            return (
              <div
                key={row.name}
                data-enabled={on}
                data-installed={row.installed}
                className="flex items-center gap-3 border-b px-3 py-2 last:border-b-0 data-[installed=false]:opacity-70"
              >
                <Checkbox
                  checked={on}
                  onCheckedChange={(v) => toggle(row.name, Boolean(v))}
                  aria-label={`${l.enabled}: ${row.name}`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-mono text-sm">{row.name}</span>
                    {!row.installed ? <Badge variant="outline">{l.unavailable}</Badge> : null}
                  </div>
                  {meta.length ? (
                    <div className="truncate font-mono text-[11px] text-muted-foreground tabular">{meta.join(" · ")}</div>
                  ) : null}
                </div>
                <RadioGroupItem
                  value={row.name}
                  disabled={!on || !row.installed}
                  aria-label={`${l.defaultModel}: ${row.name}`}
                />
              </div>
            )
          })}
        </RadioGroup>
      )}

      <p className="text-xs text-muted-foreground tabular">
        {l.summary.replace("{enabled}", String(enabled.length)).replace("{total}", String(rows.length))}
      </p>
    </div>
  )
}

export { ModelList }
export type { ModelInfo, ModelListProps }
