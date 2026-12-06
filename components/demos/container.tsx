"use client"

import { Aside, Container, Main, PageHeader, Section } from "@/components/blocks/container"
import { Button } from "@/components/ui/button"

export default function ContainerDemo() {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-lg bg-background shadow-surface">
      <Section eyebrow="Seção" title="Título da seção" description="Section organiza cabeçalho e conteúdo dentro de um Container." tone="canvas" className="py-8 md:py-10" size="lg">
        <Container size="full" className="flex flex-col gap-4 px-0 md:flex-row md:px-0">
          <Main className="min-w-0 rounded-lg bg-card p-4 shadow-surface">
            <PageHeader title="Main" description="Região principal da página." actions={<Button size="sm">Ação</Button>} className="pb-0" />
          </Main>
          <Aside sticky={false} className="rounded-lg bg-card p-4 text-sm text-muted-foreground shadow-surface md:w-48">Aside: filtros, índice ou resumo.</Aside>
        </Container>
      </Section>
    </div>
  )
}
