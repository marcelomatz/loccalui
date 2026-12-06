"use client"

import * as React from "react"

import { NumberField } from "@/components/ui/number-field"

export default function NumberFieldDemo() {
  const [size, setSize] = React.useState<number | null>(13)
  const [scroll, setScroll] = React.useState<number | null>(10000)
  const [opacity, setOpacity] = React.useState<number | null>(0.95)
  return (
    <div className="grid w-full max-w-md grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 text-sm">
      <label htmlFor="nf-size">Tamanho da fonte</label>
      <NumberField id="nf-size" value={size} onValueChange={setSize} min={8} max={32} unit="px" />
      <label htmlFor="nf-scroll">Linhas de scrollback</label>
      <NumberField id="nf-scroll" value={scroll} onValueChange={setScroll} min={0} max={100000} step={1000} className="w-40" />
      <label htmlFor="nf-op">Opacidade da janela</label>
      <NumberField id="nf-op" value={opacity} onValueChange={setOpacity} min={0.3} max={1} step={0.05} fractionDigits={2} />
      <p className="col-span-2 text-xs text-muted-foreground">Setas somam o passo, Shift ou PageUp multiplicam por 10, Home e End vão aos limites. Aceita vírgula decimal.</p>
    </div>
  )
}
