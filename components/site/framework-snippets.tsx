"use client"

import type { ReactNode } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export type SnippetTab = { id: string; label: string; content: ReactNode }

/** Abas por alvo (HTML, CSS, React, Next, Vue, Svelte, Angular). O conteudo e renderizado no servidor. */
export function FrameworkSnippets({ tabs, defaultTab }: { tabs: SnippetTab[]; defaultTab?: string }) {
  return (
    <Tabs defaultValue={defaultTab ?? tabs[0]?.id} className="min-w-0 gap-3">
      <TabsList variant="line" className="flex-wrap">
        {tabs.map((t) => (
          <TabsTrigger key={t.id} value={t.id}>
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((t) => (
        <TabsContent key={t.id} value={t.id}>
          {t.content}
        </TabsContent>
      ))}
    </Tabs>
  )
}
