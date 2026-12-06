"use client"

import * as React from "react"
import { Container, Section } from "@/components/blocks/container"
import { SiteFooter } from "@/components/blocks/site-footer"
import { SiteHeader } from "@/components/blocks/site-header"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Post = { id: number; title: string; excerpt: string; tag: string; author: string; initials: string; date: string; read: string }

const posts: Post[] = [
  { id: 1, title: "Interfaces densas sem cansar os olhos", excerpt: "Como equilibrar informação e respiro em aplicativos de trabalho.", tag: "Design", author: "Ana Souza", initials: "AS", date: "12 mar 2026", read: "6 min" },
  { id: 2, title: "Atalhos de teclado que os usuários aprendem", excerpt: "Padrões simples para tornar a navegação por teclado descobrível.", tag: "Produto", author: "Bruno Lima", initials: "BL", date: "04 mar 2026", read: "4 min" },
  { id: 3, title: "Do protótipo ao app desktop em uma semana", excerpt: "Um relato prático de empacotamento e atualização automática.", tag: "Engenharia", author: "Carla Dias", initials: "CD", date: "21 fev 2026", read: "8 min" },
  { id: 4, title: "Acessibilidade começa no primeiro componente", excerpt: "Foco, contraste e nomes acessíveis desde o início do projeto.", tag: "Design", author: "Ana Souza", initials: "AS", date: "09 fev 2026", read: "5 min" },
  { id: 5, title: "Medindo desempenho percebido", excerpt: "Métricas que realmente importam para quem usa o produto.", tag: "Engenharia", author: "Bruno Lima", initials: "BL", date: "28 jan 2026", read: "7 min" },
  { id: 6, title: "Escrevendo mensagens de erro úteis", excerpt: "Texto claro reduz chamados de suporte e frustração.", tag: "Produto", author: "Carla Dias", initials: "CD", date: "15 jan 2026", read: "3 min" },
]

const tags = ["Todos", "Design", "Produto", "Engenharia"]

export default function BlogTemplate() {
  const [tag, setTag] = React.useState("Todos")
  const [query, setQuery] = React.useState("")
  const visible = posts.filter((p) => (tag === "Todos" || p.tag === tag) && p.title.toLowerCase().includes(query.toLowerCase()))
  const brand = <span className="text-sm font-semibold tracking-tight">Caderno</span>
  return (
    <div className="min-h-svh w-full min-w-0 bg-background text-foreground">
      <SiteHeader brand={brand} links={[{ label: "Artigos", href: "#artigos", active: true }, { label: "Sobre", href: "#" }]} actions={<Button size="sm" variant="outline">Assinar</Button>} size="lg" />
      <main>
        <Section size="lg" eyebrow="Blog" title="Ideias sobre produto, design e engenharia" description="Textos curtos e práticos, publicados toda semana." className="pb-6 md:pb-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Tabs value={tag} onValueChange={setTag}>
              <TabsList variant="line" className="max-w-full overflow-x-auto no-scrollbar">
                {tags.map((t) => <TabsTrigger key={t} value={t}>{t}</TabsTrigger>)}
              </TabsList>
            </Tabs>
            <Input aria-label="Buscar artigos" placeholder="Buscar artigos" value={query} onChange={(e) => setQuery(e.target.value)} className="sm:max-w-56" />
          </div>
        </Section>
        <Container size="lg" id="artigos" className="pb-14">
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <li key={p.id} className="flex min-w-0 flex-col gap-4 rounded-xl bg-card p-5 shadow-surface">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary">{p.tag}</Badge>
                  <span className="text-xs text-muted-foreground tabular">{p.read}</span>
                </div>
                <h2 className="text-base font-semibold tracking-tight text-balance"><a href="#" className="hover:text-brand">{p.title}</a></h2>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
                <div className="flex items-center gap-2.5 border-t pt-3">
                  <Avatar className="size-6"><AvatarFallback className="text-[10px]">{p.initials}</AvatarFallback></Avatar>
                  <span className="min-w-0 flex-1 truncate text-xs">{p.author}</span>
                  <span className="text-xs text-muted-foreground tabular">{p.date}</span>
                </div>
              </li>
            ))}
          </ul>
          {visible.length === 0 ? <p className="py-12 text-center text-sm text-muted-foreground">Nenhum artigo encontrado.</p> : null}
          <Pagination className="mt-10">
            <PaginationContent>
              <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
              <PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem>
              <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
            </PaginationContent>
          </Pagination>
        </Container>
      </main>
      <SiteFooter brand={brand} description="Textos sobre construir bons produtos." columns={[{ title: "Seções", links: [{ label: "Design", href: "#" }, { label: "Produto", href: "#" }, { label: "Engenharia", href: "#" }] }]} legal="Caderno. Todos os direitos reservados." size="lg" />
    </div>
  )
}
