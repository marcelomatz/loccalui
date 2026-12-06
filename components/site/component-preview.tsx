"use client"

import type { ReactNode } from "react"
import { demos } from "@/components/demos"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function ComponentPreview({ slug, code }: { slug: string; code: ReactNode }) {
  const Demo = demos[slug]
  return (
    <Tabs defaultValue="preview" className="gap-3">
      <TabsList variant="line">
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Código</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">
        <div className="flex min-h-80 items-center justify-center rounded-xl bg-canvas p-6 shadow-[inset_0_0_0_1px_var(--hairline)] md:p-12 [background-image:radial-gradient(var(--hairline)_1px,transparent_1px)] [background-size:16px_16px]">
          {Demo ? <Demo /> : <p className="text-sm text-muted-foreground">Demo indisponível.</p>}
        </div>
      </TabsContent>
      <TabsContent value="code">{code}</TabsContent>
    </Tabs>
  )
}
