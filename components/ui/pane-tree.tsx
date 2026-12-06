"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { clampRatio, leaves, type PaneNode, type PaneSplit } from "@/lib/pane-tree"

type PaneTreeProps = {
  root: PaneNode
  activeId?: string
  onActiveChange?: (leafId: string) => void
  onRatioChange?: (splitId: string, ratio: number) => void
  /** Renderiza o conteudo de uma folha. Mantenha o conteudo montado entre renders (ex.: terminal). */
  renderLeaf: (leafId: string, ctx: { active: boolean }) => React.ReactNode
  /** Texto acessivel do divisor. */
  resizeLabel?: string
  className?: string
}

function PaneTree({
  root,
  activeId,
  onActiveChange,
  onRatioChange,
  renderLeaf,
  resizeLabel = "Redimensionar painéis",
  className,
}: PaneTreeProps) {
  const multiple = leaves(root).length > 1
  return (
    <div data-slot="pane-tree" className={cn("flex size-full min-h-0 min-w-0", className)}>
      <PaneNodeView
        node={root}
        activeId={activeId}
        multiple={multiple}
        onActiveChange={onActiveChange}
        onRatioChange={onRatioChange}
        renderLeaf={renderLeaf}
        resizeLabel={resizeLabel}
      />
    </div>
  )
}

type NodeViewProps = {
  node: PaneNode
  activeId?: string
  multiple: boolean
  onActiveChange?: (leafId: string) => void
  onRatioChange?: (splitId: string, ratio: number) => void
  renderLeaf: PaneTreeProps["renderLeaf"]
  resizeLabel: string
}

function PaneNodeView(props: NodeViewProps) {
  const { node, activeId, multiple, onActiveChange, renderLeaf } = props
  if (node.type === "leaf") {
    const active = node.id === activeId
    return (
      <div
        data-slot="pane-leaf"
        data-active={active}
        onPointerDownCapture={() => onActiveChange?.(node.id)}
        onFocusCapture={() => onActiveChange?.(node.id)}
        className={cn(
          "relative size-full min-h-0 min-w-0 overflow-hidden",
          multiple && "data-[active=true]:shadow-[inset_0_0_0_1px_var(--brand)]"
        )}
      >
        {renderLeaf(node.id, { active })}
      </div>
    )
  }
  return <PaneSplitView {...props} split={node} />
}

function PaneSplitView({ split, ...rest }: NodeViewProps & { split: PaneSplit }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const horizontal = split.direction === "row"
  const { onRatioChange, resizeLabel } = rest

  const ratioFromPointer = React.useCallback(
    (e: { clientX: number; clientY: number }) => {
      const el = ref.current
      if (!el) return split.ratio
      const rect = el.getBoundingClientRect()
      const size = horizontal ? rect.width : rect.height
      if (size <= 0) return split.ratio
      const offset = horizontal ? e.clientX - rect.left : e.clientY - rect.top
      return clampRatio(offset / size)
    },
    [horizontal, split.ratio]
  )

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    onRatioChange?.(split.id, ratioFromPointer(e))
  }
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 0.1 : 0.02
    const dec = horizontal ? "ArrowLeft" : "ArrowUp"
    const inc = horizontal ? "ArrowRight" : "ArrowDown"
    if (e.key === dec) onRatioChange?.(split.id, clampRatio(split.ratio - step))
    else if (e.key === inc) onRatioChange?.(split.id, clampRatio(split.ratio + step))
    else if (e.key === "Home") onRatioChange?.(split.id, 0.1)
    else if (e.key === "End") onRatioChange?.(split.id, 0.9)
    else if (e.key === "Enter") onRatioChange?.(split.id, 0.5)
    else return
    e.preventDefault()
  }

  const pct = Math.round(split.ratio * 100)
  return (
    <div
      ref={ref}
      data-slot="pane-split"
      data-direction={split.direction}
      className={cn("flex size-full min-h-0 min-w-0", horizontal ? "flex-row" : "flex-col")}
    >
      <div className="min-h-0 min-w-0 overflow-hidden" style={{ flex: `${split.ratio} 1 0%` }}>
        <PaneNodeView {...rest} node={split.first} />
      </div>
      <div
        role="separator"
        tabIndex={0}
        aria-label={resizeLabel}
        aria-orientation={horizontal ? "vertical" : "horizontal"}
        aria-valuemin={10}
        aria-valuemax={90}
        aria-valuenow={pct}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onKeyDown={onKeyDown}
        className={cn(
          "relative shrink-0 touch-none bg-border outline-none transition-colors hover:bg-brand/60 focus-visible:bg-brand",
          horizontal
            ? "w-px cursor-col-resize after:absolute after:inset-y-0 after:-left-1 after:w-[9px]"
            : "h-px cursor-row-resize after:absolute after:inset-x-0 after:-top-1 after:h-[9px]"
        )}
      />
      <div className="min-h-0 min-w-0 overflow-hidden" style={{ flex: `${1 - split.ratio} 1 0%` }}>
        <PaneNodeView {...rest} node={split.second} />
      </div>
    </div>
  )
}

export { PaneTree }
export type { PaneTreeProps }
