"use client"

import { Stat } from "@/components/ui/stat"

export default function StatDemo() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      <Stat label="Receita recorrente" value="R$ 84,2k" delta={12.4} hint="vs. mês anterior" />
      <Stat label="Usuários ativos" value="3.912" delta={4.1} hint="últimos 30 dias" />
      <Stat label="Latência p95" value="182 ms" delta={-8.3} invertDelta hint="menor é melhor" />
    </div>
  )
}
