"use client"

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const data = [
  { month: "Jan", web: 1860, desktop: 800 },
  { month: "Fev", web: 3050, desktop: 2000 },
  { month: "Mar", web: 2370, desktop: 1200 },
  { month: "Abr", web: 2730, desktop: 1900 },
  { month: "Mai", web: 2090, desktop: 1300 },
  { month: "Jun", web: 3140, desktop: 2400 },
]

const config = {
  web: { label: "Web", color: "var(--chart-1)" },
  desktop: { label: "Desktop", color: "var(--chart-2)" },
} satisfies ChartConfig

export default function ChartDemo() {
  return (
    <div className="w-full rounded-xl bg-card p-4 shadow-surface">
      <div className="mb-4 flex flex-col gap-1">
        <span className="text-sm font-medium">Sessões ativas</span>
        <span className="text-xs text-muted-foreground">Janeiro – Junho 2026</span>
      </div>
      <ChartContainer config={config} className="aspect-auto h-56 w-full">
        <AreaChart data={data} margin={{ left: 4, right: 4 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
          <Area dataKey="desktop" type="monotone" fill="var(--color-desktop)" fillOpacity={0.12} stroke="var(--color-desktop)" strokeWidth={1.5} stackId="a" />
          <Area dataKey="web" type="monotone" fill="var(--color-web)" fillOpacity={0.12} stroke="var(--color-web)" strokeWidth={1.5} stackId="a" />
        </AreaChart>
      </ChartContainer>
    </div>
  )
}
