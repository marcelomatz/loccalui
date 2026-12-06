"use client"

import * as React from "react"
import { HashChain, type HashChainEntry, type HashChainStatus } from "@/components/ui/hash-chain"

const entries: HashChainEntry[] = [
  { sequence: 4, event: "command.exec", source: "pty.command", payload: "git status", hash: "9f2c41ab7d0e55c3a1b8e4d2f60a7c93b15d8e2f4a6c0b7d3e19f5a8c2d4b6e0", prevHash: "x" },
  { sequence: 5, event: "session.exit", source: "pty.session", payload: "code=0", hash: "c0a1337be2d94f6a8b5c7d1e3f9a0b2c4d6e8f1a3b5c7d9e0f2a4b6c8d0e1f3a", prevHash: "x" },
  { sequence: 6, event: "history.clear", source: "pty.command", hash: "77e0b95a1c3d5f7e9b1d3f5a7c9e1b3d5f7a9c1e3b5d7f9a1c3e5b7d9f1a3c5e", prevHash: "x" },
]

export default function HashChainDemo() {
  const [status, setStatus] = React.useState<HashChainStatus>("unknown")
  const verify = () => {
    setStatus("verifying")
    window.setTimeout(() => setStatus("valid"), 700)
  }
  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <HashChain entries={entries} total={6} head={entries[2].hash} status={status} onVerify={verify} />
      <HashChain entries={entries} total={6} head={entries[2].hash} status="invalid" invalidSequence={5} />
      <HashChain entries={[]} status="unknown" />
    </div>
  )
}
