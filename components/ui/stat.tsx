import * as React from "react"
import { ArrowDownRightIcon, ArrowUpRightIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

type StatProps = React.ComponentProps<"div"> & {
  label: string
  value: React.ReactNode
  delta?: number
  hint?: React.ReactNode
  invertDelta?: boolean
}

function Stat({ label, value, delta, hint, invertDelta, className, children, ...props }: StatProps) {
  const positive = delta !== undefined && (invertDelta ? delta < 0 : delta >= 0)
  return (
    <div
      data-slot="stat"
      className={cn("flex flex-col gap-2 rounded-xl bg-card p-4 text-card-foreground shadow-surface", className)}
      {...props}
    >
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-semibold tracking-tight tabular">{value}</span>
        {delta !== undefined ? (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-sm px-1 font-mono text-[11px] tabular",
              positive ? "bg-success/12 text-success" : "bg-destructive/12 text-destructive"
            )}
          >
            {delta >= 0 ? <ArrowUpRightIcon className="size-3" /> : <ArrowDownRightIcon className="size-3" />}
            {Math.abs(delta).toFixed(1)}%
          </span>
        ) : null}
      </div>
      {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
      {children}
    </div>
  )
}

export { Stat }
