"use client"

import { LogoCloud, Testimonials } from "@/components/blocks/testimonials"

export default function TestimonialsDemo() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-8">
      <LogoCloud label="Usado por equipes de" names={["Atelier", "Lumen", "Serra Alta", "Ômega"]} />
      <Testimonials
        className="lg:grid-cols-2"
        items={[
          { quote: "Reduzimos o tempo de montagem de telas pela metade.", name: "Ana Souza", role: "Design Lead", initials: "AS" },
          { quote: "A densidade é perfeita para o nosso app desktop.", name: "Bruno Lima", role: "Engenheiro", initials: "BL" },
        ]}
      />
    </div>
  )
}
