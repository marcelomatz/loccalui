"use client"

import { Scrollable, type ScrollVariant } from "@/components/blocks/scrollable"

const variants: { id: ScrollVariant; name: string; note: string }[] = [
  { id: "thin", name: "Fina", note: "8px, discreta, para listas e painéis." },
  { id: "desktop", name: "Desktop", note: "12px com polegar arredondado, como apps nativos." },
  { id: "hidden", name: "Oculta", note: "Rola sem barra visível, para trilhos e carrosséis." },
  { id: "shadow", name: "Sombras de borda", note: "Sombras indicam que há mais conteúdo acima e abaixo." },
  { id: "track", name: "Com trilho", note: "Trilho visível, para áreas de código e dados." },
]

const lines = Array.from({ length: 14 }, (_, i) => `Linha ${i + 1} de conteúdo rolável`)

export default function ScrollableDemo() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {variants.map((v) => (
        <div key={v.id} className="flex min-w-0 flex-col gap-2 rounded-xl bg-card p-3 shadow-surface">
          <div>
            <p className="text-sm font-medium">{v.name}</p>
            <p className="text-xs text-muted-foreground">{v.note}</p>
          </div>
          <Scrollable variant={v.id} label={v.name} className="h-32 rounded-md bg-background p-2 [--scroll-bg:var(--background)]">
            <ul className="flex flex-col gap-1 pr-1 text-xs text-muted-foreground">
              {lines.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </Scrollable>
        </div>
      ))}
    </div>
  )
}
