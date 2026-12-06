"use client"

import * as React from "react"
import { AppShell } from "@/components/blocks/app-shell"
import { PageHeader } from "@/components/blocks/container"
import { Sidebar } from "@/components/blocks/sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import { Field, FieldLabel } from "@/components/ui/field"
import { HomeIcon, SearchIcon, ShieldIcon, UsersIcon } from "@/components/ui/icons"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"

type User = { id: string; name: string; email: string; role: "Admin" | "Editor" | "Leitor"; active: boolean; last: string }

const seed: User[] = [
  { id: "u1", name: "Ana Souza", email: "ana@acme.com", role: "Admin", active: true, last: "hoje" },
  { id: "u2", name: "Bruno Lima", email: "bruno@acme.com", role: "Editor", active: true, last: "ontem" },
  { id: "u3", name: "Carla Dias", email: "carla@acme.com", role: "Leitor", active: false, last: "12 dias" },
  { id: "u4", name: "Diego Alves", email: "diego@acme.com", role: "Editor", active: true, last: "hoje" },
  { id: "u5", name: "Elisa Rocha", email: "elisa@acme.com", role: "Leitor", active: true, last: "3 dias" },
  { id: "u6", name: "Fábio Reis", email: "fabio@acme.com", role: "Leitor", active: false, last: "30 dias" },
]

export default function AdminPanelTemplate() {
  const [users, setUsers] = React.useState(seed)
  const [query, setQuery] = React.useState("")
  const [role, setRole] = React.useState("todos")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [editing, setEditing] = React.useState<User | null>(null)
  const rows = users.filter((u) => (role === "todos" || u.role === role) && (u.name + u.email).toLowerCase().includes(query.toLowerCase()))
  const columns: DataTableColumn<User>[] = [
    { key: "name", header: "Nome", sortable: true },
    { key: "email", header: "E-mail", sortable: true, mono: true, width: "13rem" },
    { key: "role", header: "Papel", sortable: true, width: "6rem" },
    { key: "active", header: "Estado", width: "6rem", cell: (u) => <Badge variant={u.active ? "secondary" : "outline"}>{u.active ? "Ativo" : "Inativo"}</Badge> },
    { key: "last", header: "Último acesso", mono: true, width: "8rem" },
  ]
  return (
    <div className="h-svh w-full min-w-0">
      <AppShell
        topbar={<span className="text-sm font-medium">Administração</span>}
        sidebar={<Sidebar activeId="users" header={<span className="text-sm font-semibold">Acme Admin</span>} groups={[{ items: [{ id: "home", label: "Visão geral", icon: <HomeIcon /> }, { id: "users", label: "Usuários", icon: <UsersIcon /> }, { id: "roles", label: "Permissões", icon: <ShieldIcon /> }] }]} />}
      >
        <PageHeader title="Usuários" description={`${users.length} contas neste espaço.`} actions={<Button size="sm">Convidar</Button>} />
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-40 flex-1 sm:max-w-xs">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input aria-label="Buscar usuários" placeholder="Buscar por nome ou e-mail" className="pl-8" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            <Select value={role} onValueChange={(v) => v && setRole(v)}>
              <SelectTrigger className="w-32" aria-label="Filtrar por papel"><SelectValue /></SelectTrigger>
              <SelectContent>
                {["todos", "Admin", "Editor", "Leitor"].map((r) => <SelectItem key={r} value={r}>{r === "todos" ? "Todos" : r}</SelectItem>)}
              </SelectContent>
            </Select>
            {selected.size > 0 ? <Button size="sm" variant="destructive" onClick={() => { setUsers(users.filter((u) => !selected.has(u.id))); setSelected(new Set()) }}>Remover {selected.size}</Button> : null}
          </div>
          <DataTable rows={rows} columns={columns} rowId={(u) => u.id} selectable selected={selected} onSelectedChange={setSelected} onActivate={setEditing} caption="Usuários" />
        </div>
        <Sheet open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
          <SheetContent side="right" className="w-80">
            <SheetHeader><SheetTitle>{editing?.name}</SheetTitle><SheetDescription>{editing?.email}</SheetDescription></SheetHeader>
            {editing ? (
              <div className="flex flex-col gap-4 px-4">
                <Field orientation="horizontal">
                  <Switch checked={editing.active} onCheckedChange={(v) => { const next = { ...editing, active: v }; setEditing(next); setUsers(users.map((u) => (u.id === next.id ? next : u))) }} />
                  <FieldLabel>Conta ativa</FieldLabel>
                </Field>
              </div>
            ) : null}
          </SheetContent>
        </Sheet>
      </AppShell>
    </div>
  )
}
