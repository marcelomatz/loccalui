<script lang="ts">
  import { Button, Dialog, Select, StatusBar, Tabs, TabsContent, TabsList, TabsTrigger, TerminalTabs } from "@loccal/svelte"
  import { LOCALES, setLocale } from "@loccal/core"
  import { initialTabs, shells, statusItems } from "../demo-data.ts"

  let tabs = $state(initialTabs)
  let active = $state("1")
  let shell = $state<string>()
</script>

<h1>Loccal UI com Svelte</h1>
<div class="demo-row locale">{#each LOCALES as l (l.id)}<button onclick={() => setLocale(l.id)}>{l.short}</button>{/each}</div>
<h2>Button</h2>
<div class="demo-row">
  <Button>Padrao</Button><Button variant="outline">Outline</Button><Button variant="destructive" size="sm">Excluir</Button><Button loading>Salvando</Button>
</div>
<h2>Dialog</h2>
<Dialog title="Titulo do dialogo" description="Foco preso, ESC fecha.">
  {#snippet trigger(p)}<Button variant="outline" {...p}>Abrir dialogo</Button>{/snippet}
  <input placeholder="Primeiro campo" />
</Dialog>
<h2>Select</h2>
<Select bind:value={shell} options={shells} placeholder="Shell" />
<h2>Tabs</h2>
<Tabs defaultValue="a">
  <TabsList><TabsTrigger value="a">Geral</TabsTrigger><TabsTrigger value="b">Aparencia</TabsTrigger><TabsTrigger value="c" disabled>Avancado</TabsTrigger></TabsList>
  <TabsContent value="a">Painel geral</TabsContent><TabsContent value="b">Painel de aparencia</TabsContent><TabsContent value="c">Painel avancado</TabsContent>
</Tabs>
<h2>TerminalTabs + StatusBar</h2>
<div class="demo-frame">
  <TerminalTabs {tabs} activeId={active} onselect={(id) => (active = id)} onclose={(id) => (tabs = tabs.filter((t) => t.id !== id))} onreorder={(t) => (tabs = t)} onrename={(id, title) => (tabs = tabs.map((t) => (t.id === id ? { ...t, title } : t)))} onnew={() => (tabs = [...tabs, { id: String(Date.now()), title: "novo" }])} />
  <StatusBar items={statusItems} />
</div>
