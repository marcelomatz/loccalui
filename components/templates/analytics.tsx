"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts"
import { AppShell } from "@/components/blocks/app-shell"
import { PageHeader } from "@/components/blocks/container"
import { Sidebar } from "@/components/blocks/sidebar"
import { Button } from "@/components/ui/button"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { BarChartIcon, GlobeIcon, HomeIcon, LineChartIcon } from "@/components/ui/icons"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Stat } from "@/components/ui/stat"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const visits = [
  { m: "Jan", web: 1860, app: 800 }, { m: "Fev", web: 3050, app: 2000 }, { m: "Mar", web: 2370, app: 1200 },
  { m: "Abr", web: 2730, app: 1900 }, { m: "Mai", web: 2090, app: 1300 }, { m: "Jun", web: 3140, app: 2400 },
]
const config = { web: { label: "Web", color: "var(--chart-1)" }, app: { label: "App", color: "var(--chart-2)" } } satisfies ChartConfig
const sources = [{ name: "Busca orgânica", v: 46 }, { name: "Direto", v: 28 }, { name: "Indicação", v: 17 }, { name: "Redes", v: 9 }]

export default function AnalyticsTemplate() {
  const [kind, setKind] = React.useState<"bar" | "line">("bar")
  return (
    <div className="h-svh w-full min-w-0">
      <AppShell
        topbar={<span className="text-sm font-medium">Analítico</span>}
        sidebar={<Sidebar activeId="traffic" header={<span className="text-sm font-semibold">Acme Insights</span>} groups={[{ items: [{ id: "home", label: "Resumo", icon: <HomeIcon /> }, { id: "traffic", label: "Tráfego", icon: <BarChartIcon /> }, { id: "geo", label: "Origem", icon: <GlobeIcon /> }] }]} />}
      >
        <PageHeader title="Tráfego" description="Visitas por plataforma no semestre." actions={<Button size="sm" variant="outline">Exportar CSV</Button>} />
        <div className="flex flex-col gap-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Visitas" value="15,2k" delta={9.3} />
            <Stat label="Taxa de rejeição" value="38%" delta={-2.1} invertDelta />
            <Stat label="Duração média" value="3m 42s" delta={5.6} />
          </div>
          <div className="min-w-0 rounded-xl bg-card p-4 shadow-surface">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-sm font-medium">Visitas por mês</span>
              <ToggleGroup value={[kind]} onValueChange={(v) => v[0] && setKind(v[0] as "bar" | "line")}>
                <ToggleGroupItem value="bar" aria-label="Barras"><BarChartIcon /></ToggleGroupItem>
                <ToggleGroupItem value="line" aria-label="Linhas"><LineChartIcon /></ToggleGroupItem>
              </ToggleGroup>
            </div>
            <ChartContainer config={config} className="aspect-auto h-56 w-full">
              {kind === "bar" ? (
                <BarChart data={visits}><CartesianGrid vertical={false} /><XAxis dataKey="m" tickLine={false} axisLine={false} tickMargin={8} /><ChartTooltip content={<ChartTooltipContent />} /><Bar dataKey="web" fill="var(--color-web)" radius={3} /><Bar dataKey="app" fill="var(--color-app)" radius={3} /></BarChart>
              ) : (
                <LineChart data={visits}><CartesianGrid vertical={false} /><XAxis dataKey="m" tickLine={false} axisLine={false} tickMargin={8} /><ChartTooltip content={<ChartTooltipContent />} /><Line dataKey="web" stroke="var(--color-web)" strokeWidth={1.5} dot={false} /><Line dataKey="app" stroke="var(--color-app)" strokeWidth={1.5} dot={false} /></LineChart>
              )}
            </ChartContainer>
          </div>
          <div className="grid gap-3 rounded-xl bg-card p-4 shadow-surface sm:grid-cols-2">
            {sources.map((s) => (
              <Progress key={s.name} value={s.v}><ProgressLabel>{s.name}</ProgressLabel><ProgressValue /></Progress>
            ))}
          </div>
        </div>
      </AppShell>
    </div>
  )
}
