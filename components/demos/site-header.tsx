"use client"

import { SiteHeader } from "@/components/blocks/site-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function SiteHeaderDemo() {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-lg bg-background shadow-surface">
      <SiteHeader
        sticky={false}
        brand={<span className="text-sm font-semibold tracking-tight">Acme</span>}
        meta={<Badge variant="outline" className="hidden font-mono sm:inline-flex">v1.0</Badge>}
        links={[
          { label: "Produto", href: "#produto", active: true },
          { label: "Preços", href: "#precos" },
          { label: "Docs", href: "#docs" },
        ]}
        actions={<Button size="sm">Começar</Button>}
        labels={{ openMenu: "Abrir menu", menu: "Menu", navigation: "Navegação principal" }}
      />
      <div className="h-20" />
    </div>
  )
}
