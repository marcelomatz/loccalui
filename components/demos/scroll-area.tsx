"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const versions = Array.from({ length: 24 }, (_, i) => `v2.${24 - i}.0`)

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-64 w-56 rounded-xl bg-card shadow-surface">
      <div className="p-3">
        <h4 className="mb-3 px-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">Versões</h4>
        {versions.map((v, i) => (
          <div key={v}>
            <div className="flex items-center justify-between px-1 py-1.5 font-mono text-xs tabular">
              <span>{v}</span>
              <span className="text-muted-foreground">{i === 0 ? "atual" : `${i + 1}d`}</span>
            </div>
            {i < versions.length - 1 && <Separator />}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
