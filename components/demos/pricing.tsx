"use client"

import { Pricing } from "@/components/blocks/pricing"

export default function PricingDemo() {
  return (
    <Pricing
      className="w-full lg:grid-cols-2"
      plans={[
        { name: "Gratuito", price: "R$ 0", period: "/mês", description: "Para começar.", features: ["1 projeto", "Comunidade"], cta: { label: "Começar", href: "#" } },
        { name: "Equipe", price: "R$ 49", period: "/mês", description: "Para times pequenos.", features: ["Projetos ilimitados", "Suporte prioritário"], cta: { label: "Assinar", href: "#" }, highlighted: true, badge: "Popular" },
      ]}
    />
  )
}
