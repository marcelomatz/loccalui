"use client"

import * as React from "react"
import { ChevronRightIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

type TreeItem = {
  id: string
  label: string
  icon?: React.ReactNode
  meta?: React.ReactNode
  children?: TreeItem[]
}

type TreeViewProps = {
  items: TreeItem[]
  defaultExpanded?: string[]
  selectedId?: string
  defaultSelectedId?: string
  onSelect?: (item: TreeItem) => void
  className?: string
  "aria-label"?: string
}

function TreeView({
  items,
  defaultExpanded = [],
  selectedId,
  defaultSelectedId,
  onSelect,
  className,
  ...props
}: TreeViewProps) {
  const [expanded, setExpanded] = React.useState(() => new Set(defaultExpanded))
  const [internalSelected, setInternalSelected] = React.useState(defaultSelectedId)
  const selected = selectedId ?? internalSelected

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const select = (item: TreeItem) => {
    setInternalSelected(item.id)
    onSelect?.(item)
  }

  return (
    <ul role="tree" aria-label={props["aria-label"]} data-slot="tree-view" className={cn("flex flex-col text-sm", className)}>
      {items.map((item) => (
        <TreeNode
          key={item.id}
          item={item}
          depth={0}
          expanded={expanded}
          selected={selected}
          onToggle={toggle}
          onSelect={select}
        />
      ))}
    </ul>
  )
}

function TreeNode({
  item,
  depth,
  expanded,
  selected,
  onToggle,
  onSelect,
}: {
  item: TreeItem
  depth: number
  expanded: Set<string>
  selected?: string
  onToggle: (id: string) => void
  onSelect: (item: TreeItem) => void
}) {
  const hasChildren = Boolean(item.children?.length)
  const isOpen = expanded.has(item.id)
  const isSelected = selected === item.id

  return (
    <li role="treeitem" aria-expanded={hasChildren ? isOpen : undefined} aria-selected={isSelected}>
      <button
        type="button"
        onClick={() => {
          if (hasChildren) onToggle(item.id)
          onSelect(item)
        }}
        onKeyDown={(e) => {
          if (!hasChildren) return
          if (e.key === "ArrowRight" && !isOpen) onToggle(item.id)
          if (e.key === "ArrowLeft" && isOpen) onToggle(item.id)
        }}
        style={{ paddingLeft: `calc(${depth} * 0.875rem + 0.375rem)` }}
        data-selected={isSelected}
        className={cn(
          "group/tree flex h-7 w-full items-center gap-1.5 rounded-md pr-2 text-left text-muted-foreground transition-colors outline-none",
          "hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60",
          "data-[selected=true]:bg-accent data-[selected=true]:text-foreground"
        )}
      >
        <ChevronRightIcon
          aria-hidden
          className={cn(
            "size-3.5 shrink-0 transition-transform duration-150",
            hasChildren ? "opacity-70" : "opacity-0",
            isOpen && "rotate-90"
          )}
        />
        {item.icon ? <span className="flex shrink-0 [&_svg]:size-4">{item.icon}</span> : null}
        <span className="truncate">{item.label}</span>
        {item.meta ? <span className="ml-auto font-mono text-[11px] text-muted-foreground">{item.meta}</span> : null}
      </button>
      {hasChildren && isOpen ? (
        <ul role="group" className="flex flex-col">
          {item.children!.map((child) => (
            <TreeNode
              key={child.id}
              item={child}
              depth={depth + 1}
              expanded={expanded}
              selected={selected}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

export { TreeView }
export type { TreeItem }
