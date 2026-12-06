"use client"

import * as React from "react"
import { ConnectionStatus, type ConnectionState } from "@/components/ui/connection-status"

export default function ConnectionStatusDemo() {
  const [state, setState] = React.useState<ConnectionState>("online")
  const test = () => {
    setState("connecting")
    window.setTimeout(() => setState((s) => (s === "connecting" ? "online" : s)), 800)
  }
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <ConnectionStatus state={state} latencyMs={14} version="0.9.2" onTest={test} />
      <ConnectionStatus state="degraded" latencyMs={1240} circuit="half-open" detail="Respostas lentas" />
      <ConnectionStatus state="offline" circuit="open" detail="connect ECONNREFUSED 127.0.0.1:11434" onTest={test} />
      <ConnectionStatus state="disabled" />
    </div>
  )
}
