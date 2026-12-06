"use client"

import * as React from "react"
import { AppShell } from "@/components/blocks/app-shell"
import { PageHeader } from "@/components/blocks/container"
import { Scrollable } from "@/components/blocks/scrollable"
import { Sidebar } from "@/components/blocks/sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeftIcon, ArrowRightIcon, HomeIcon, LayoutDashboardIcon, PlusIcon } from "@/components/ui/icons"

type Column = "todo" | "doing" | "done"
type Card = { id: number; title: string; tag: string; col: Column }

const columns: { id: Column; title: string }[] = [
  { id: "todo", title: "A fazer" },
  { id: "doing", title: "Em andamento" },
  { id: "done", title: "Concluído" },
]

const seed: Card[] = [
  { id: 1, title: "Definir escopo do trimestre", tag: "Plano", col: "todo" },
  { id: 2, title: "Revisar tokens de cor", tag: "Design", col: "todo" },
  { id: 3, title: "Implementar busca global", tag: "Código", col: "doing" },
  { id: 4, title: "Corrigir foco no modal", tag: "A11y", col: "doing" },
  { id: 5, title: "Publicar versão 1.2", tag: "Release", col: "done" },
]

export default function KanbanTemplate() {
  const [cards, setCards] = React.useState(seed)
  const move = (id: number, dir: -1 | 1) =>
    setCards((cs) => cs.map((c) => {
      if (c.id !== id) return c
      const i = columns.findIndex((col) => col.id === c.col) + dir
      return columns[i] ? { ...c, col: columns[i].id } : c
    }))
  const add = () => setCards((cs) => [...cs, { id: Date.now(), title: "Nova tarefa", tag: "Geral", col: "todo" }])
  return (
    <div className="h-svh w-full min-w-0">
      <AppShell
        topbar={<span className="text-sm font-medium">Sprint 14</span>}
        sidebar={<Sidebar activeId="board" header={<span className="text-sm font-semibold">Acme Boards</span>} groups={[{ items: [{ id: "home", label: "Início", icon: <HomeIcon /> }, { id: "board", label: "Quadro", icon: <LayoutDashboardIcon /> }] }]} />}
      >
        <PageHeader title="Quadro" description="Mova cartões entre as colunas." actions={<Button size="sm" onClick={add}><PlusIcon />Tarefa</Button>} />
        <Scrollable axis="x" variant="thin" label="Colunas do quadro" className="pb-2">
          <div className="grid min-w-[44rem] grid-cols-3 gap-3">
            {columns.map((col) => {
              const items = cards.filter((c) => c.col === col.id)
              return (
                <section key={col.id} aria-label={col.title} className="flex min-w-0 flex-col gap-2 rounded-xl bg-canvas p-2 shadow-[inset_0_0_0_1px_var(--hairline)]">
                  <h2 className="flex items-center justify-between px-1.5 py-1 text-xs font-medium">{col.title}<Badge variant="secondary" className="tabular">{items.length}</Badge></h2>
                  {items.map((c) => (
                    <article key={c.id} className="flex flex-col gap-2 rounded-lg bg-card p-3 shadow-surface">
                      <p className="text-sm">{c.title}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{c.tag}</Badge>
                        <div className="flex">
                          <Button variant="ghost" size="icon-xs" aria-label="Mover para a esquerda" disabled={col.id === "todo"} onClick={() => move(c.id, -1)}><ArrowLeftIcon /></Button>
                          <Button variant="ghost" size="icon-xs" aria-label="Mover para a direita" disabled={col.id === "done"} onClick={() => move(c.id, 1)}><ArrowRightIcon /></Button>
                        </div>
                      </div>
                    </article>
                  ))}
                </section>
              )
            })}
          </div>
        </Scrollable>
      </AppShell>
    </div>
  )
}
