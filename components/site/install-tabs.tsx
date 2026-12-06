"use client"

import type { ReactNode } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

/** Alterna o comando de instalacao entre npm e pnpm. */
export function InstallTabs({ npm, pnpm }: { npm: ReactNode; pnpm: ReactNode }) {
  return (
    <Tabs defaultValue="npm" className="min-w-0 gap-3">
      <TabsList variant="line">
        <TabsTrigger value="npm">npm</TabsTrigger>
        <TabsTrigger value="pnpm">pnpm</TabsTrigger>
      </TabsList>
      <TabsContent value="npm">{npm}</TabsContent>
      <TabsContent value="pnpm">{pnpm}</TabsContent>
    </Tabs>
  )
}
