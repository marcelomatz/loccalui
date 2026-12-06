"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type SidebarItem = { id: string; label: string; icon?: React.ReactNode; href?: string; badge?: React.ReactNode }
type SidebarGroup = { title?: string; items: readonly SidebarItem[] }

type SidebarProps = {
  groups: readonly SidebarGroup[]
  activeId?: string
  /** Chamado ao ativar um item (modo app, sem navegacao). Itens com href navegam como links. */
  onSelect?: (id: string) => void
  header?: React.ReactNode
  footer?: React.ReactNode
  /** Variante: "web" (largura 240, links), "app" (denso, 224) ou "rail" (apenas icones, 48). */
  variant?: "web" | "app" | "rail"
  label?: string
  className?: string
}

/** Sidebar de navegacao para site (links) e aplicativo (estado local), com modo trilho de icones. */
function Sidebar({ groups, activeId, onSelect, header, footer, variant = "app", label = "Navegação lateral", className }: SidebarProps) {
  const rail = variant === "rail"
  return (
    <nav
      data-slot="sidebar"
      data-variant={variant}
      aria-label={label}
      className={cn("flex h-full min-h-0 shrink-0 flex-col border-r bg-sidebar", rail ? "w-12" : variant === "web" ? "w-60" : "w-56", className)}
    >
      {header ? <div className={cn("flex shrink-0 items-center border-b", rail ? "h-11 justify-center" : "h-11 px-3")}>{header}</div> : null}
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-2">
        {groups.map((g, gi) => (
          <div key={g.title ?? gi} className="flex flex-col gap-0.5">
            {g.title && !rail ? <p className="px-2 pb-1 text-[11px] font-medium tracking-wide text-muted-foreground">{g.title}</p> : null}
            {g.items.map((item) => {
              const active = item.id === activeId
              const cls = cn(
                "relative flex items-center gap-2 rounded-md text-left text-[13px] text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 aria-[current=page]:bg-muted aria-[current=page]:text-foreground [&_svg]:size-4 [&_svg]:shrink-0",
                rail ? "mx-auto size-8 justify-center" : "h-7 px-2"
              )
              const content = (
                <>
                  {item.icon}
                  {rail ? <span className="sr-only">{item.label}</span> : <span className="min-w-0 flex-1 truncate">{item.label}</span>}
                  {!rail && item.badge ? <Badge variant="secondary" className="h-4 px-1.5 text-[10px] tabular">{item.badge}</Badge> : null}
                </>
              )
              return item.href ? (
                <a key={item.id} href={item.href} aria-current={active ? "page" : undefined} className={cls} onClick={() => onSelect?.(item.id)}>{content}</a>
              ) : (
                <button key={item.id} type="button" aria-current={active ? "page" : undefined} className={cls} onClick={() => onSelect?.(item.id)}>{content}</button>
              )
            })}
          </div>
        ))}
      </div>
      {footer ? <div className="shrink-0 border-t p-2">{footer}</div> : null}
    </nav>
  )
}

export { Sidebar }
export type { SidebarItem, SidebarGroup }
