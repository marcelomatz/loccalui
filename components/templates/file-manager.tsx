"use client"

import * as React from "react"
import { DesktopShell, Ribbon } from "@/components/blocks/desktop-shell"
import { Button } from "@/components/ui/button"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import { ArrowLeftIcon, FileIcon, FolderIcon, FolderPlusIcon, HardDriveIcon, HomeIcon, TrashIcon } from "@/components/ui/icons"
import { StatusBarItem, StatusBarSpacer } from "@/components/ui/status-bar"
import { Sidebar } from "@/components/blocks/sidebar"

type Entry = { id: string; name: string; kind: "pasta" | "arquivo"; size: number; modified: string }

const tree: Record<string, Entry[]> = {
  inicio: [
    { id: "1", name: "Documentos", kind: "pasta", size: 0, modified: "02/03/2026" },
    { id: "2", name: "Imagens", kind: "pasta", size: 0, modified: "28/02/2026" },
    { id: "3", name: "notas.txt", kind: "arquivo", size: 2_048, modified: "04/03/2026" },
    { id: "4", name: "relatorio.pdf", kind: "arquivo", size: 1_820_000, modified: "01/03/2026" },
  ],
  discos: [
    { id: "5", name: "C: Sistema", kind: "pasta", size: 0, modified: "-" },
    { id: "6", name: "D: Dados", kind: "pasta", size: 0, modified: "-" },
  ],
}

const size = (n: number) => (n === 0 ? "-" : n < 1024 ** 2 ? `${(n / 1024).toFixed(1).replace(".", ",")} KB` : `${(n / 1024 ** 2).toFixed(1).replace(".", ",")} MB`)

export default function FileManagerTemplate() {
  const [place, setPlace] = React.useState("inicio")
  const [items, setItems] = React.useState(tree)
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const rows = items[place] ?? []
  const columns: DataTableColumn<Entry>[] = [
    { key: "name", header: "Nome", sortable: true, cell: (e) => <span className="flex items-center gap-2">{e.kind === "pasta" ? <FolderIcon className="size-4 text-brand" /> : <FileIcon className="size-4 text-muted-foreground" />}{e.name}</span> },
    { key: "modified", header: "Modificado", mono: true, width: "8rem" },
    { key: "size", header: "Tamanho", sortable: true, mono: true, align: "right", width: "6rem", cell: (e) => size(e.size) },
  ]
  const remove = () => { setItems({ ...items, [place]: rows.filter((r) => !selected.has(r.id)) }); setSelected(new Set()) }
  return (
    <div className="h-svh w-full min-w-0">
      <DesktopShell
        platform="windows"
        title="Arquivos"
        icon={<FolderIcon />}
        ribbon={<Ribbon groups={[
          { id: "nav", label: "Navegação", children: <Button variant="ghost" size="sm" aria-label="Voltar"><ArrowLeftIcon /></Button> },
          { id: "edit", label: "Edição", children: <><Button variant="ghost" size="sm"><FolderPlusIcon />Nova pasta</Button><Button variant="ghost" size="sm" disabled={selected.size === 0} onClick={remove}><TrashIcon />Excluir</Button></> },
        ]} />}
        status={<><StatusBarItem>{rows.length} itens</StatusBarItem><StatusBarSpacer /><StatusBarItem>{selected.size} selecionados</StatusBarItem></>}
      >
        <Sidebar activeId={place} onSelect={(id) => { setPlace(id); setSelected(new Set()) }} groups={[{ title: "Locais", items: [{ id: "inicio", label: "Início", icon: <HomeIcon /> }, { id: "discos", label: "Discos", icon: <HardDriveIcon /> }] }]} />
        <ContextMenu>
          <ContextMenuTrigger className="min-w-0 flex-1 overflow-auto">
            <DataTable rows={rows} columns={columns} rowId={(r) => r.id} selectable selected={selected} onSelectedChange={setSelected} caption="Conteúdo da pasta" />
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem disabled={selected.size === 0} onClick={remove}>Excluir selecionados</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </DesktopShell>
    </div>
  )
}
