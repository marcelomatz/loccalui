"use client"

import { AlertTriangleIcon, SearchIcon } from "@/components/ui/icons"
import { StatusPage } from "@/components/blocks/status-page"
import { Button } from "@/components/ui/button"

export default function StatusPageDemo() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      <div className="rounded-xl bg-card shadow-surface">
        <StatusPage code="404" icon={<SearchIcon />} title="Página não encontrada" description="O endereço não existe ou foi movido." actions={<Button size="sm">Voltar ao início</Button>} />
      </div>
      <div className="rounded-xl bg-card shadow-surface">
        <StatusPage icon={<AlertTriangleIcon />} title="Algo deu errado" description="Tente novamente em instantes." detail="ref: 7f3a-92c1" actions={<Button size="sm" variant="outline">Tentar de novo</Button>} />
      </div>
    </div>
  )
}
