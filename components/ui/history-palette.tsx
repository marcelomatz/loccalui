"use client"

import * as React from "react"
import { HistoryIcon } from "@/components/ui/icons"
import { Command, CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import { relativeTime, type RelativeTimeLabels } from "@/lib/format"

type HistoryItem = {
  id: string
  command: string
  /** Quantas vezes foi executado. */
  execCount?: number
  /** Ultima execucao, em ms desde a epoca. */
  executedMs?: number
}

type HistoryPaletteLabels = {
  title: string
  description: string
  placeholder: string
  empty: string
  insert: string
  run: string
  relative: Partial<RelativeTimeLabels>
}

const DEFAULT_LABELS: HistoryPaletteLabels = {
  title: "Histórico de comandos",
  description: "Busque comandos executados anteriormente.",
  placeholder: "Buscar no histórico…",
  empty: "Nenhum comando encontrado.",
  insert: "inserir",
  run: "executar",
  relative: {},
}

type HistoryPaletteProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Consulta atual. A busca e feita pelo chamador (backend BM25/fuzzy); a paleta nao filtra. */
  query: string
  onQueryChange: (query: string) => void
  items: HistoryItem[]
  /** Enter: coloca o comando no prompt sem executar. */
  onInsert: (item: HistoryItem) => void
  /** Ctrl+Enter: executa imediatamente. */
  onRun?: (item: HistoryItem) => void
  /** Relogio injetavel para testes e demos. */
  now?: number
  labels?: Partial<HistoryPaletteLabels>
}

function HistoryPalette({ open, onOpenChange, query, onQueryChange, items, onInsert, onRun, now, labels }: HistoryPaletteProps) {
  const l = { ...DEFAULT_LABELS, ...labels }
  const [selected, setSelected] = React.useState("")

  // Mantem a selecao valida quando a lista muda.
  React.useEffect(() => {
    if (!items.some((i) => i.id === selected)) setSelected(items[0]?.id ?? "")
  }, [items, selected])

  React.useEffect(() => {
    if (!open) onQueryChange("")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const current = items.find((i) => i.id === selected)
  const clock = now ?? Date.now()

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title={l.title} description={l.description} className="max-w-xl">
      <Command
        shouldFilter={false}
        value={selected}
        onValueChange={setSelected}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && current && onRun) {
            e.preventDefault()
            e.stopPropagation()
            onRun(current)
            onOpenChange(false)
          }
        }}
      >
        <CommandInput value={query} onValueChange={onQueryChange} placeholder={l.placeholder} />
        <CommandList>
          <CommandEmpty>{l.empty}</CommandEmpty>
          {items.map((item) => (
            <CommandItem
              key={item.id}
              value={item.id}
              onSelect={() => {
                onInsert(item)
                onOpenChange(false)
              }}
            >
              <HistoryIcon className="text-muted-foreground" />
              <code className="min-w-0 flex-1 truncate font-mono text-xs">{item.command}</code>
              <span className="shrink-0 font-mono text-[11px] text-muted-foreground tabular">
                {item.execCount && item.execCount > 1 ? `${item.execCount}× ` : ""}
                {item.executedMs ? relativeTime(item.executedMs, clock, l.relative) : ""}
              </span>
            </CommandItem>
          ))}
        </CommandList>
        <div className="flex items-center justify-end gap-3 border-t px-2 pt-1.5 pb-1 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Kbd>Enter</Kbd>
            {l.insert}
          </span>
          {onRun ? (
            <span className="inline-flex items-center gap-1">
              <Kbd>Ctrl</Kbd>
              <Kbd>Enter</Kbd>
              {l.run}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1">
            <Kbd>Esc</Kbd>
          </span>
        </div>
      </Command>
    </CommandDialog>
  )
}

export { HistoryPalette }
export type { HistoryItem, HistoryPaletteProps }
