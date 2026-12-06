import * as React from "react"
import { CheckIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

type Step = { title: string; description?: string }

type StepperProps = React.ComponentProps<"ol"> & {
  steps: Step[]
  current: number
  orientation?: "horizontal" | "vertical"
}

function Stepper({ steps, current, orientation = "horizontal", className, ...props }: StepperProps) {
  return (
    <ol
      data-slot="stepper"
      data-orientation={orientation}
      className={cn(
        "flex",
        orientation === "horizontal" ? "w-full items-start" : "flex-col",
        className
      )}
      {...props}
    >
      {steps.map((step, index) => {
        const state = index < current ? "complete" : index === current ? "current" : "upcoming"
        const isLast = index === steps.length - 1
        return (
          <li
            key={step.title}
            data-state={state}
            aria-current={state === "current" ? "step" : undefined}
            className={cn(
              "group/step relative flex",
              orientation === "horizontal" ? "flex-1 flex-col gap-3" : "gap-3 pb-6 last:pb-0"
            )}
          >
            <div className={cn("flex items-center", orientation === "vertical" && "flex-col")}>
              <span
                className={cn(
                  "relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-xs tabular transition-colors",
                  "group-data-[state=complete]/step:bg-primary group-data-[state=complete]/step:text-primary-foreground",
                  "group-data-[state=current]/step:bg-background group-data-[state=current]/step:text-foreground group-data-[state=current]/step:ring-2 group-data-[state=current]/step:ring-brand",
                  "group-data-[state=upcoming]/step:bg-muted group-data-[state=upcoming]/step:text-muted-foreground group-data-[state=upcoming]/step:ring-1 group-data-[state=upcoming]/step:ring-border"
                )}
              >
                {state === "complete" ? <CheckIcon className="size-3.5" strokeWidth={2.5} /> : index + 1}
              </span>
              {!isLast ? (
                <span
                  aria-hidden
                  className={cn(
                    "bg-border group-data-[state=complete]/step:bg-primary",
                    orientation === "horizontal" ? "mx-2 h-px flex-1" : "absolute top-8 bottom-1 left-3.5 w-px"
                  )}
                />
              ) : null}
            </div>
            <div className={cn("flex flex-col gap-0.5", orientation === "horizontal" && "pr-4")}>
              <span className="text-sm font-medium text-foreground group-data-[state=upcoming]/step:text-muted-foreground">
                {step.title}
              </span>
              {step.description ? (
                <span className="text-xs leading-relaxed text-muted-foreground">{step.description}</span>
              ) : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export { Stepper }
export type { Step }
