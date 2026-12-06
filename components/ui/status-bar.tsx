import * as React from "react"
import { cn } from "@/lib/utils"

function StatusBar({
  className,
  density = "default",
  ...props
}: React.ComponentProps<"footer"> & { density?: "default" | "compact" }) {
  return (
    <footer
      data-slot="status-bar"
      data-density={density}
      className={cn(
        "flex h-7 data-[density=compact]:h-6 shrink-0 items-center gap-0.5 border-t bg-sidebar px-1.5 font-mono text-[11px] text-muted-foreground tabular select-none",
        className
      )}
      {...props}
    />
  )
}

function StatusBarItem({
  className,
  tone = "default",
  ...props
}: React.ComponentProps<"span"> & { tone?: "default" | "brand" | "success" | "warning" | "destructive" }) {
  return (
    <span
      data-slot="status-bar-item"
      data-tone={tone}
      className={cn(
        "inline-flex h-5 items-center gap-1.5 rounded-sm px-1.5 whitespace-nowrap [&_svg]:size-3",
        "data-[tone=brand]:text-brand data-[tone=success]:text-success data-[tone=warning]:text-warning data-[tone=destructive]:text-destructive",
        className
      )}
      {...props}
    />
  )
}

function StatusBarSpacer() {
  return <span aria-hidden className="flex-1" />
}

function StatusDot({ className, tone = "success" }: { className?: string; tone?: "success" | "warning" | "destructive" | "brand" }) {
  return (
    <span
      aria-hidden
      data-tone={tone}
      className={cn(
        "relative inline-flex size-1.5 rounded-full",
        "data-[tone=success]:bg-success data-[tone=warning]:bg-warning data-[tone=destructive]:bg-destructive data-[tone=brand]:bg-brand",
        className
      )}
    />
  )
}

export { StatusBar, StatusBarItem, StatusBarSpacer, StatusDot }
