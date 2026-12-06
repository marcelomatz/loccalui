"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-8">
      <Tabs defaultValue="geral">
        <TabsList>
          <TabsTrigger value="geral">Geral</TabsTrigger>
          <TabsTrigger value="membros">Membros</TabsTrigger>
          <TabsTrigger value="faturamento">Faturamento</TabsTrigger>
        </TabsList>
        <TabsContent value="geral" className="pt-3 text-sm text-muted-foreground">
          Nome, endereço e região padrão do workspace.
        </TabsContent>
        <TabsContent value="membros" className="pt-3 text-sm text-muted-foreground">
          Convide pessoas e defina papéis de acesso.
        </TabsContent>
        <TabsContent value="faturamento" className="pt-3 text-sm text-muted-foreground">
          Plano atual, faturas e métodos de pagamento.
        </TabsContent>
      </Tabs>
      <Tabs defaultValue="preview">
        <TabsList variant="line">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Código</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
