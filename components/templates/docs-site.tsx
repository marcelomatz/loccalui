"use client"

import * as React from "react"
import { DocsLayout } from "@/components/blocks/docs-layout"
import { Sidebar } from "@/components/blocks/sidebar"
import { SiteHeader } from "@/components/blocks/site-header"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { BookOpenIcon, CodeIcon, RocketIcon, SearchIcon } from "@/components/ui/icons"

const pages = [
  { id: "intro", label: "Introdução", icon: <BookOpenIcon /> },
  { id: "install", label: "Instalação", icon: <RocketIcon /> },
  { id: "api", label: "Referência da API", icon: <CodeIcon /> },
]

const content: Record<string, { title: string; text: string; code: string }> = {
  intro: { title: "Introdução", text: "Esta documentação apresenta os conceitos básicos do projeto e o caminho mais curto para a primeira execução.", code: "npm run dev" },
  install: { title: "Instalação", text: "Instale as dependências e execute o servidor local. O projeto exige Node 20 ou superior.", code: "npm install\nnpm run dev" },
  api: { title: "Referência da API", text: "A API expõe um cliente com métodos assíncronos. Todos retornam uma promessa e lançam erros tipados.", code: "const client = createClient({ token })\nawait client.projects.list()" },
}

export default function DocsSiteTemplate() {
  const [active, setActive] = React.useState("intro")
  const page = content[active]
  const brand = <span className="text-sm font-semibold tracking-tight">Docs Acme</span>
  return (
    <div className="min-h-svh w-full min-w-0 bg-background text-foreground">
      <SiteHeader
        brand={brand}
        meta={<Badge variant="outline" className="font-mono">v1.4</Badge>}
        links={pages.map((p) => ({ label: p.label, href: `#${p.id}`, active: p.id === active }))}
        actions={<Button variant="outline" size="sm" className="gap-2 text-muted-foreground"><SearchIcon />Buscar<Kbd>Ctrl K</Kbd></Button>}
      />
      <DocsLayout
        nav={<Sidebar variant="web" className="w-full border-0 bg-transparent" groups={[{ title: "Começar", items: pages }]} activeId={active} onSelect={setActive} label="Documentação" />}
        toc={[{ id: "visao", label: "Visão geral" }, { id: "exemplo", label: "Exemplo" }]}
      >
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>Docs</BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{page.title}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="text-3xl font-semibold tracking-tight">{page.title}</h1>
        <h2 id="visao" className="mt-8 text-lg font-semibold">Visão geral</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{page.text}</p>
        <h2 id="exemplo" className="mt-8 text-lg font-semibold">Exemplo</h2>
        <pre className="mt-3 max-w-full overflow-x-auto rounded-lg bg-card p-4 font-mono text-[13px] shadow-surface scrollbar-thin"><code>{page.code}</code></pre>
        <div className="mt-10 flex flex-wrap gap-2 border-t pt-6">
          {pages.filter((p) => p.id !== active).map((p) => <Button key={p.id} variant="outline" size="sm" onClick={() => setActive(p.id)}>{p.label}</Button>)}
        </div>
      </DocsLayout>
    </div>
  )
}
