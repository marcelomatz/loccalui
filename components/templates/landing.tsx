"use client"

import { Cta } from "@/components/blocks/cta"
import { FeatureGrid } from "@/components/blocks/feature-grid"
import { Faq } from "@/components/blocks/faq"
import { Hero } from "@/components/blocks/hero"
import { Pricing } from "@/components/blocks/pricing"
import { Section } from "@/components/blocks/container"
import { SiteFooter } from "@/components/blocks/site-footer"
import { SiteHeader } from "@/components/blocks/site-header"
import { LogoCloud, Testimonials } from "@/components/blocks/testimonials"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BarChartIcon, ShieldCheckIcon, UsersIcon, ZapIcon } from "@/components/ui/icons"

const brand = <span className="text-sm font-semibold tracking-tight">Orbita</span>

export default function LandingTemplate() {
  return (
    <div className="min-h-svh w-full min-w-0 bg-background text-foreground">
      <SiteHeader
        brand={brand}
        links={[{ label: "Recursos", href: "#recursos" }, { label: "Preços", href: "#precos" }, { label: "Perguntas", href: "#faq" }]}
        actions={<Button size="sm">Começar grátis</Button>}
      />
      <main>
        <Hero
          badge={<Badge variant="brand">Versão 2 disponível</Badge>}
          title="Planeje, acompanhe e entregue em um só lugar."
          description="Orbita reúne tarefas, metas e relatórios para equipes que preferem clareza a ruído."
          actions={<><Button size="lg">Começar grátis</Button><Button size="lg" variant="outline">Agendar demonstração</Button></>}
        />
        <Section tone="canvas" className="py-10 md:py-10">
          <LogoCloud label="Equipes que confiam na Orbita" names={["Atelier", "Lumen", "Serra Alta", "Ômega", "Vértice"]} />
        </Section>
        <Section id="recursos" eyebrow="Recursos" title="Tudo o que a equipe precisa, nada além" description="Quatro pilares simples, pensados para o uso diário.">
          <FeatureGrid
            columns={4}
            items={[
              { icon: <ZapIcon />, title: "Rápido", description: "Atalhos de teclado em cada ação." },
              { icon: <UsersIcon />, title: "Colaborativo", description: "Comentários e menções em tempo real." },
              { icon: <BarChartIcon />, title: "Relatórios", description: "Painéis prontos com exportação." },
              { icon: <ShieldCheckIcon />, title: "Seguro", description: "Controle de acesso por papel." },
            ]}
          />
        </Section>
        <Section eyebrow="Depoimentos" title="Quem usa recomenda" tone="canvas">
          <Testimonials items={[
            { quote: "Em duas semanas toda a operação passou a rodar na Orbita.", name: "Ana Souza", role: "COO, Atelier", initials: "AS" },
            { quote: "Os relatórios acabaram com a reunião de segunda-feira.", name: "Bruno Lima", role: "Gerente, Lumen", initials: "BL" },
            { quote: "Simples de implantar e fácil de ensinar.", name: "Carla Dias", role: "Diretora, Ômega", initials: "CD" },
          ]} />
        </Section>
        <Section id="precos" eyebrow="Preços" title="Planos para cada fase" align="center">
          <Pricing plans={[
            { name: "Gratuito", price: "R$ 0", period: "/mês", description: "Para experimentar.", features: ["Até 3 projetos", "1 usuário"], cta: { label: "Começar", href: "#" } },
            { name: "Equipe", price: "R$ 49", period: "/usuário", description: "Para times em crescimento.", features: ["Projetos ilimitados", "Relatórios", "Suporte por e-mail"], cta: { label: "Assinar", href: "#" }, highlighted: true, badge: "Popular" },
            { name: "Empresa", price: "Sob consulta", description: "Para grandes operações.", features: ["SSO", "Auditoria", "Suporte dedicado"], cta: { label: "Falar com vendas", href: "#" } },
          ]} />
        </Section>
        <Section id="faq" eyebrow="FAQ" title="Perguntas frequentes" align="center" tone="canvas">
          <Faq items={[
            { question: "Posso cancelar quando quiser?", answer: "Sim. Não há fidelidade e os dados podem ser exportados." },
            { question: "Existe período de teste?", answer: "O plano gratuito não expira e o plano Equipe tem 14 dias de teste." },
            { question: "Os dados ficam no Brasil?", answer: "Sim, na região São Paulo, com backup diário." },
          ]} />
        </Section>
        <Section size="lg">
          <Cta title="Comece hoje, sem cartão de crédito." description="Crie seu espaço em menos de um minuto." actions={<><Button>Começar grátis</Button><Button variant="outline">Falar com vendas</Button></>} />
        </Section>
      </main>
      <SiteFooter
        brand={brand}
        description="Planejamento simples para equipes que entregam."
        columns={[
          { title: "Produto", links: [{ label: "Recursos", href: "#recursos" }, { label: "Preços", href: "#precos" }] },
          { title: "Empresa", links: [{ label: "Sobre", href: "#" }, { label: "Contato", href: "#" }] },
          { title: "Legal", links: [{ label: "Privacidade", href: "#" }, { label: "Termos", href: "#" }] },
        ]}
        legal="Orbita. Todos os direitos reservados."
      />
    </div>
  )
}
