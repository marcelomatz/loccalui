"use client"

import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const regions = [
  { value: "gru1", label: "São Paulo (gru1)" },
  { value: "iad1", label: "Washington (iad1)" },
  { value: "fra1", label: "Frankfurt (fra1)" },
  { value: "hnd1", label: "Tóquio (hnd1)" },
]

export default function SelectDemo() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label>Região de execução</Label>
      <Select items={regions} defaultValue="gru1">
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Américas</SelectLabel>
            <SelectItem value="gru1">São Paulo (gru1)</SelectItem>
            <SelectItem value="iad1">Washington (iad1)</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Europa & Ásia</SelectLabel>
            <SelectItem value="fra1">Frankfurt (fra1)</SelectItem>
            <SelectItem value="hnd1">Tóquio (hnd1)</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
