"use client"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { bindTabList, createTabList, getTabListProps, resolveLabels, TERMINAL_TABS_LABELS, type Locale, type TerminalTab, type TerminalTabsLabels } from "@loccal/core"
import { Icon } from "./icon.tsx"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export interface TerminalTabsProps {
  tabs: TerminalTab[]
  activeId?: string
  onSelect?: (id: string) => void
  onClose?: (id: string) => void
  onNew?: () => void
  onRename?: (id: string, title: string) => void
  /** Nova ordem completa depois de arrastar ou Alt+setas. */
  onReorder?: (tabs: TerminalTab[]) => void
  trailing?: ReactNode
  labels?: Partial<TerminalTabsLabels>
  locale?: Locale
  className?: string
}

/** Controlado: `tabs` e `activeId` pertencem ao pai; a maquina so propoe mudancas pelos callbacks. */
export function TerminalTabs(props: TerminalTabsProps) {
  const { tabs, activeId, trailing, labels, locale: localeProp, className } = props
  const base = useId()
  const locale = useLocale(localeProp)
  const latest = useRef(props)
  latest.current = props
  const [machine] = useState(() =>
    createTabList(
      { tabs, activeId: activeId ?? tabs[0]?.id },
      {
        onSelect: (id) => latest.current.onSelect?.(id),
        onClose: (id) => latest.current.onClose?.(id),
        onRename: (id, title) => latest.current.onRename?.(id, title),
        onReorder: (next) => latest.current.onReorder?.(next),
        controlled: () => ({ tabs: latest.current.tabs, activeId: latest.current.activeId ?? undefined }),
      },
    ),
  )
  const s = useMachine(machine)
  const listRef = useRef<HTMLDivElement>(null)
  const newRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    machine.send({ type: "SET_TABS", tabs })
    if (activeId !== undefined) machine.patch({ activeId })
  }, [tabs, activeId, machine])
  useEffect(
    () => bindTabList({ list: listRef.current!, newButton: newRef.current, onNew: () => latest.current.onNew?.() }, machine, getComputedStyle(listRef.current!).direction === "rtl"),
    [machine],
  )

  const l = resolveLabels(TERMINAL_TABS_LABELS, locale, labels)
  return (
    <div {...toReactProps(getTabListProps(s, "root", base))} className={className}>
      <div ref={listRef} {...toReactProps(getTabListProps(s, "list", base, undefined, l))}>
        {s.tabs.map((t) => (
          <div key={t.id} {...toReactProps(getTabListProps(s, "tab", base, t.id))}>
            <span data-part="status" data-status={t.status ?? "running"} />
            {s.editingId === t.id ? <input {...toReactProps(getTabListProps(s, "rename-input", base, t.id, l))} value={undefined} defaultValue={s.draft} /> : <span data-part="title">{t.title}</span>}
            <button {...toReactProps(getTabListProps(s, "close", base, t.id, l))}>
              <Icon name="x" size={12} />
            </button>
          </div>
        ))}
      </div>
      <button ref={newRef} {...toReactProps(getTabListProps(s, "new", base, undefined, l))}>
        <Icon name="plus" size={14} />
      </button>
      {trailing}
    </div>
  )
}
