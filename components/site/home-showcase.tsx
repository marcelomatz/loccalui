"use client"

import * as React from "react"
import { DesktopShell, Ribbon } from "@/components/blocks/desktop-shell"
import { Sidebar } from "@/components/blocks/sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import { FolderIcon, GitBranchIcon, HomeIcon, PlayIcon, SettingsIcon, TerminalIcon, WifiIcon } from "@/components/ui/icons"
import { Stat } from "@/components/ui/stat"
import { StatusBarItem, StatusBarSpacer, StatusDot } from "@/components/ui/status-bar"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { Platform } from "@/components/ui/window-frame"

export type HomeShowcaseLabels = {
  windows: string
  linux: string
  platform: string
  nav: { home: string; files: string; terminal: string; settings: string }
  group: string
  run: string
  open: string
  table: { name: string; status: string; cpu: string; caption: string }
  stats: { cpu: string; mem: string }
  ready: string
  synced: string
}

type Proc = { id: string; name: string; status: "ok" | "idle"; cpu: number }
const rows: Proc[] = [
  { id: "1", name: "wails-app", status: "ok", cpu: 3.2 },
  { id: "2", name: "ollama", status: "ok", cpu: 41.7 },
  { id: "3", name: "pwsh", status: "idle", cpu: 0 },
  { id: "4", name: "node", status: "ok", cpu: 12.4 },
  { id: "5", name: "git", status: "idle", cpu: 0.1 },
]

/** Janela de demonstracao do hero: DesktopShell (TitleBar, Ribbon, StatusBar) com Windows e Linux. */
export function HomeShowcase({ labels }: { labels: HomeShowcaseLabels }) {
  const [platform, setPlatform] = React.useState<Platform>("windows")
  const [active, setActive] = React.useState("home")
  const columns: DataTableColumn<Proc>[] = [
    { key: "name", header: labels.table.name, sortable: true },
    { key: "status", header: labels.table.status, width: "5rem", cell: (r) => <Badge variant={r.status === "ok" ? "secondary" : "outline"}>{r.status}</Badge> },
    { key: "cpu", header: labels.table.cpu, sortable: true, mono: true, align: "right", width: "4.5rem", cell: (r) => `${r.cpu.toFixed(1).replace(".", ",")}%` },
  ]
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <ToggleGroup aria-label={labels.platform} value={[platform]} onValueChange={(v) => v[0] && setPlatform(v[0] as Platform)} size="sm" className="self-center">
        <ToggleGroupItem value="windows">{labels.windows}</ToggleGroupItem>
        <ToggleGroupItem value="linux">{labels.linux}</ToggleGroupItem>
      </ToggleGroup>
      <div className="h-[22rem] min-w-0 overflow-hidden rounded-xl shadow-floating">
        <DesktopShell
          platform={platform}
          title="Loccal Terminal"
          icon={<TerminalIcon />}
          ribbon={<Ribbon groups={[{ id: "g", label: labels.group, children: <><Button variant="ghost" size="sm"><PlayIcon />{labels.run}</Button><Button variant="ghost" size="sm"><FolderIcon />{labels.open}</Button></> }]} />}
          status={<><StatusBarItem tone="brand"><GitBranchIcon />main</StatusBarItem><StatusBarItem><StatusDot />{labels.synced}</StatusBarItem><StatusBarSpacer /><StatusBarItem tone="success"><WifiIcon />18 ms</StatusBarItem></>}
        >
          <Sidebar
            variant="rail"
            activeId={active}
            onSelect={setActive}
            groups={[{ items: [
              { id: "home", label: labels.nav.home, icon: <HomeIcon /> },
              { id: "files", label: labels.nav.files, icon: <FolderIcon /> },
              { id: "terminal", label: labels.nav.terminal, icon: <TerminalIcon /> },
              { id: "settings", label: labels.nav.settings, icon: <SettingsIcon /> },
            ] }]}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-hidden p-3">
            <div className="grid grid-cols-2 gap-3">
              <Stat label={labels.stats.cpu} value="18%" delta={-3.1} invertDelta />
              <Stat label={labels.stats.mem} value="6,2 GB" delta={1.4} invertDelta />
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              <DataTable rows={rows} columns={columns} rowId={(r) => r.id} caption={labels.table.caption} />
            </div>
          </div>
        </DesktopShell>
      </div>
    </div>
  )
}
