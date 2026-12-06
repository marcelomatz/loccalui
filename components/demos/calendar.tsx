"use client"

import { useState } from "react"
import { ptBR } from "react-day-picker/locale"
import type { DateRange } from "react-day-picker"
import { Calendar } from "@/components/ui/calendar"

export default function CalendarDemo() {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 3, 8),
    to: new Date(2026, 3, 14),
  })
  return (
    <Calendar
      mode="range"
      locale={ptBR}
      defaultMonth={new Date(2026, 3, 1)}
      selected={range}
      onSelect={setRange}
      className="rounded-xl bg-card shadow-surface"
    />
  )
}
