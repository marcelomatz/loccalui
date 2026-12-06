"use client"

import * as React from "react"
import { CheckIcon, CopyIcon, CornerDownLeftIcon, PlayIcon, AlertTriangleIcon as TriangleAlertIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { assessCommandRisk, type CommandRisk } from "@/lib/command-risk"

type CommandBlockLabels = {
  copy: string
  copied: string
  insert: string
  run: string
  confirmRun: string
  risk: Record<CommandRisk, string>
}

const DEFAULT_LABELS: CommandBlockLabels = {
  copy: "Copiar",
  copied: "Copiado",
  insert: "Inserir",
  run: "Executar",
  confirmRun: "Confirmar execução",
  risk: { low: "Baixo risco", medium: "Atenção", high: "Risco alto" },
}

type CommandBlockProps = {
  command: string
  explanation?: React.ReactNode
  /** Sobrescreve a avaliacao automatica de risco. */
  risk?: CommandRisk
  /** Insere o comando no prompt do terminal sem pressionar Enter. */
  onInsert?: (command: string) => void
  /** Executa o comando. Em risco alto exige um segundo clique de confirmacao. */
  onRun?: (command: string) => void
  onCopy?: (command: string) => void
  labels?: Partial<Omit<CommandBlockLabels, "risk">> & { risk?: Partial<Record<CommandRisk, string>> }
  className?: string
}

const CONFIRM_WINDOW_MS = 4000

function CommandBlock({ command, explanation, risk, onInsert, onRun, onCopy, labels, className }: CommandBlockProps) {
  const l: CommandBlockLabels = { ...DEFAULT_LABELS, ...labels, risk: { ...DEFAULT_LABELS.risk, ...labels?.risk } }
  const assessment = React.useMemo(() => assessCommandRisk(command), [command])
  const level = risk ?? assessment.risk
  const [copied, setCopied] = React.useState(false)
  const [armed, setArmed] = React.useState(false)

  React.useEffect(() => {
    if (!armed) return
    const t = window.setTimeout(() => setArmed(false), CONFIRM_WINDOW_MS)
    return () => window.clearTimeout(t)
  }, [armed])

  React.useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(t)
  }, [copied])

  // Se o comando mudar (streaming), a confirmacao anterior deixa de valer.
  React.useEffect(() => setArmed(false), [command])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
    } catch {
      // sem permissao de area de transferencia: o chamador ainda e avisado
    }
    onCopy?.(command)
  }

  const run = () => {
    if (level === "high" && !armed) {
      setArmed(true)
      return
    }
    setArmed(false)
    onRun?.(command)
  }

  return (
    <div
      data-slot="command-block"
      data-risk={level}
      className={cn(
        "overflow-hidden rounded-lg bg-card shadow-surface",
        level === "high" && "shadow-[inset_0_0_0_1px_var(--destructive)]",
        className
      )}
    >
      <pre className="overflow-x-auto px-3 py-2 font-mono text-xs leading-relaxed whitespace-pre-wrap break-all text-foreground">
        <code>{command}</code>
      </pre>
      {explanation ? <p className="px-3 pb-2 text-xs text-muted-foreground">{explanation}</p> : null}
      <div className="flex items-center gap-1.5 border-t bg-muted/40 px-1.5 py-1">
        {level !== "low" ? (
          <Badge variant={level === "high" ? "destructive" : "outline"} className="gap-1">
            <TriangleAlertIcon />
            {l.risk[level]}
          </Badge>
        ) : null}
        <span className="flex-1" />
        <Button type="button" size="sm" variant="ghost" onClick={copy}>
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? l.copied : l.copy}
        </Button>
        {onInsert ? (
          <Button type="button" size="sm" variant="ghost" onClick={() => onInsert(command)}>
            <CornerDownLeftIcon />
            {l.insert}
          </Button>
        ) : null}
        {onRun ? (
          <Button
            type="button"
            size="sm"
            variant={armed ? "destructive" : "outline"}
            aria-live="polite"
            onClick={run}
          >
            <PlayIcon />
            {armed ? l.confirmRun : l.run}
          </Button>
        ) : null}
      </div>
    </div>
  )
}

export { CommandBlock }
export type { CommandBlockProps }
