"use client"

import * as React from "react"
import { StatusBar } from "@/components/ui/status-bar"
import { TitleBar, WindowBody, WindowFrame, type Platform } from "@/components/ui/window-frame"
import { cn } from "@/lib/utils"

type RibbonGroup = { id: string; label?: string; children: React.ReactNode }

/** Faixa de comandos de 44px: grupos de acoes separados por divisores. */
function Ribbon({ groups, label = "Barra de comandos", className }: { groups: readonly RibbonGroup[]; label?: string; className?: string }) {
  return (
    <div data-slot="ribbon" role="toolbar" aria-label={label} className={cn("no-scrollbar flex h-11 shrink-0 items-center gap-1 overflow-x-auto border-b bg-background px-2", className)}>
      {groups.map((g, i) => (
        <React.Fragment key={g.id}>
          {i > 0 ? <span aria-hidden className="mx-1 h-5 w-px shrink-0 bg-border" /> : null}
          <div role="group" aria-label={g.label} className="flex shrink-0 items-center gap-0.5">{g.children}</div>
        </React.Fragment>
      ))}
    </div>
  )
}

type DesktopShellProps = {
  platform?: Platform
  title?: string
  icon?: React.ReactNode
  /** Conteudo central/direito da TitleBar (ex.: OmniCommand). */
  titleActions?: React.ReactNode
  ribbon?: React.ReactNode
  /** Corpo: normalmente sidebar + area principal. */
  children: React.ReactNode
  /** Itens da StatusBar (24px). */
  status?: React.ReactNode
  labels?: Partial<{ minimise: string; maximise: string; restore: string; close: string }>
  className?: string
}

/** Shell de app desktop (Wails): TitleBar 38px, Ribbon 44px, corpo e StatusBar 24px. */
function DesktopShell({ platform = "windows", title, icon, titleActions, ribbon, children, status, labels, className }: DesktopShellProps) {
  return (
    <WindowFrame platform={platform} labels={labels} className={cn("h-full w-full min-w-0", className)}>
      <TitleBar title={title} icon={icon} className="h-[38px]">{titleActions}</TitleBar>
      {ribbon}
      <WindowBody className="min-w-0">{children}</WindowBody>
      <StatusBar density="compact">{status}</StatusBar>
    </WindowFrame>
  )
}

export { DesktopShell, Ribbon }
export type { RibbonGroup }
