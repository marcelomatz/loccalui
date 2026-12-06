"use client"

import { Kbd, KbdGroup } from "@/components/ui/kbd"

const shortcuts = [
  { label: "Paleta de comandos", keys: ["⌘", "K"] },
  { label: "Nova aba", keys: ["⌘", "T"] },
  { label: "Alternar barra lateral", keys: ["⌘", "B"] },
  { label: "Preferências", keys: ["⌘", ","] },
]

export default function KbdDemo() {
  return (
    <ul className="flex w-full max-w-xs flex-col gap-1">
      {shortcuts.map((s) => (
        <li key={s.label} className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-accent">
          <span className="text-muted-foreground">{s.label}</span>
          <KbdGroup>
            {s.keys.map((k) => (
              <Kbd key={k}>{k}</Kbd>
            ))}
          </KbdGroup>
        </li>
      ))}
    </ul>
  )
}
