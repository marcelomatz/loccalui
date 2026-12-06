"use client"

import * as React from "react"
import { AppShell } from "@/components/blocks/app-shell"
import { PageHeader } from "@/components/blocks/container"
import { Sidebar } from "@/components/blocks/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HomeIcon, MailIcon, SmartphoneIcon, TargetIcon, UsersIcon } from "@/components/ui/icons"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Timeline, TimelineDescription, TimelineItem, TimelineTime, TimelineTitle } from "@/components/ui/timeline"
import { cn } from "@/lib/utils"

type Contact = { id: string; name: string; company: string; stage: "Novo" | "Contato" | "Proposta" | "Ganho"; value: string; email: string }

const contacts: Contact[] = [
  { id: "c1", name: "Marina Costa", company: "Atelier Nogueira", stage: "Proposta", value: "R$ 32.000", email: "marina@atelier.com" },
  { id: "c2", name: "Rafael Moura", company: "Vinícola Serra Alta", stage: "Contato", value: "R$ 18.500", email: "rafael@serraalta.com" },
  { id: "c3", name: "Júlia Prado", company: "Estúdio Lumen", stage: "Novo", value: "R$ 9.800", email: "julia@lumen.com" },
  { id: "c4", name: "Tiago Neves", company: "Casa Ômega", stage: "Ganho", value: "R$ 54.000", email: "tiago@omega.com" },
]
const tone = { Novo: "outline", Contato: "secondary", Proposta: "brand", Ganho: "default" } as const

export default function CrmTemplate() {
  const [id, setId] = React.useState("c1")
  const current = contacts.find((c) => c.id === id) ?? contacts[0]
  return (
    <div className="h-svh w-full min-w-0">
      <AppShell
        topbar={<span className="text-sm font-medium">Relacionamento</span>}
        sidebar={<Sidebar activeId="contacts" header={<span className="text-sm font-semibold">Acme CRM</span>} groups={[{ items: [{ id: "home", label: "Início", icon: <HomeIcon /> }, { id: "contacts", label: "Contatos", icon: <UsersIcon /> }, { id: "deals", label: "Negócios", icon: <TargetIcon /> }] }]} />}
      >
        <PageHeader title="Contatos" description="Acompanhe cada relacionamento do primeiro contato ao fechamento." actions={<Button size="sm">Novo contato</Button>} />
        <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
          <ul className="flex min-w-0 flex-col gap-1 rounded-xl bg-card p-1.5 shadow-surface" aria-label="Lista de contatos">
            {contacts.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => setId(c.id)} aria-current={c.id === id ? "true" : undefined} className={cn("flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-muted", c.id === id && "bg-muted")}>
                  <Avatar className="size-8"><AvatarFallback className="text-xs">{c.name.slice(0, 2).toUpperCase()}</AvatarFallback></Avatar>
                  <span className="flex min-w-0 flex-1 flex-col"><span className="truncate text-sm font-medium">{c.name}</span><span className="truncate text-xs text-muted-foreground">{c.company}</span></span>
                  <Badge variant={tone[c.stage]}>{c.stage}</Badge>
                </button>
              </li>
            ))}
          </ul>
          <section className="flex min-w-0 flex-col gap-4 rounded-xl bg-card p-5 shadow-surface" aria-label="Detalhes do contato">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0"><h2 className="truncate text-lg font-semibold">{current.name}</h2><p className="text-sm text-muted-foreground">{current.company}</p></div>
              <div className="flex gap-2"><Button size="sm" variant="outline"><MailIcon />E-mail</Button><Button size="sm" variant="outline"><SmartphoneIcon />Ligar</Button></div>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div><dt className="text-xs text-muted-foreground">Valor estimado</dt><dd className="font-medium tabular">{current.value}</dd></div>
              <div className="min-w-0"><dt className="text-xs text-muted-foreground">E-mail</dt><dd className="truncate font-mono text-xs">{current.email}</dd></div>
            </dl>
            <Tabs defaultValue="atividade">
              <TabsList variant="line"><TabsTrigger value="atividade">Atividade</TabsTrigger><TabsTrigger value="notas">Notas</TabsTrigger></TabsList>
              <TabsContent value="atividade" className="pt-4">
                <Timeline>
                  <TimelineItem><TimelineTime>Hoje</TimelineTime><TimelineTitle>Proposta enviada</TimelineTitle><TimelineDescription>Versão 2 com desconto anual.</TimelineDescription></TimelineItem>
                  <TimelineItem><TimelineTime>Ontem</TimelineTime><TimelineTitle>Reunião realizada</TimelineTitle><TimelineDescription>Alinhamento de escopo.</TimelineDescription></TimelineItem>
                </Timeline>
              </TabsContent>
              <TabsContent value="notas" className="pt-4 text-sm text-muted-foreground">Prefere contato por e-mail pela manhã.</TabsContent>
            </Tabs>
          </section>
        </div>
      </AppShell>
    </div>
  )
}
