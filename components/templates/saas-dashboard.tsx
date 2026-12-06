"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { AppShell } from "@/components/blocks/app-shell"
import { PageHeader } from "@/components/blocks/container"
import { Sidebar } from "@/components/blocks/sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { BarChartIcon, CreditCardIcon, HomeIcon, SettingsIcon, UsersIcon } from "@/components/ui/icons"
import { Stat } from "@/components/ui/stat"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const series = {
  "7d": [{ d: "Seg", v: 420 }, { d: "Ter", v: 530 }, { d: "Qua", v: 480 }, { d: "Qui", v: 690 }, { d: "Sex", v: 740 }, { d: "Sáb", v: 510 }, { d: "Dom", v: 460 }],
  "30d": [{ d: "S1", v: 3100 }, { d: "S2", v: 3600 }, { d: "S3", v: 3300 }, { d: "S4", v: 4200 }],
}
const config = { v: { label: "Receita", color: "var(--chart-1)" } } satisfies ChartConfig

const invoices = [
  { id: "F-1042", client: "Atelier Nogueira", status: "Pago", value: "R$ 12.400,00" },
  { id: "F-1041", client: "Vinícola Serra Alta", status: "Pendente", value: "R$ 8.950,00" },
  { id: "F-1040", client: "Estúdio Lumen", status: "Pago", value: "R$ 21.300,00" },
  { id: "F-1039", client: "Casa Ômega", status: "Atrasado", value: "R$ 4.120,00" },
]
const tone = { Pago: "secondary", Pendente: "outline", Atrasado: "destructive" } as const

export default function SaasDashboardTemplate() {
  const [active, setActive] = React.useState("home")
  const [range, setRange] = React.useState<"7d" | "30d">("7d")
  return (
    <div className="h-svh w-full min-w-0">
      <AppShell
        brand={null}
        topbar={<span className="text-sm font-medium">Acme Cloud</span>}
        sidebar={
          <Sidebar
            activeId={active}
            onSelect={setActive}
            header={<span className="text-sm font-semibold">Acme Cloud</span>}
            groups={[
              { items: [
                { id: "home", label: "Painel", icon: <HomeIcon /> },
                { id: "reports", label: "Relatórios", icon: <BarChartIcon /> },
                { id: "customers", label: "Clientes", icon: <UsersIcon />, badge: 3 },
                { id: "billing", label: "Cobrança", icon: <CreditCardIcon /> },
              ] },
              { title: "Conta", items: [{ id: "settings", label: "Ajustes", icon: <SettingsIcon /> }] },
            ]}
          />
        }
      >
        <PageHeader title="Painel" description="Resumo dos últimos dias." actions={<Button size="sm">Novo relatório</Button>} />
        <div className="flex flex-col gap-4">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Stat label="Receita recorrente" value="R$ 84,2k" delta={12.4} hint="vs. mês anterior" />
            <Stat label="Usuários ativos" value="3.912" delta={4.1} />
            <Stat label="Churn" value="1,8%" delta={-0.4} invertDelta />
            <Stat label="Latência p95" value="182 ms" delta={-8.3} invertDelta />
          </div>
          <div className="min-w-0 rounded-xl bg-card p-4 shadow-surface">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-sm font-medium">Receita</span>
              <Tabs value={range} onValueChange={(v) => setRange(v as "7d" | "30d")}>
                <TabsList><TabsTrigger value="7d">7 dias</TabsTrigger><TabsTrigger value="30d">30 dias</TabsTrigger></TabsList>
              </Tabs>
            </div>
            <ChartContainer config={config} className="aspect-auto h-52 w-full">
              <AreaChart data={series[range]} margin={{ left: 4, right: 4 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="d" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                <Area dataKey="v" type="monotone" fill="var(--color-v)" fillOpacity={0.12} stroke="var(--color-v)" strokeWidth={1.5} />
              </AreaChart>
            </ChartContainer>
          </div>
          <div className="min-w-0 overflow-x-auto rounded-xl bg-card shadow-surface scrollbar-thin">
            <Table>
              <TableHeader><TableRow><TableHead>Fatura</TableHead><TableHead>Cliente</TableHead><TableHead>Estado</TableHead><TableHead className="text-right">Valor</TableHead></TableRow></TableHeader>
              <TableBody>
                {invoices.map((i) => (
                  <TableRow key={i.id}>
                    <TableCell className="font-mono text-xs">{i.id}</TableCell>
                    <TableCell>{i.client}</TableCell>
                    <TableCell><Badge variant={tone[i.status as keyof typeof tone]}>{i.status}</Badge></TableCell>
                    <TableCell className="text-right tabular">{i.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </AppShell>
    </div>
  )
}
