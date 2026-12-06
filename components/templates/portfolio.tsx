"use client"

import { Container, Section } from "@/components/blocks/container"
import { Hero } from "@/components/blocks/hero"
import { SiteFooter } from "@/components/blocks/site-footer"
import { SiteHeader } from "@/components/blocks/site-header"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Timeline, TimelineDescription, TimelineItem, TimelineTime, TimelineTitle } from "@/components/ui/timeline"

const projects = [
  { name: "Aplicativo Ledger", kind: "Desktop", text: "Financeiro offline com sincronização.", tags: ["Go", "Wails"] },
  { name: "Painel Meridiano", kind: "Web", text: "Painel analítico para operações logísticas.", tags: ["React", "Gráficos"] },
  { name: "Sistema de design Alma", kind: "Design", text: "Tokens, componentes e documentação.", tags: ["Tokens", "A11y"] },
  { name: "Loja Cacau", kind: "E-commerce", text: "Catálogo e checkout em três etapas.", tags: ["Next.js"] },
]

export default function PortfolioTemplate() {
  const brand = <span className="text-sm font-semibold tracking-tight">Marina Costa</span>
  return (
    <div className="min-h-svh w-full min-w-0 bg-background text-foreground">
      <SiteHeader brand={brand} links={[{ label: "Projetos", href: "#projetos" }, { label: "Trajetória", href: "#trajetoria" }, { label: "Contato", href: "#contato" }]} actions={<Button size="sm">Falar comigo</Button>} size="lg" />
      <main>
        <Hero
          layout="split"
          badge={<Badge variant="secondary">Disponível para projetos</Badge>}
          title="Design e engenharia de produto."
          description="Sou designer e desenvolvedora. Crio interfaces claras e as coloco no ar."
          actions={<><Button size="lg">Ver projetos</Button><Button size="lg" variant="outline">Baixar currículo</Button></>}
          media={<div className="flex items-center justify-center rounded-2xl bg-canvas p-10 shadow-surface"><Avatar className="size-28"><AvatarFallback className="text-3xl">MC</AvatarFallback></Avatar></div>}
        />
        <Section id="projetos" size="lg" eyebrow="Projetos" title="Trabalhos selecionados">
          <ul className="grid gap-4 md:grid-cols-2">
            {projects.map((p) => (
              <li key={p.name} className="flex min-w-0 flex-col gap-3 rounded-xl bg-card p-5 shadow-surface">
                <div className="flex items-center justify-between gap-2"><h3 className="text-sm font-medium">{p.name}</h3><Badge variant="outline">{p.kind}</Badge></div>
                <p className="text-sm text-muted-foreground">{p.text}</p>
                <div className="flex flex-wrap gap-1.5">{p.tags.map((t) => <Badge key={t} variant="secondary">{t}</Badge>)}</div>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="trajetoria" size="md" eyebrow="Trajetória" title="Onde trabalhei" tone="canvas">
          <Timeline>
            <TimelineItem><TimelineTime>2024 - hoje</TimelineTime><TimelineTitle>Design Engineer, Lumen</TimelineTitle><TimelineDescription>Sistema de design e apps desktop.</TimelineDescription></TimelineItem>
            <TimelineItem><TimelineTime>2021 - 2024</TimelineTime><TimelineTitle>Desenvolvedora, Atelier</TimelineTitle><TimelineDescription>Plataforma de e-commerce.</TimelineDescription></TimelineItem>
            <TimelineItem><TimelineTime>2019 - 2021</TimelineTime><TimelineTitle>Designer, Estúdio Serra</TimelineTitle><TimelineDescription>Identidade e interfaces.</TimelineDescription></TimelineItem>
          </Timeline>
        </Section>
        <Container size="sm" id="contato" className="py-14 md:py-20">
          <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            <h2 className="text-2xl font-semibold tracking-tight">Vamos conversar</h2>
            <FieldGroup>
              <Field><FieldLabel htmlFor="pf-name">Nome</FieldLabel><Input id="pf-name" /></Field>
              <Field><FieldLabel htmlFor="pf-mail">E-mail</FieldLabel><Input id="pf-mail" type="email" /></Field>
              <Field><FieldLabel htmlFor="pf-msg">Mensagem</FieldLabel><Textarea id="pf-msg" rows={4} /></Field>
            </FieldGroup>
            <Button type="submit" className="self-start">Enviar mensagem</Button>
          </form>
        </Container>
      </main>
      <SiteFooter brand={brand} legal="Marina Costa. Feito com cuidado." size="lg" />
    </div>
  )
}
