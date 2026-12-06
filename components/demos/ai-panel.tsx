"use client"

import * as React from "react"
import { AiPanel, type AiMessage, type AiPanelStatus } from "@/components/ui/ai-panel"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const initial: AiMessage[] = [
  { id: "1", role: "user", content: "Quem está usando a porta 4200?" },
  {
    id: "2",
    role: "assistant",
    content: "Use o comando abaixo e depois encerre o processo pelo PID:\n```powershell\nGet-NetTCPConnection -LocalPort 4200 | Select-Object OwningProcess\n```\n```powershell\nStop-Process -Id 1234 -Force\n```",
  },
]

export default function AiPanelDemo() {
  const [status, setStatus] = React.useState<AiPanelStatus>("ready")
  const [messages, setMessages] = React.useState<AiMessage[]>(initial)
  const [model, setModel] = React.useState("qwen2.5-coder:7b")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ToggleGroup value={[status]} onValueChange={(v) => v[0] && setStatus(v[0] as AiPanelStatus)} variant="outline" size="sm" className="max-w-full flex-wrap">
        {(["ready", "disabled", "no-model", "offline"] as const).map((s) => (
          <ToggleGroupItem key={s} value={s}>{s}</ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="h-[28rem] overflow-hidden rounded-lg shadow-surface">
        <AiPanel
          status={status}
          messages={messages}
          models={["qwen2.5-coder:7b", "llama3.1:8b"]}
          model={model}
          onModelChange={setModel}
          onSend={(prompt) => setMessages((m) => [...m, { id: String(m.length + 1), role: "user", content: prompt }])}
          onClear={() => setMessages([])}
          onInsertCommand={() => {}}
          onRunCommand={() => {}}
          onOpenSettings={() => setStatus("ready")}
          onRetry={() => setStatus("ready")}
        />
      </div>
    </div>
  )
}
