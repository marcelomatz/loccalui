"use client"

import * as React from "react"
import { TerminalView, type TerminalTransport } from "@/components/ui/terminal-view"
import { terminalPresets } from "@/lib/terminal-themes"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

// Transporte de demonstracao: um mini eco local, sem processo real. Em um app, `subscribe`
// recebe a saida do PTY e `write` envia as teclas ao backend.
function createEchoTransport(): TerminalTransport {
  let emit: ((chunk: string) => void) | null = null
  let line = ""
  const prompt = "\x1b[32mdemo\x1b[0m \x1b[34m~\x1b[0m $ "
  return {
    write(data) {
      for (const ch of data) {
        if (ch === "\r") {
          emit?.(`\r\n${line ? `eco: ${line}\r\n` : ""}${prompt}`)
          line = ""
        } else if (ch === "\x7f") {
          if (line) { line = line.slice(0, -1); emit?.("\b \b") }
        } else if (ch >= " ") {
          line += ch
          emit?.(ch)
        }
      }
    },
    resize() {},
    subscribe(cb) {
      emit = cb
      cb(`Terminal de demonstração (eco local)\r\n${prompt}`)
      return () => { emit = null }
    },
  }
}

export default function TerminalViewDemo() {
  const transport = React.useMemo(createEchoTransport, [])
  const [theme, setTheme] = React.useState("loccal-dark")
  return (
    <div className="flex w-full flex-col gap-3">
      <ToggleGroup value={[theme]} onValueChange={(v) => v[0] && setTheme(v[0])} variant="outline" size="sm" className="flex-wrap">
        {terminalPresets.map((p) => <ToggleGroupItem key={p.id} value={p.id}>{p.name}</ToggleGroupItem>)}
      </ToggleGroup>
      <div className="h-64 overflow-hidden rounded-lg shadow-surface">
        <TerminalView transport={transport} theme={theme} />
      </div>
    </div>
  )
}
