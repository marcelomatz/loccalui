"use client"

import { FileCodeIcon, FileTextIcon, FolderIcon } from "@/components/ui/icons"
import { TreeView, type TreeItem } from "@/components/ui/tree-view"

const items: TreeItem[] = [
  {
    id: "app",
    label: "app",
    icon: <FolderIcon />,
    children: [
      { id: "main.go", label: "main.go", icon: <FileCodeIcon />, meta: "2.1k" },
      { id: "app.go", label: "app.go", icon: <FileCodeIcon />, meta: "840" },
    ],
  },
  {
    id: "frontend",
    label: "frontend",
    icon: <FolderIcon />,
    children: [
      {
        id: "src",
        label: "src",
        icon: <FolderIcon />,
        children: [
          { id: "App.tsx", label: "App.tsx", icon: <FileCodeIcon /> },
          { id: "main.tsx", label: "main.tsx", icon: <FileCodeIcon /> },
        ],
      },
      { id: "index.html", label: "index.html", icon: <FileTextIcon /> },
    ],
  },
  { id: "wails.json", label: "wails.json", icon: <FileTextIcon /> },
]

export default function TreeViewDemo() {
  return (
    <div className="w-full max-w-xs rounded-xl bg-sidebar p-2 shadow-surface">
      <TreeView
        aria-label="Arquivos do projeto"
        items={items}
        defaultExpanded={["frontend", "src"]}
        defaultSelectedId="App.tsx"
      />
    </div>
  )
}
