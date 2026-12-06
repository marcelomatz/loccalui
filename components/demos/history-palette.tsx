"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { HistoryPalette, type HistoryItem } from "@/components/ui/history-palette"

const all: HistoryItem[] = [
  { id: "1", command: "git status --short", execCount: 42, executedMs: Date.now() - 120_000 },
  { id: "2", command: "go test ./... -cover", execCount: 17, executedMs: Date.now() - 3_600_000 },
  { id: "3", command: "npm run build", execCount: 9, executedMs: Date.now() - 86_400_000 },
  { id: "4", command: "docker compose up -d", execCount: 3, executedMs: Date.now() - 2 * 86_400_000 },
]

export default function HistoryPaletteDemo() {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [last, setLast] = React.useState("")
  const items = all.filter((i) => i.command.toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="outline" onClick={() => setOpen(true)}>Abrir histórico</Button>
      {last ? <code className="font-mono text-xs text-muted-foreground">{last}</code> : null}
      <HistoryPalette
        open={open}
        onOpenChange={setOpen}
        query={query}
        onQueryChange={setQuery}
        items={items}
        onInsert={(i) => setLast(`inserir: ${i.command}`)}
        onRun={(i) => setLast(`executar: ${i.command}`)}
      />
    </div>
  )
}
