"use client"

import { CheckIcon } from "@/components/ui/icons"
import { Badge } from "@/components/ui/badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>Padrão</Badge>
      <Badge variant="secondary">Secundário</Badge>
      <Badge variant="outline">Contorno</Badge>
      <Badge variant="brand">Novo</Badge>
      <Badge variant="success">
        <CheckIcon data-icon="inline-start" />
        Ativo
      </Badge>
      <Badge variant="warning">Pendente</Badge>
      <Badge variant="destructive">Falhou</Badge>
      <Badge variant="secondary" className="font-mono tabular">v2.4.0</Badge>
    </div>
  )
}
