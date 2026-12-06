"use client"

import { useState } from "react"
import { ArrowUpRightIcon, BellIcon, FilterIcon, InboxIcon, LayersIcon, PlusIcon, SearchIcon, SettingsIcon, UsersIcon } from "@/components/ui/icons"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Stat } from "@/components/ui/stat"
import { StatusBar, StatusBarItem, StatusBarSpacer, StatusDot } from "@/components/ui/status-bar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { TitleBar, WindowBody, WindowFrame, type Platform } from "@/components/ui/window-frame"
import { cn } from "@/lib/utils"

const nav = [
  { icon: InboxIcon, label: "Caixa de entrada", count: 12 },
  { icon: LayersIcon, label: "Projetos" },
  { icon: UsersIcon, label: "Clientes" },
  { icon: SettingsIcon, label: "Ajustes" },
]

const rows = [
  { client: "Atelier Nogueira", initials: "AN", status: "Pago", tone: "success", value: "R$ 12.400,00" },
  { client: "Vinícola Serra Alta", initials: "VS", status: "Pendente", tone: "warning", value: "R$ 8.950,00" },
  { client: "Estúdio Lumen", initials: "EL", status: "Pago", tone: "success", value: "R$ 21.300,00" },
  { client: "Casa Ômega", initials: "CO", status: "Atrasado", tone: "destructive", value: "R$ 4.120,00" },
] as const

const toneClass = {
  success: "bg-success/12 text-success",
  warning: "bg-warning/15 text-warning",
  destructive: "bg-destructive/12 text-destructive",
}

export function DesktopShowcase() {
  const [platform, setPlatform] = useState<Platform>("mac")
  const [active, setActive] = useState(0)

  return (
    <div className="flex flex-col items-center gap-5">
      <ToggleGroup
        value={[platform]}
        onValueChange={(v) => v[0] && setPlatform(v[0] as Platform)}
        variant="outline"
        size="sm"
        aria-label="Plataforma da janela"
      >
        <ToggleGroupItem value="mac">macOS</ToggleGroupItem>
        <ToggleGroupItem value="windows">Windows</ToggleGroupItem>
        <ToggleGroupItem value="linux">Linux</ToggleGroupItem>
      </ToggleGroup>

      <WindowFrame platform={platform} className="h-[34rem] w-full shadow-floating">
        <TitleBar title="Loccal Ledger">
          <Button variant="ghost" size="icon-xs" aria-label="Notificações"><BellIcon /></Button>
        </TitleBar>
        <WindowBody className="flex">
          <aside className="hidden w-52 shrink-0 flex-col gap-1 border-r bg-sidebar p-2 sm:flex">
            <button type="button" className="mb-2 flex h-8 items-center gap-2 rounded-md bg-background px-2 text-xs text-muted-foreground shadow-[inset_0_0_0_1px_var(--hairline)]">
              <SearchIcon className="size-3.5" />
              <span className="flex-1 text-left">Buscar</span>
              <Kbd>⌘K</Kbd>
            </button>
            {nav.map((item, i) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "flex h-8 items-center gap-2 rounded-md px-2 text-xs transition-colors",
                  active === i ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <item.icon className="size-3.5" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.count && <span className="tabular text-[11px] text-muted-foreground">{item.count}</span>}
              </button>
            ))}
            <div className="mt-auto flex items-center gap-2 rounded-md p-2">
              <Avatar className="size-6"><AvatarFallback className="text-[10px]">MM</AvatarFallback></Avatar>
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-xs font-medium">Ana Souza</span>
                <span className="truncate text-[11px] text-muted-foreground">Plano Studio</span>
              </div>
            </div>
          </aside>

          <div className="flex min-w-0 flex-1 flex-col gap-4 overflow-hidden p-4 md:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold">Faturamento</h3>
                <p className="text-xs text-muted-foreground">Abril de 2026</p>
              </div>
              <div className="flex gap-1.5">
                <Button variant="outline" size="sm"><FilterIcon />Filtrar</Button>
                <Button size="sm"><PlusIcon />Nova fatura</Button>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <Stat label="Recebido" value="R$ 48.290" delta={12.4} hint="vs. março" />
              <Stat label="A receber" value="R$ 13.070" delta={-3.2} hint="4 faturas" />
              <Stat label="Prazo médio" value="18 dias" delta={-9.1} invertDelta className="hidden md:flex" />
            </div>
            <div className="min-h-0 overflow-hidden rounded-lg bg-card shadow-surface">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Valor</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((r) => (
                    <TableRow key={r.client}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="size-5"><AvatarFallback className="text-[9px]">{r.initials}</AvatarFallback></Avatar>
                          <span className="truncate">{r.client}</span>
                        </div>
                      </TableCell>
                      <TableCell><Badge className={toneClass[r.tone]}>{r.status}</Badge></TableCell>
                      <TableCell className="text-right font-mono tabular">{r.value}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </WindowBody>
        <StatusBar>
          <StatusBarItem><StatusDot />Sincronizado</StatusBarItem>
          <StatusBarItem className="hidden sm:flex">Go 1.24 · Wails v3</StatusBarItem>
          <StatusBarSpacer />
          <StatusBarItem>
            Abrir no navegador <ArrowUpRightIcon className="size-3" />
          </StatusBarItem>
        </StatusBar>
      </WindowFrame>
    </div>
  )
}
