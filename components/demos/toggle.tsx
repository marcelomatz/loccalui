"use client"

import { useState } from "react"
import { BoldIcon, ItalicIcon, UnderlineIcon } from "@/components/ui/icons"
import { Toggle } from "@/components/ui/toggle"

export default function ToggleDemo() {
  const [bold, setBold] = useState(true)
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-1">
        <Toggle aria-label="Negrito" pressed={bold} onPressedChange={setBold}>
          <BoldIcon />
        </Toggle>
        <Toggle aria-label="Itálico" variant="outline">
          <ItalicIcon />
        </Toggle>
        <Toggle aria-label="Sublinhado" variant="outline" size="sm">
          <UnderlineIcon />
        </Toggle>
        <Toggle aria-label="Desabilitado" disabled variant="outline">
          <UnderlineIcon />
        </Toggle>
      </div>
      <p className="text-xs text-muted-foreground">Negrito: {bold ? "ativado" : "desativado"}</p>
    </div>
  )
}
