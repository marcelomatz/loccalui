"use client"

import * as React from "react"
import { FolderIcon, HomeIcon, InboxIcon, SettingsIcon } from "@/components/ui/icons"
import { Sidebar } from "@/components/blocks/sidebar"

const groups = [
  { title: "Geral", items: [
    { id: "home", label: "Início", icon: <HomeIcon /> },
    { id: "inbox", label: "Caixa de entrada", icon: <InboxIcon />, badge: 12 },
  ] },
  { title: "Espaço", items: [
    { id: "files", label: "Arquivos", icon: <FolderIcon /> },
    { id: "settings", label: "Ajustes", icon: <SettingsIcon /> },
  ] },
]

export default function SidebarDemo() {
  const [active, setActive] = React.useState("home")
  return (
    <div className="flex h-72 gap-4">
      <Sidebar groups={groups} activeId={active} onSelect={setActive} header={<span className="text-sm font-medium">App</span>} className="rounded-lg border" />
      <Sidebar variant="rail" groups={groups} activeId={active} onSelect={setActive} header={<HomeIcon className="size-4" />} className="rounded-lg border" label="Navegação compacta" />
    </div>
  )
}
