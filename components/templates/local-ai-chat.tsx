"use client"

import * as React from "react"
import { DesktopShell, Ribbon } from "@/components/blocks/desktop-shell"
import { Sidebar } from "@/components/blocks/sidebar"
import { AiPanel, type AiMessage } from "@/components/ui/ai-panel"
import { Button } from "@/components/ui/button"
import { BotIcon, MessageSquareIcon, PlusIcon, TrashIcon } from "@/components/ui/icons"
import { StatusBarItem, StatusBarSpacer, StatusDot } from "@/components/ui/status-bar"

type Chat = { id: string; title: string; messages: AiMessage[] }

export default function LocalAiChatTemplate() {
  const [chats, setChats] = React.useState<Chat[]>([
    { id: "c1", title: "Portas em uso", messages: [{ id: "1", role: "user", content: "Quem usa a porta 4200?" }, { id: "2", role: "assistant", content: "Execute:\n```powershell\nGet-NetTCPConnection -LocalPort 4200\n```" }] },
  ])
  const [active, setActive] = React.useState("c1")
  const [model, setModel] = React.useState("llama3.1:8b")
  const chat = chats.find((c) => c.id === active)
  const patch = (fn: (m: AiMessage[]) => AiMessage[]) => setChats((cs) => cs.map((c) => (c.id === active ? { ...c, messages: fn(c.messages) } : c)))
  const create = () => { const id = `c${Date.now()}`; setChats([...chats, { id, title: "Nova conversa", messages: [] }]); setActive(id) }
  return (
    <div className="h-svh w-full min-w-0">
      <DesktopShell
        platform="linux"
        title="Chat local"
        icon={<BotIcon />}
        ribbon={<Ribbon groups={[{ id: "chat", label: "Conversa", children: <><Button variant="ghost" size="sm" onClick={create}><PlusIcon />Nova</Button><Button variant="ghost" size="sm" disabled={chats.length < 2} onClick={() => { const rest = chats.filter((c) => c.id !== active); setChats(rest); setActive(rest[0].id) }}><TrashIcon />Excluir</Button></> }]} />}
        status={<><StatusBarItem><StatusDot />Modelo local</StatusBarItem><StatusBarSpacer /><StatusBarItem>{model}</StatusBarItem></>}
      >
        <Sidebar className="hidden md:flex" activeId={active} onSelect={setActive} groups={[{ title: "Conversas", items: chats.map((c) => ({ id: c.id, label: c.title, icon: <MessageSquareIcon /> })) }]} />
        <div className="min-w-0 flex-1">
          <AiPanel
            status="ready"
            messages={chat?.messages ?? []}
            models={["llama3.1:8b", "qwen2.5-coder:7b"]}
            model={model}
            onModelChange={setModel}
            onSend={(prompt) => patch((m) => [...m, { id: String(m.length + 1), role: "user", content: prompt }, { id: String(m.length + 2), role: "assistant", content: "Resposta de exemplo. Conecte aqui o seu modelo local." }])}
            onClear={() => patch(() => [])}
            onInsertCommand={() => {}}
            onRunCommand={() => {}}
            onOpenSettings={() => {}}
            onRetry={() => {}}
          />
        </div>
      </DesktopShell>
    </div>
  )
}
