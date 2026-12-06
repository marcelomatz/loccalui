"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const MAX = 280

export default function TextareaDemo() {
  const [value, setValue] = useState("")
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="notes">Notas da versão</Label>
      <Textarea
        id="notes"
        value={value}
        maxLength={MAX}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Descreva o que mudou nesta versão..."
        className="min-h-24"
      />
      <span className="text-right font-mono text-[11px] text-muted-foreground tabular">
        {value.length}/{MAX}
      </span>
    </div>
  )
}
