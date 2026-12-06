"use client"

import { Hero } from "@/components/blocks/hero"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function HeroDemo() {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-lg bg-background shadow-surface">
      <Hero
        className="py-12 md:py-16"
        badge={<Badge variant="brand">Novo</Badge>}
        title="Entregue interfaces com precisão."
        description="Um título, uma descrição e as ações principais, centralizados ou divididos com mídia."
        actions={
          <>
            <Button size="lg">Começar</Button>
            <Button size="lg" variant="outline">Ver demonstração</Button>
          </>
        }
      />
    </div>
  )
}
