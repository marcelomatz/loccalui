"use client"

import { LayoutGridIcon, ListIcon, SplitHorizontalIcon as RowsIcon } from "@/components/ui/icons"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function ToggleGroupDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ToggleGroup defaultValue={["mensal"]} variant="outline" aria-label="Período">
        <ToggleGroupItem value="diario">Diário</ToggleGroupItem>
        <ToggleGroupItem value="semanal">Semanal</ToggleGroupItem>
        <ToggleGroupItem value="mensal">Mensal</ToggleGroupItem>
        <ToggleGroupItem value="anual">Anual</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup defaultValue={["grid"]} aria-label="Visualização">
        <ToggleGroupItem value="grid" aria-label="Grade"><LayoutGridIcon /></ToggleGroupItem>
        <ToggleGroupItem value="list" aria-label="Lista"><ListIcon /></ToggleGroupItem>
        <ToggleGroupItem value="rows" aria-label="Linhas"><RowsIcon /></ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
