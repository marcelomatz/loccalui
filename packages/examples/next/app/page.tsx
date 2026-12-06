// Server Component: os adaptadores de @loccal/react nao exigem "use client" para renderizar (HTML ja correto no servidor).
// O comportamento (teclado, foco) e ligado na hidratacao.
import { Button, StatusBar, Tabs, TabsContent, TabsList, TabsTrigger } from "@loccal/react"

export default function Page() {
  return (
    <main>
      <h1>Loccal UI com Next</h1>
      <Button>Salvar</Button>
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">Geral</TabsTrigger>
          <TabsTrigger value="b">Aparencia</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Painel geral</TabsContent>
        <TabsContent value="b">Painel de aparencia</TabsContent>
      </Tabs>
      <StatusBar items={[{ id: "git", label: "git", value: "main" }]} />
    </main>
  )
}
