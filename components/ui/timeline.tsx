import * as React from "react"
import { cn } from "@/lib/utils"

function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol data-slot="timeline" className={cn("relative flex flex-col", className)} {...props} />
}

function TimelineItem({
  className,
  tone = "default",
  children,
  ...props
}: React.ComponentProps<"li"> & { tone?: "default" | "brand" | "success" | "destructive" }) {
  return (
    <li
      data-slot="timeline-item"
      data-tone={tone}
      className={cn("group/timeline relative flex gap-4 pb-6 last:pb-0", className)}
      {...props}
    >
      <div className="relative flex w-3 shrink-0 justify-center">
        <span
          aria-hidden
          className={cn(
            "relative z-10 mt-1.5 size-2.5 rounded-full bg-background ring-2 ring-border",
            "group-data-[tone=brand]/timeline:ring-brand group-data-[tone=success]/timeline:ring-success group-data-[tone=destructive]/timeline:ring-destructive"
          )}
        />
        <span aria-hidden className="absolute top-5 bottom-0 w-px bg-border group-last/timeline:hidden" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">{children}</div>
    </li>
  )
}

function TimelineTime({ className, ...props }: React.ComponentProps<"time">) {
  return <time className={cn("font-mono text-[11px] text-muted-foreground tabular", className)} {...props} />
}

function TimelineTitle({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm font-medium text-foreground", className)} {...props} />
}

function TimelineDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm leading-relaxed text-muted-foreground", className)} {...props} />
}

export { Timeline, TimelineItem, TimelineTime, TimelineTitle, TimelineDescription }
