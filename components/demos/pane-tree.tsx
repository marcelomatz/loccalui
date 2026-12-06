"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { PaneTree } from "@/components/ui/pane-tree"
import { leaf, removeLeaf, setRatio, splitLeaf, focusAfterRemoval, type PaneNode } from "@/lib/pane-tree"

export default function PaneTreeDemo() {
  const [root, setRoot] = React.useState<PaneNode>(leaf("p1"))
  const [active, setActive] = React.useState("p1")
  const counter = React.useRef(1)

  const split = (direction: "row" | "column") => {
    const id = `p${++counter.current}`
    setRoot((r) => splitLeaf(r, active, direction, id))
    setActive(id)
  }
  const close = () => {
    const next = removeLeaf(root, active)
    if (!next) return
    setActive(focusAfterRemoval(root, active) ?? "")
    setRoot(next)
  }

  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => split("row")}>Dividir lado a lado</Button>
        <Button size="sm" variant="outline" onClick={() => split("column")}>Dividir empilhado</Button>
        <Button size="sm" variant="ghost" onClick={close} disabled={root.type === "leaf"}>Fechar painel</Button>
      </div>
      <div className="h-64 overflow-hidden rounded-lg shadow-surface">
        <PaneTree
          root={root}
          activeId={active}
          onActiveChange={setActive}
          onRatioChange={(id, ratio) => setRoot((r) => setRatio(r, id, ratio))}
          renderLeaf={(id, { active: isActive }) => (
            <div className="flex size-full items-center justify-center bg-card font-mono text-xs text-muted-foreground">
              {id}{isActive ? " (ativo)" : ""}
            </div>
          )}
        />
      </div>
    </div>
  )
}
