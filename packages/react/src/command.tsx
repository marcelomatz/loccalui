"use client"
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react"
import { bindCommand, COMMAND_LABELS, createCommand, getCommandProps, HISTORY_PALETTE_LABELS, historyToCommandItem, resolveLabels, visibleCommandItems, type CommandItem, type CommandLabels, type HistoryItem, type HistoryPaletteLabels, type Locale } from "@loccal/core"
import { Dialog } from "./dialog.tsx"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export interface CommandProps {
  items: CommandItem[]
  /** Consulta controlada. */
  query?: string
  onQueryChange?: (query: string) => void
  /** Enter ou clique seleciona; `run` = Ctrl/Cmd+Enter. */
  onSelect?: (item: CommandItem, o: { run: boolean }) => void
  /** false: a lista ja vem filtrada pelo chamador (busca no backend). */
  filter?: boolean
  placeholder?: string
  "aria-label"?: string
  labels?: Partial<CommandLabels>
  locale?: Locale
}

export function Command({ items, query, onQueryChange, onSelect, filter = true, placeholder, "aria-label": ariaLabel, labels, locale: localeProp }: CommandProps) {
  const base = useId()
  const l = resolveLabels(COMMAND_LABELS, useLocale(localeProp), labels)
  const latest = useRef({ onSelect, onQueryChange })
  latest.current = { onSelect, onQueryChange }
  const [machine] = useState(() => createCommand({ items, query: query ?? "", filter }, { onSelect: (i, o) => latest.current.onSelect?.(i, o), onQueryChange: (q) => latest.current.onQueryChange?.(q) }))
  const s = useMachine(machine)
  const rootRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    machine.patch({ filter })
  }, [filter, machine])
  useEffect(() => {
    machine.send({ type: "SET_ITEMS", items })
  }, [items, machine])
  useEffect(() => {
    if (query !== undefined && query !== machine.state.query) machine.send({ type: "SET_QUERY", query })
  }, [query, machine])
  useEffect(() => bindCommand(rootRef.current!, machine), [machine])
  const visible = visibleCommandItems(s)
  const nodes: ReactNode[] = []
  let group: string | undefined
  let box: ReactNode[] | null = null
  const flush = () => {
    if (box) nodes.push(<div key={`g-${group}`} {...toReactProps(getCommandProps(s, "group", base, { group }))}><div data-part="group-label" aria-hidden="true">{group}</div>{box}</div>)
    box = null
  }
  for (const item of visible) {
    if (item.group !== group) {
      flush()
      group = item.group
      box = group ? [] : null
    }
    const opt = (
      <div key={item.id} {...toReactProps(getCommandProps(s, "option", base, { item }))}>
        <span data-part="label" data-mono={item.mono ? "" : undefined}>{item.label}</span>
        {item.meta && <span data-part="meta">{item.meta}</span>}
      </div>
    )
    box ? (box as ReactNode[]).push(opt) : nodes.push(opt)
  }
  flush()
  const label = ariaLabel ?? l.label
  return (
    <div ref={rootRef} {...toReactProps(getCommandProps(s, "root", base))}>
      <input {...toReactProps(getCommandProps(s, "input", base, { label, placeholder: placeholder ?? l.placeholder }))} value={s.query} onChange={() => {}} />
      <div {...toReactProps(getCommandProps(s, "list", base, { label }))}>
        {!visible.length && <div {...toReactProps(getCommandProps(s, "empty", base))}>{l.empty}</div>}
        {nodes}
      </div>
    </div>
  )
}

export interface HistoryPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** A busca e do chamador: filtre `items` quando a consulta mudar. */
  query: string
  onQueryChange: (query: string) => void
  items: HistoryItem[]
  /** Enter: coloca o comando no prompt. */
  onInsert: (item: HistoryItem) => void
  /** Ctrl+Enter: executa. */
  onRun?: (item: HistoryItem) => void
  now?: number
  labels?: Partial<HistoryPaletteLabels>
  locale?: Locale
}

export function HistoryPalette({ open, onOpenChange, query, onQueryChange, items, onInsert, onRun, now, labels, locale: localeProp }: HistoryPaletteProps) {
  const locale = useLocale(localeProp)
  const l = resolveLabels(HISTORY_PALETTE_LABELS, locale, labels)
  const clock = now ?? Date.now()
  const commandItems = useMemo(() => items.map((h) => historyToCommandItem(h, clock, locale)), [items, clock, locale])
  useEffect(() => {
    if (!open) onQueryChange("")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={l.title} description={l.description} footer={`Enter ${l.insert}${onRun ? `  Ctrl+Enter ${l.run}` : ""}  Esc`}>
      <Command
        items={commandItems}
        filter={false}
        query={query}
        onQueryChange={onQueryChange}
        placeholder={l.placeholder}
        labels={{ empty: l.empty, label: l.title }}
        locale={locale}
        onSelect={(item, { run }) => {
          const h = items.find((x) => x.id === item.id)
          if (!h) return
          if (run && onRun) onRun(h)
          else if (!run) onInsert(h)
          else return
          onOpenChange(false)
        }}
      />
    </Dialog>
  )
}
