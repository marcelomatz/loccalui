"use client"

import * as React from "react"
import { MenuIcon } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

type AppShellProps = {
  /** Sidebar (ex.: <Sidebar/>). Em telas pequenas abre em gaveta. */
  sidebar?: React.ReactNode
  /** Barra superior: busca, atalhos, usuario. */
  topbar?: React.ReactNode
  /** Marca exibida na gaveta mobile. */
  brand?: React.ReactNode
  children: React.ReactNode
  labels?: { openMenu: string; menu: string }
  className?: string
}

/** Shell de aplicativo cloud/dashboard: sidebar fixa (md+), topbar de 48px e area principal rolavel. */
function AppShell({ sidebar, topbar, brand, children, labels = { openMenu: "Abrir menu", menu: "Menu" }, className }: AppShellProps) {
  const [open, setOpen] = React.useState(false)
  return (
    <div data-slot="app-shell" className={cn("flex h-full min-h-0 w-full min-w-0 bg-background text-foreground", className)}>
      {sidebar ? <div className="hidden md:flex">{sidebar}</div> : null}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3">
          {sidebar ? (
            <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label={labels.openMenu} onClick={() => setOpen(true)}>
              <MenuIcon />
            </Button>
          ) : null}
          {topbar}
        </header>
        <main id="conteudo" tabIndex={-1} className="min-h-0 flex-1 overflow-y-auto p-4 outline-none scrollbar-thin md:p-6">{children}</main>
      </div>
      {sidebar ? (
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent side="left" className="w-64 p-0">
            <SheetHeader className="sr-only">
              <SheetTitle>{labels.menu}</SheetTitle>
            </SheetHeader>
            <div onClick={() => setOpen(false)} className="flex h-full">{brand}{sidebar}</div>
          </SheetContent>
        </Sheet>
      ) : null}
    </div>
  )
}

export { AppShell }
