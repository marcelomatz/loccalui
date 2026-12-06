"use client"

import * as React from "react"
import { FileTree, type FileNode } from "@/components/ui/file-tree"

const initial: FileNode[] = [
  {
    path: "src", name: "src", isDir: true,
    children: [
      { path: "src/main.go", name: "main.go", isDir: false, sizeLabel: "2.1 KB", gitStatus: "modified" },
      { path: "src/app.go", name: "app.go", isDir: false, sizeLabel: "9.4 KB", gitStatus: "added" },
    ],
  },
  { path: "docs", name: "docs", isDir: true },
  { path: "go.mod", name: "go.mod", isDir: false, sizeLabel: "714 B" },
  { path: "notes.txt", name: "notes.txt", isDir: false, gitStatus: "untracked" },
]

export default function FileTreeDemo() {
  const [nodes, setNodes] = React.useState(initial)
  const [expanded, setExpanded] = React.useState(["src"])
  const [selected, setSelected] = React.useState<string>()

  // Simula a carga assincrona de uma pasta ao abri-la.
  const load = (node: FileNode) => {
    window.setTimeout(() => {
      setNodes((ns) => ns.map((n) => n.path === node.path ? { ...n, children: [{ path: "docs/index.md", name: "index.md", isDir: false }] } : n))
    }, 400)
  }

  return (
    <div className="w-full max-w-xs rounded-lg bg-card p-1.5 shadow-surface">
      <FileTree
        aria-label="Arquivos"
        nodes={nodes}
        expanded={expanded}
        onExpandedChange={setExpanded}
        onExpand={load}
        selectedPath={selected}
        onSelect={(n) => setSelected(n.path)}
      />
    </div>
  )
}
