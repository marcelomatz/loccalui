import { CheckIcon, MinusIcon, XIcon } from "@/components/ui/icons"
import { levelLabels, noteFor, type Level, type Target } from "@/lib/support"
import { cn } from "@/lib/utils"

const tone: Record<Level, string> = {
  full: "text-foreground",
  partial: "text-muted-foreground",
  absent: "text-muted-foreground/60",
}

/** Nivel de suporte: icone + texto acessivel (nunca so cor). `compact` esconde o texto visivel. */
export function SupportBadge({ level, target, slug, compact = false, className }: { level: Level; target?: Target; slug?: string; compact?: boolean; className?: string }) {
  const Icon = level === "full" ? CheckIcon : level === "partial" ? MinusIcon : XIcon
  const note = target ? noteFor(target, level, slug) : null
  return (
    <span className={cn("inline-flex items-center gap-1 text-xs", tone[level], className)} title={note ? `${levelLabels[level]}: ${note}` : levelLabels[level]}>
      <Icon className="size-3.5" aria-hidden />
      <span className={compact ? "sr-only" : undefined}>{levelLabels[level]}</span>
    </span>
  )
}
