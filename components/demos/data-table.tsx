"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import { formatBytes } from "@/lib/format"

type Proc = { pid: number; name: string; status: "rodando" | "dormindo" | "parado"; cpu: number; mem: number }

const rows: Proc[] = [
  { pid: 4120, name: "terminal.exe", status: "rodando", cpu: 3.2, mem: 182_000_000 },
  { pid: 912, name: "ollama.exe", status: "rodando", cpu: 41.7, mem: 4_900_000_000 },
  { pid: 5532, name: "pwsh.exe", status: "dormindo", cpu: 0, mem: 96_000_000 },
  { pid: 7711, name: "node.exe", status: "rodando", cpu: 12.4, mem: 310_000_000 },
  { pid: 2208, name: "wsl.exe", status: "parado", cpu: 0, mem: 12_000_000 },
  { pid: 6034, name: "git.exe", status: "dormindo", cpu: 0.1, mem: 18_000_000 },
  { pid: 3301, name: "code.exe", status: "rodando", cpu: 7.9, mem: 720_000_000 },
]

const tone = { rodando: "success", dormindo: "secondary", parado: "destructive" } as const

const columns: DataTableColumn<Proc>[] = [
  { key: "name", header: "Processo", sortable: true, width: "40%" },
  { key: "pid", header: "PID", sortable: true, mono: true, align: "right", width: "5rem" },
  { key: "status", header: "Estado", sortable: true, width: "6.5rem", cell: (r) => <Badge variant={tone[r.status] as "secondary"}>{r.status}</Badge> },
  { key: "cpu", header: "CPU", sortable: true, mono: true, align: "right", cell: (r) => `${r.cpu.toFixed(1).replace(".", ",")}%` },
  { key: "mem", header: "Memória", sortable: true, mono: true, align: "right", cell: (r) => formatBytes(r.mem) },
]

export default function DataTableDemo() {
  const [opened, setOpened] = React.useState<string>("nenhum")
  return (
    <div className="flex w-full max-w-2xl flex-col gap-2">
      <DataTable rows={rows} columns={columns} rowId={(r) => String(r.pid)} selectable maxHeight="14rem" caption="Processos" onActivate={(r) => setOpened(r.name)} />
      <p className="font-mono text-xs text-muted-foreground">Enter ou duplo clique abre: {opened}. Setas navegam, Espaço seleciona, Shift+clique seleciona intervalo.</p>
    </div>
  )
}
