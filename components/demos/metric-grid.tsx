"use client"

import * as React from "react"
import { MetricGrid } from "@/components/ui/metric-grid"

export default function MetricGridDemo() {
  const [n, setN] = React.useState(12)
  React.useEffect(() => {
    const id = window.setInterval(() => setN((v) => v + 1), 1000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <div className="w-full max-w-3xl">
      <MetricGrid
        metrics={[
          { id: "sessions", label: "Sessões ativas", value: 3 },
          { id: "commands", label: "Comandos indexados", value: n, hint: "BM25 + trie" },
          { id: "pending", label: "Gravações pendentes", value: 0, tone: "success" },
          { id: "circuit", label: "Circuito da IA", value: "closed", tone: "success" },
          { id: "queue", label: "Fila", value: 48, tone: "warning", hint: "acima do normal" },
          { id: "errors", label: "Falhas", value: 2, tone: "destructive" },
        ]}
      />
    </div>
  )
}
