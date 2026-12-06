"use client"

import * as React from "react"

import { LogPanel, type LogLine } from "@/components/ui/log-panel"
import { Button } from "@/components/ui/button"

const samples: Omit<LogLine, "id" | "time">[] = [
  { level: "info", source: "http", message: "Servidor ouvindo em 127.0.0.1:34115" },
  { level: "debug", source: "pty", message: "resize 120x32 -> sessão s-3" },
  { level: "warn", source: "ollama", message: "Resposta lenta (1240 ms), circuito em teste" },
  { level: "error", source: "ollama", message: "connect ECONNREFUSED 127.0.0.1:11434" },
  { level: "info", source: "audit", message: "elo #482 anexado, hash 9f2c…e01a" },
]

export default function LogPanelDemo() {
  const [lines, setLines] = React.useState<LogLine[]>(() =>
    Array.from({ length: 24 }, (_, i) => ({ id: i, time: Date.now() - (24 - i) * 1200, ...samples[i % samples.length]! }))
  )
  const next = React.useRef(24)
  const add = () => {
    const i = next.current++
    setLines((prev) => [...prev, { id: i, time: Date.now(), ...samples[i % samples.length]! }])
  }
  return (
    <div className="flex w-full max-w-2xl flex-col gap-2">
      <LogPanel lines={lines} onClear={() => setLines([])} height="14rem" />
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={add}>
          Adicionar linha
        </Button>
      </div>
    </div>
  )
}
