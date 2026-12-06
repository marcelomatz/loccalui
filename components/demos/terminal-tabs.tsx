"use client"

import * as React from "react"
import { TerminalTabs, type TerminalTab } from "@/components/ui/terminal-tabs"
import { activeAfterClose } from "@/lib/tab-order"

export default function TerminalTabsDemo() {
  const [tabs, setTabs] = React.useState<TerminalTab[]>([
    { id: "t1", title: "pwsh" },
    { id: "t2", title: "git-bash" },
    { id: "t3", title: "build", status: "exited", exitCode: 1 },
  ])
  const [active, setActive] = React.useState("t1")
  const counter = React.useRef(3)

  return (
    <div className="w-full overflow-hidden rounded-lg shadow-surface">
      <TerminalTabs
        tabs={tabs}
        activeId={active}
        onSelect={setActive}
        onNew={() => {
          const id = `t${++counter.current}`
          setTabs((t) => [...t, { id, title: "pwsh" }])
          setActive(id)
        }}
        onClose={(id) => {
          setActive((cur) => activeAfterClose(tabs.map((t) => t.id), id, cur) ?? "")
          setTabs((t) => t.filter((x) => x.id !== id))
        }}
        onRename={(id, title) => setTabs((t) => t.map((x) => (x.id === id ? { ...x, title } : x)))}
        onReorder={setTabs}
      />
      <p className="bg-background px-3 py-2 text-xs text-muted-foreground">
        Duplo clique ou F2 renomeia, arraste reordena, clique do meio ou Delete fecha, setas navegam.
      </p>
    </div>
  )
}
