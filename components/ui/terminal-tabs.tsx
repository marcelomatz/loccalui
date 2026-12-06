"use client"

import * as React from "react"
import { PlusIcon, XIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"
import { moveTab } from "@/lib/tab-order"

type TerminalTab = {
  id: string
  title: string
  /** "running" (padrao), "exited" (processo terminou) ou "error". */
  status?: "running" | "exited" | "error"
  exitCode?: number
  icon?: React.ReactNode
}

type TerminalTabsLabels = { new: string; close: string; rename: string }

type TerminalTabsProps = {
  tabs: TerminalTab[]
  activeId?: string
  onSelect: (id: string) => void
  onClose: (id: string) => void
  onNew?: () => void
  onRename?: (id: string, title: string) => void
  /** Chamado com a nova ordem completa depois de arrastar uma aba sobre outra. */
  onReorder?: (tabs: TerminalTab[]) => void
  /** Conteudo extra ao lado do botao "+", por exemplo um menu de shells. */
  trailing?: React.ReactNode
  labels?: Partial<TerminalTabsLabels>
  className?: string
}

const DEFAULT_LABELS: TerminalTabsLabels = { new: "Nova aba", close: "Fechar aba", rename: "Renomear aba" }

const statusTone: Record<NonNullable<TerminalTab["status"]>, string> = {
  running: "bg-success",
  exited: "bg-muted-foreground/60",
  error: "bg-destructive",
}

function TerminalTabs({
  tabs,
  activeId,
  onSelect,
  onClose,
  onNew,
  onRename,
  onReorder,
  trailing,
  labels,
  className,
}: TerminalTabsProps) {
  const l = { ...DEFAULT_LABELS, ...labels }
  const [editingId, setEditingId] = React.useState<string | null>(null)
  const [draft, setDraft] = React.useState("")
  const [dragId, setDragId] = React.useState<string | null>(null)
  const [overId, setOverId] = React.useState<string | null>(null)
  const listRef = React.useRef<HTMLDivElement>(null)

  const startRename = (tab: TerminalTab) => {
    if (!onRename) return
    setDraft(tab.title)
    setEditingId(tab.id)
  }
  const commitRename = () => {
    if (editingId) {
      const title = draft.trim()
      const current = tabs.find((t) => t.id === editingId)
      if (title && current && title !== current.title) onRename?.(editingId, title)
    }
    setEditingId(null)
  }

  const focusTab = (id: string) => {
    listRef.current?.querySelector<HTMLElement>(`[data-tab-id="${CSS.escape(id)}"]`)?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent, tab: TerminalTab, index: number) => {
    if (editingId) return
    let target: TerminalTab | undefined
    if (e.key === "ArrowRight") target = tabs[(index + 1) % tabs.length]
    else if (e.key === "ArrowLeft") target = tabs[(index - 1 + tabs.length) % tabs.length]
    else if (e.key === "Home") target = tabs[0]
    else if (e.key === "End") target = tabs[tabs.length - 1]
    else if (e.key === "Enter" || e.key === " ") {
      onSelect(tab.id)
      e.preventDefault()
      return
    } else if (e.key === "F2") {
      startRename(tab)
      e.preventDefault()
      return
    } else if (e.key === "Delete") {
      onClose(tab.id)
      e.preventDefault()
      return
    }
    if (target) {
      e.preventDefault()
      onSelect(target.id)
      focusTab(target.id)
    }
  }

  return (
    <div
      data-slot="terminal-tabs"
      className={cn("flex h-9 shrink-0 items-stretch gap-0.5 border-b bg-sidebar px-1", className)}
    >
      <div ref={listRef} role="tablist" aria-orientation="horizontal" className="flex min-w-0 items-stretch gap-0.5 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab, index) => {
          const active = tab.id === activeId
          const status = tab.status ?? "running"
          return (
            <div
              key={tab.id}
              role="tab"
              aria-selected={active}
              tabIndex={active || (!activeId && index === 0) ? 0 : -1}
              data-tab-id={tab.id}
              data-active={active}
              data-over={overId === tab.id && dragId !== tab.id}
              draggable={Boolean(onReorder) && editingId !== tab.id}
              onDragStart={(e) => {
                setDragId(tab.id)
                e.dataTransfer.effectAllowed = "move"
                e.dataTransfer.setData("text/plain", tab.id)
              }}
              onDragOver={(e) => {
                if (!dragId) return
                e.preventDefault()
                setOverId(tab.id)
              }}
              onDrop={(e) => {
                e.preventDefault()
                if (dragId) onReorder?.(moveTab(tabs, dragId, tab.id))
                setDragId(null)
                setOverId(null)
              }}
              onDragEnd={() => {
                setDragId(null)
                setOverId(null)
              }}
              onClick={() => onSelect(tab.id)}
              onDoubleClick={() => startRename(tab)}
              onAuxClick={(e) => {
                if (e.button === 1) {
                  e.preventDefault()
                  onClose(tab.id)
                }
              }}
              onKeyDown={(e) => onKeyDown(e, tab, index)}
              className={cn(
                "group/tab relative my-1 flex h-7 max-w-48 min-w-24 cursor-default items-center gap-1.5 rounded-md border border-transparent pr-1 pl-2 text-xs text-muted-foreground outline-none select-none",
                "hover:bg-accent/60 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60",
                "data-[active=true]:bg-background data-[active=true]:text-foreground data-[active=true]:shadow-surface",
                "data-[over=true]:border-brand/60"
              )}
            >
              {tab.icon ? <span className="flex shrink-0 [&_svg]:size-3.5">{tab.icon}</span> : null}
              <span
                aria-hidden
                title={status === "exited" && tab.exitCode !== undefined ? `exit ${tab.exitCode}` : undefined}
                className={cn("size-1.5 shrink-0 rounded-full", statusTone[status])}
              />
              {editingId === tab.id ? (
                <input
                  autoFocus
                  aria-label={l.rename}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={commitRename}
                  onKeyDown={(e) => {
                    e.stopPropagation()
                    if (e.key === "Enter") commitRename()
                    else if (e.key === "Escape") setEditingId(null)
                  }}
                  onFocus={(e) => e.currentTarget.select()}
                  className="h-5 min-w-0 flex-1 rounded-sm bg-input/40 px-1 text-xs text-foreground outline-none ring-1 ring-ring"
                />
              ) : (
                <span className="min-w-0 flex-1 truncate">{tab.title}</span>
              )}
              <button
                type="button"
                tabIndex={-1}
                aria-label={`${l.close}: ${tab.title}`}
                onClick={(e) => {
                  e.stopPropagation()
                  onClose(tab.id)
                }}
                className="flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground opacity-0 transition-opacity hover:bg-accent hover:text-foreground group-hover/tab:opacity-100 group-data-[active=true]/tab:opacity-100"
              >
                <XIcon className="size-3" />
              </button>
            </div>
          )
        })}
      </div>
      {onNew ? (
        <button
          type="button"
          aria-label={l.new}
          title={l.new}
          onClick={onNew}
          className="my-1 flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          <PlusIcon className="size-4" />
        </button>
      ) : null}
      {trailing ? <div data-slot="terminal-tabs-trailing" className="my-1 flex h-7 shrink-0 items-center">{trailing}</div> : null}
    </div>
  )
}

export { TerminalTabs }
export type { TerminalTab, TerminalTabsProps }
