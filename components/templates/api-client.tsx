"use client"

import * as React from "react"
import { DesktopShell } from "@/components/blocks/desktop-shell"
import { Scrollable } from "@/components/blocks/scrollable"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GlobeIcon, SendIcon, WifiIcon } from "@/components/ui/icons"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { StatusBarItem, StatusBarSpacer } from "@/components/ui/status-bar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

type Saved = { id: string; method: string; url: string }
const saved: Saved[] = [
  { id: "a", method: "GET", url: "https://api.acme.dev/v1/users" },
  { id: "b", method: "POST", url: "https://api.acme.dev/v1/users" },
  { id: "c", method: "DELETE", url: "https://api.acme.dev/v1/users/42" },
]

export default function ApiClientTemplate() {
  const [method, setMethod] = React.useState("GET")
  const [url, setUrl] = React.useState(saved[0].url)
  const [body, setBody] = React.useState('{\n  "name": "Ana"\n}')
  const [loading, setLoading] = React.useState(false)
  const [res, setRes] = React.useState<{ status: number; ms: number; body: string } | null>(null)
  const send = () => {
    setLoading(true)
    const t0 = performance.now()
    window.setTimeout(() => {
      setRes({ status: method === "POST" ? 201 : 200, ms: Math.round(performance.now() - t0), body: JSON.stringify({ ok: true, method, url, items: [{ id: 1, name: "Ana" }] }, null, 2) })
      setLoading(false)
    }, 450)
  }
  return (
    <div className="h-svh w-full min-w-0">
      <DesktopShell
        platform="windows"
        title="Cliente de API"
        icon={<GlobeIcon />}
        status={<><StatusBarItem tone="success"><WifiIcon />Online</StatusBarItem><StatusBarSpacer />{res ? <StatusBarItem>{res.status} em {res.ms} ms</StatusBarItem> : null}</>}
      >
        <nav aria-label="Requisições salvas" className="hidden w-56 shrink-0 flex-col gap-0.5 border-r bg-sidebar p-2 md:flex">
          <p className="px-2 pb-1 text-[11px] font-medium text-muted-foreground">Coleção</p>
          {saved.map((s) => (
            <button key={s.id} type="button" onClick={() => { setMethod(s.method); setUrl(s.url) }} className="flex h-7 items-center gap-2 rounded-md px-2 text-left text-[13px] text-muted-foreground hover:bg-muted hover:text-foreground">
              <span className={cn("w-12 font-mono text-[10px]", s.method === "DELETE" ? "text-destructive" : s.method === "POST" ? "text-warning" : "text-success")}>{s.method}</span>
              <span className="min-w-0 flex-1 truncate">{s.url.replace("https://api.acme.dev", "")}</span>
            </button>
          ))}
        </nav>
        <div className="flex min-w-0 flex-1 flex-col gap-3 p-3">
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); send() }}>
            <Select value={method} onValueChange={(v) => v && setMethod(v)}>
              <SelectTrigger className="w-28" aria-label="Método"><SelectValue /></SelectTrigger>
              <SelectContent>{["GET", "POST", "PUT", "DELETE"].map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
            </Select>
            <Input aria-label="Endereço" value={url} onChange={(e) => setUrl(e.target.value)} className="min-w-0 flex-1 font-mono text-xs" />
            <Button type="submit" disabled={loading}>{loading ? <Spinner /> : <SendIcon />}Enviar</Button>
          </form>
          <Tabs defaultValue="body" className="min-h-0 flex-1">
            <TabsList variant="line"><TabsTrigger value="body">Corpo</TabsTrigger><TabsTrigger value="headers">Cabeçalhos</TabsTrigger><TabsTrigger value="response">Resposta {res ? <Badge variant="secondary" className="tabular">{res.status}</Badge> : null}</TabsTrigger></TabsList>
            <TabsContent value="body" className="pt-3"><Textarea aria-label="Corpo da requisição" value={body} onChange={(e) => setBody(e.target.value)} className="h-40 font-mono text-xs" /></TabsContent>
            <TabsContent value="headers" className="pt-3 font-mono text-xs text-muted-foreground">Content-Type: application/json</TabsContent>
            <TabsContent value="response" className="pt-3">
              <Scrollable label="Corpo da resposta" axis="both" variant="track" className="h-48 rounded-md bg-card p-3 shadow-surface">
                <pre className="min-w-max font-mono text-xs">{res ? res.body : "Envie uma requisição para ver a resposta."}</pre>
              </Scrollable>
            </TabsContent>
          </Tabs>
        </div>
      </DesktopShell>
    </div>
  )
}
