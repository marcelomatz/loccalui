"use client"

import { FeatureGrid } from "@/components/blocks/feature-grid"
import { LayersIcon, ShieldCheckIcon, ZapIcon } from "@/components/ui/icons"

export default function FeatureGridDemo() {
  return (
    <FeatureGrid
      className="w-full"
      items={[
        { icon: <ZapIcon />, title: "Rápido", description: "Renderização leve e densa." },
        { icon: <ShieldCheckIcon />, title: "Seguro", description: "Valores sensíveis nunca saem da máquina." },
        { icon: <LayersIcon />, title: "Componível", description: "Peças pequenas que se combinam." },
      ]}
    />
  )
}
