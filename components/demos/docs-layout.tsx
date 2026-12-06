"use client"

import { DocsLayout } from "@/components/blocks/docs-layout"

export default function DocsLayoutDemo() {
  return (
    <div className="h-72 w-full min-w-0 overflow-hidden rounded-lg bg-background shadow-surface">
      <DocsLayout
        className="h-full gap-6 overflow-y-auto"
        nav={<p className="text-sm text-muted-foreground">Navegação</p>}
        toc={[{ id: "a", label: "Introdução" }, { id: "b", label: "Uso", level: 2 }]}
      >
        <h1 id="a" className="text-2xl font-semibold tracking-tight">Artigo</h1>
        <p className="mt-2 text-sm text-muted-foreground">Navegação à esquerda, conteúdo ao centro e índice à direita. Em telas pequenas só o artigo aparece.</p>
      </DocsLayout>
    </div>
  )
}
