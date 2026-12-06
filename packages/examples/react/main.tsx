import { useState } from "react"
import { createRoot } from "react-dom/client"
import { Button, Dialog, Select, StatusBar, Tabs, TabsContent, TabsList, TabsTrigger, TerminalTabs } from "@loccal/react"
import { LOCALES, setLocale } from "@loccal/core"
import { initialTabs, shells, statusItems } from "../demo-data.ts"
import "../demo.css"

function App() {
  const [tabs, setTabs] = useState(initialTabs)
  const [active, setActive] = useState("1")
  const [shell, setShell] = useState<string>()
  return (
    <>
      <h1>Loccal UI com React</h1>
      <div className="demo-row locale">{LOCALES.map((l) => <button key={l.id} onClick={() => setLocale(l.id)}>{l.short}</button>)}</div>
      <h2>Button</h2>
      <div className="demo-row">
        <Button>Padrao</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="destructive" size="sm">Excluir</Button>
        <Button loading>Salvando</Button>
      </div>
      <h2>Dialog</h2>
      <Dialog title="Titulo do dialogo" description="Foco preso, ESC fecha." trigger={(p) => <Button variant="outline" {...p}>Abrir dialogo</Button>}>
        <input placeholder="Primeiro campo" />
      </Dialog>
      <h2>Select</h2>
      <Select options={shells} value={shell} onValueChange={setShell} placeholder="Shell" />
      <h2>Tabs</h2>
      <Tabs defaultValue="a">
        <TabsList><TabsTrigger value="a">Geral</TabsTrigger><TabsTrigger value="b">Aparencia</TabsTrigger><TabsTrigger value="c" disabled>Avancado</TabsTrigger></TabsList>
        <TabsContent value="a">Painel geral</TabsContent><TabsContent value="b">Painel de aparencia</TabsContent><TabsContent value="c">Painel avancado</TabsContent>
      </Tabs>
      <h2>TerminalTabs + StatusBar</h2>
      <div className="demo-frame">
        <TerminalTabs tabs={tabs} activeId={active} onSelect={setActive} onClose={(id) => setTabs((t) => t.filter((x) => x.id !== id))} onReorder={setTabs} onRename={(id, title) => setTabs((t) => t.map((x) => (x.id === id ? { ...x, title } : x)))} onNew={() => setTabs((t) => [...t, { id: String(Date.now()), title: "novo" }])} />
        <StatusBar items={statusItems} />
      </div>
    </>
  )
}
createRoot(document.getElementById("root")!).render(<App />)
