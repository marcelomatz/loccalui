import * as React from "react"
import {
  BellIcon, BotIcon, CloudIcon, CpuIcon, DatabaseIcon, FileCodeIcon, FolderOpenIcon, GitBranchIcon, GlobeIcon, KeyIcon, LayersIcon, LockIcon,
  MonitorIcon, PaletteIcon, RocketIcon, SearchIcon, SettingsIcon, ShieldCheckIcon, SparklesIcon, TerminalIcon, UsersIcon, ZapIcon, BarChartIcon, BoxIcon,
} from "@/components/ui/icons"

const icons: React.ComponentType<{ className?: string }>[] = [
  TerminalIcon, FolderOpenIcon, GitBranchIcon, BotIcon, CpuIcon, DatabaseIcon, ShieldCheckIcon, ZapIcon, SearchIcon, SettingsIcon, LayersIcon, GlobeIcon,
  FileCodeIcon, BoxIcon, CloudIcon, KeyIcon, BellIcon, BarChartIcon, UsersIcon, LockIcon, RocketIcon, SparklesIcon, MonitorIcon, PaletteIcon,
]

/** Faixa de icones da biblioteca propria (decorativa; a lista completa fica em /docs/icons). */
export function IconStrip() {
  return (
    <ul aria-hidden className="grid grid-cols-6 gap-px overflow-hidden rounded-xl bg-border shadow-surface sm:grid-cols-8 lg:grid-cols-12">
      {icons.map((Icon, i) => (
        <li key={i} className="flex aspect-square items-center justify-center bg-card text-muted-foreground transition-colors hover:text-brand">
          <Icon className="size-5" />
        </li>
      ))}
    </ul>
  )
}
