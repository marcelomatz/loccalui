"use client"

import * as React from "react"
import { BotIcon, EraserIcon, SendIcon, SettingsIcon, SquareIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CommandBlock } from "@/components/ui/command-block"
import { ConnectionStatus } from "@/components/ui/connection-status"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { isShellLang, parseAiMarkdown, type AiSegment } from "@/lib/ai-markdown"

type AiMessage = {
  id: string
  role: "user" | "assistant"
  content: string
  /** Mensagem de erro associada (ex.: servico indisponivel durante a resposta). */
  error?: string
}

/** disabled: recurso desligado nas configuracoes. offline: servico inacessivel. no-model: sem modelo habilitado. */
type AiPanelStatus = "disabled" | "offline" | "no-model" | "ready"

type AiPanelLabels = {
  title: string
  placeholder: string
  send: string
  stop: string
  clear: string
  model: string
  disabledTitle: string
  disabledText: string
  offlineTitle: string
  offlineText: string
  noModelTitle: string
  noModelText: string
  openSettings: string
  retry: string
  emptyHint: string
}

const DEFAULT_LABELS: AiPanelLabels = {
  title: "Assistente de shell",
  placeholder: "Descreva o que deseja fazer no terminal…",
  send: "Enviar",
  stop: "Parar",
  clear: "Limpar conversa",
  model: "Modelo",
  disabledTitle: "IA local desativada",
  disabledText: "Ative o Ollama nas configurações para gerar comandos com um modelo local.",
  offlineTitle: "Servidor indisponível",
  offlineText: "Não foi possível falar com o servidor de IA. Verifique se ele está em execução.",
  noModelTitle: "Nenhum modelo habilitado",
  noModelText: "Escolha ao menos um modelo instalado nas configurações.",
  openSettings: "Abrir configurações",
  retry: "Tentar novamente",
  emptyHint: "Os comandos sugeridos aparecem em blocos. Nada é executado sem o seu clique.",
}

type AiPanelProps = {
  status: AiPanelStatus
  messages: AiMessage[]
  streaming?: boolean
  models?: string[]
  model?: string
  onModelChange?: (model: string) => void
  onSend: (prompt: string) => void
  onAbort?: () => void
  onClear?: () => void
  onInsertCommand?: (command: string) => void
  onRunCommand?: (command: string) => void
  onOpenSettings?: () => void
  onRetry?: () => void
  labels?: Partial<AiPanelLabels>
  className?: string
}

function AssistantContent({
  content,
  onInsert,
  onRun,
}: {
  content: string
  onInsert?: (c: string) => void
  onRun?: (c: string) => void
}) {
  const segments = React.useMemo(() => parseAiMarkdown(content), [content])
  return (
    <div className="flex flex-col gap-2">
      {segments.map((seg: AiSegment, i) => {
        if (seg.kind === "text") {
          return (
            <p key={i} className="text-sm leading-relaxed whitespace-pre-wrap">
              {seg.text}
            </p>
          )
        }
        const isShell = !seg.open && isShellLang(seg.lang)
        if (isShell) {
          return <CommandBlock key={i} command={seg.code} onInsert={onInsert} onRun={onRun} />
        }
        return (
          <pre key={i} className="overflow-x-auto rounded-lg bg-muted/50 px-3 py-2 font-mono text-xs whitespace-pre-wrap">
            <code>{seg.code}</code>
          </pre>
        )
      })}
    </div>
  )
}

function AiPanel({
  status,
  messages,
  streaming = false,
  models = [],
  model,
  onModelChange,
  onSend,
  onAbort,
  onClear,
  onInsertCommand,
  onRunCommand,
  onOpenSettings,
  onRetry,
  labels,
  className,
}: AiPanelProps) {
  const l = { ...DEFAULT_LABELS, ...labels }
  const [draft, setDraft] = React.useState("")
  const endRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" })
  }, [messages, streaming])

  const send = () => {
    const text = draft.trim()
    if (!text || streaming || status !== "ready") return
    onSend(text)
    setDraft("")
  }

  const blocked = status !== "ready"
  const modelItems = models.map((m) => ({ value: m, label: m }))

  return (
    <section
      data-slot="ai-panel"
      data-status={status}
      aria-label={l.title}
      onKeyDown={(e) => {
        if (e.key === "Escape" && streaming) {
          e.stopPropagation()
          onAbort?.()
        }
      }}
      className={cn("flex size-full min-h-0 flex-col bg-card", className)}
    >
      <header className="flex h-9 shrink-0 items-center gap-2 border-b px-2.5">
        <BotIcon className="size-4 text-brand" />
        <h2 className="min-w-0 flex-1 truncate text-xs font-semibold">{l.title}</h2>
        {status === "ready" && modelItems.length > 0 ? (
          <Select items={modelItems} value={model} onValueChange={(v) => typeof v === "string" && onModelChange?.(v)}>
            <SelectTrigger size="sm" aria-label={l.model} className="max-w-40 font-mono text-xs">
              <SelectValue placeholder={l.model} />
            </SelectTrigger>
            <SelectContent>
              {modelItems.map((m) => (
                <SelectItem key={m.value} value={m.value}>
                  <span className="font-mono text-xs">{m.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : null}
        {onClear && messages.length > 0 ? (
          <Button type="button" size="icon-sm" variant="ghost" aria-label={l.clear} title={l.clear} onClick={onClear}>
            <EraserIcon />
          </Button>
        ) : null}
      </header>

      {status === "disabled" || status === "no-model" ? (
        <StateBlock
          title={status === "disabled" ? l.disabledTitle : l.noModelTitle}
          text={status === "disabled" ? l.disabledText : l.noModelText}
          action={onOpenSettings ? { label: l.openSettings, onClick: onOpenSettings, icon: <SettingsIcon /> } : undefined}
        />
      ) : status === "offline" ? (
        <StateBlock
          title={l.offlineTitle}
          text={l.offlineText}
          action={onRetry ? { label: l.retry, onClick: onRetry } : undefined}
          extra={<ConnectionStatus state="offline" className="justify-center" />}
        />
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
          {messages.length === 0 ? (
            <p className="py-8 text-center text-xs text-muted-foreground">{l.emptyHint}</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {messages.map((m) => (
                <li key={m.id} data-role={m.role} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-full min-w-0 rounded-lg px-3 py-2",
                      m.role === "user" ? "bg-brand/12 text-sm whitespace-pre-wrap" : "w-full"
                    )}
                  >
                    {m.role === "user" ? (
                      m.content
                    ) : (
                      <AssistantContent content={m.content} onInsert={onInsertCommand} onRun={onRunCommand} />
                    )}
                    {m.error ? <p className="mt-1 text-xs text-destructive">{m.error}</p> : null}
                  </div>
                </li>
              ))}
              {streaming ? (
                <li className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Spinner className="size-3" />
                </li>
              ) : null}
            </ul>
          )}
          <div ref={endRef} />
        </div>
      )}

      <footer className="shrink-0 border-t p-2">
        <div className="flex items-end gap-1.5">
          <Textarea
            value={draft}
            disabled={blocked}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                send()
              }
            }}
            placeholder={l.placeholder}
            aria-label={l.placeholder}
            rows={2}
            className="max-h-32 min-h-9 flex-1 resize-none text-sm"
          />
          {streaming ? (
            <Button type="button" size="icon" variant="outline" aria-label={l.stop} title={`${l.stop} (Esc)`} onClick={onAbort}>
              <SquareIcon />
            </Button>
          ) : (
            <Button type="button" size="icon" aria-label={l.send} title={l.send} disabled={blocked || !draft.trim()} onClick={send}>
              <SendIcon />
            </Button>
          )}
        </div>
      </footer>
    </section>
  )
}

function StateBlock({
  title,
  text,
  action,
  extra,
}: {
  title: string
  text: string
  action?: { label: string; onClick: () => void; icon?: React.ReactNode }
  extra?: React.ReactNode
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <h3 className="text-sm font-medium">{title}</h3>
      <p className="max-w-64 text-xs text-muted-foreground">{text}</p>
      {extra}
      {action ? (
        <Button type="button" size="sm" variant="outline" onClick={action.onClick}>
          {action.icon}
          {action.label}
        </Button>
      ) : null}
    </div>
  )
}

export { AiPanel }
export type { AiMessage, AiPanelProps, AiPanelStatus }
