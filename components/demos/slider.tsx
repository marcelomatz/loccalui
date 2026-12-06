"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

export default function SliderDemo() {
  const [volume, setVolume] = useState(64)
  const [range, setRange] = useState([120, 680])
  return (
    <div className="grid w-full max-w-sm gap-8">
      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <Label>Volume</Label>
          <span className="font-mono text-xs text-muted-foreground tabular">{volume}%</span>
        </div>
        <Slider value={volume} onValueChange={(v) => setVolume(v as number)} max={100} aria-label="Volume" />
      </div>
      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <Label>Faixa de preço</Label>
          <span className="font-mono text-xs text-muted-foreground tabular">
            R$ {range[0]} – R$ {range[1]}
          </span>
        </div>
        <Slider value={range} onValueChange={(v) => setRange(v as number[])} max={1000} step={10} aria-label="Faixa de preço" />
      </div>
    </div>
  )
}
