"use client"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { bindTree, createTree, getTreeGroupProps, getTreeItemProps, getTreeProps } from "@loccal/core"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export interface TreeItem {
  id: string
  label: ReactNode
  meta?: ReactNode
  children?: TreeItem[]
}
export interface TreeViewProps {
  items: TreeItem[]
  defaultExpanded?: string[]
  /** Ramos abertos (controlado). */
  expanded?: string[]
  onExpandedChange?: (ids: string[]) => void
  selectedId?: string
  defaultSelectedId?: string
  onSelect?: (item: TreeItem) => void
  "aria-label"?: string
}

const find = (items: TreeItem[], id: string): TreeItem | undefined => {
  for (const it of items) {
    if (it.id === id) return it
    const hit = it.children && find(it.children, id)
    if (hit) return hit
  }
}

export function TreeView({ items, defaultExpanded = [], expanded, onExpandedChange, selectedId, defaultSelectedId, onSelect, "aria-label": label }: TreeViewProps) {
  const latest = useRef({ items, onSelect, onExpandedChange, expanded })
  latest.current = { items, onSelect, onExpandedChange, expanded }
  const ref = useRef<ReturnType<typeof createTree>>(null)
  const [machine] = useState(() =>
    createTree({ expanded: expanded ?? defaultExpanded, selected: selectedId ?? defaultSelectedId ?? null }, {
      onSelect: (id) => {
        const it = find(latest.current.items, id)
        if (it) latest.current.onSelect?.(it)
      },
      onExpandedChange: (ids) => {
        latest.current.onExpandedChange?.(ids)
        if (latest.current.expanded !== undefined) queueMicrotask(() => ref.current?.patch({ expanded: latest.current.expanded! }))
      },
    }),
  )
  ref.current = machine
  const s = useMachine(machine)
  const rootRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (expanded) machine.patch({ expanded })
  }, [expanded, machine])
  useEffect(() => {
    if (selectedId !== undefined) machine.patch({ selected: selectedId })
  }, [selectedId, machine])
  useEffect(() => bindTree(rootRef.current!, machine), [machine])

  const nodes = (list: TreeItem[], level: number, firstRef: { v: boolean }): ReactNode =>
    list.map((it, i) => {
      const branch = !!it.children?.length
      const first = firstRef.v
      firstRef.v = false
      return (
        <div key={it.id} {...toReactProps(getTreeItemProps(s, { id: it.id, branch, level, setsize: list.length, posinset: i + 1, first }))}>
          <div data-part="row">
            <span data-part="label">{it.label}</span>
            {it.meta != null && <span data-part="meta">{it.meta}</span>}
          </div>
          {branch && <div {...toReactProps(getTreeGroupProps(s, it.id))}>{nodes(it.children!, level + 1, firstRef)}</div>}
        </div>
      )
    })
  return (
    <div ref={rootRef} {...toReactProps(getTreeProps(label))}>
      {nodes(items, 1, { v: true })}
    </div>
  )
}
