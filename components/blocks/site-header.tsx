"use client"

import * as React from "react"
import { MenuIcon } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Container, type ContainerSize } from "@/components/blocks/container"
import { cn } from "@/lib/utils"

type NavLink = { label: string; href: string; active?: boolean }
type SiteHeaderLabels = { openMenu: string; menu: string; navigation: string; skip: string }

const DEFAULT_LABELS: SiteHeaderLabels = {
  openMenu: "Abrir menu",
  menu: "Menu",
  navigation: "Navegação principal",
  skip: "Pular para o conteúdo",
}

type SiteHeaderProps = {
  /** Marca (logo + nome); recebe o slot a esquerda. */
  brand: React.ReactNode
  links?: readonly NavLink[]
  /** Acoes a direita (busca, tema, idioma, botoes). */
  actions?: React.ReactNode
  /** Slot antes da marca (ex.: gatilho de menu proprio). Substitui o menu em gaveta padrao. */
  leading?: React.ReactNode
  /** Conteudo extra ao lado da marca (ex.: badge de versao). */
  meta?: React.ReactNode
  labels?: Partial<SiteHeaderLabels>
  size?: ContainerSize
  sticky?: boolean
  className?: string
}

/** Navbar de site: marca, links, acoes e menu em gaveta no mobile. */
function SiteHeader({ brand, links = [], actions, meta, leading, labels, size = "xl", sticky = true, className }: SiteHeaderProps) {
  const l = { ...DEFAULT_LABELS, ...labels }
  const [open, setOpen] = React.useState(false)
  return (
    <header data-slot="site-header" className={cn("z-40 border-b bg-background/80 backdrop-blur-xl", sticky && "sticky top-0", className)}>
      <Container size={size} className="flex h-14 items-center gap-3">
        {leading}
        {links.length > 0 && !leading ? (
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon-sm" className="md:hidden" aria-label={l.openMenu} />}>
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetHeader>
                <SheetTitle>{l.menu}</SheetTitle>
              </SheetHeader>
              <nav aria-label={l.navigation} className="flex flex-col gap-0.5 px-2">
                {links.map((link) => (
                  <a key={link.href + link.label} href={link.href} onClick={() => setOpen(false)} aria-current={link.active ? "page" : undefined} className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground">
                    {link.label}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        ) : null}
        <div className="flex min-w-0 items-center gap-2">{brand}{meta}</div>
        {links.length > 0 ? (
          <nav aria-label={l.navigation} className="ml-3 hidden items-center gap-0.5 md:flex">
            {links.map((link) => (
              <a key={link.href + link.label} href={link.href} aria-current={link.active ? "page" : undefined} className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground">
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
        <div className="ml-auto flex items-center gap-1">{actions}</div>
      </Container>
    </header>
  )
}

export { SiteHeader }
export type { NavLink, SiteHeaderLabels }
