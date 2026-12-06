"use client"

import * as React from "react"
import { BarChartIcon, HomeIcon, SettingsIcon, UsersIcon } from "@/components/ui/icons"
import { AppShell } from "@/components/blocks/app-shell"
import { PageHeader } from "@/components/blocks/container"
import { Sidebar } from "@/components/blocks/sidebar"
import { Stat } from "@/components/ui/stat"

export default function AppShellDemo() {
  const [active, setActive] = React.useState("home")
  return (
    <div className="h-80 w-full min-w-0 overflow-hidden rounded-lg shadow-surface">
      <AppShell
        sidebar={
          <Sidebar
            activeId={active}
            onSelect={setActive}
            header={<span className="text-sm font-semibold">Acme Cloud</span>}
            groups={[{ items: [
              { id: "home", label: "Painel", icon: <HomeIcon /> },
              { id: "reports", label: "Relatórios", icon: <BarChartIcon /> },
              { id: "users", label: "Clientes", icon: <UsersIcon /> },
              { id: "settings", label: "Ajustes", icon: <SettingsIcon /> },
            ] }]}
          />
        }
        topbar={<span className="text-sm text-muted-foreground">Workspace</span>}
      >
        <PageHeader title="Painel" description="Visão geral dos últimos 30 dias." />
        <div className="grid gap-3 sm:grid-cols-2">
          <Stat label="Receita" value="R$ 84,2k" delta={12.4} />
          <Stat label="Usuários" value="3.912" delta={4.1} />
        </div>
      </AppShell>
    </div>
  )
}
