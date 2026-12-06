"use client"

import { Separator } from "@/components/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 text-sm">
      <div>
        <p className="font-medium">Loccal UI</p>
        <p className="text-muted-foreground">Design system do Loccal UI.</p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-3">
        <span>Componentes</span>
        <Separator orientation="vertical" />
        <span>Blocos</span>
        <Separator orientation="vertical" />
        <span>Modelos</span>
      </div>
    </div>
  )
}
