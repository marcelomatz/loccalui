"use client"

import * as React from "react"
import { DesktopShell, Ribbon } from "@/components/blocks/desktop-shell"
import { Scrollable } from "@/components/blocks/scrollable"
import { Button } from "@/components/ui/button"
import { FileTree, type FileNode } from "@/components/ui/file-tree"
import { GitBranchIcon, PlayIcon, SaveIcon, TerminalIcon, WifiIcon } from "@/components/ui/icons"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { StatusBarItem, StatusBarSpacer, StatusDot } from "@/components/ui/status-bar"
import { TerminalTabs, type TerminalTab } from "@/components/ui/terminal-tabs"

const files: FileNode[] = [
  { path: "src", name: "src", isDir: true, children: [
    { path: "src/main.go", name: "main.go", isDir: false, gitStatus: "modified" },
    { path: "src/app.go", name: "app.go", isDir: false },
  ] },
  { path: "go.mod", name: "go.mod", isDir: false },
  { path: "README.md", name: "README.md", isDir: false, gitStatus: "untracked" },
]

const sources: Record<string, string> = {
  "src/main.go": 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Olá, Wails")\n}\n',
  "src/app.go": "package main\n\ntype App struct{}\n",
  "go.mod": "module acme/app\n\ngo 1.23\n",
  "README.md": "# Meu app\n\nExecute com `go run .`\n",
}

export default function TerminalIdeTemplate() {
  const [expanded, setExpanded] = React.useState(["src"])
  const [selected, setSelected] = React.useState("src/main.go")
  const [tabs, setTabs] = React.useState<TerminalTab[]>([{ id: "t1", title: "pwsh" }])
  const [active, setActive] = React.useState("t1")
  const [lines, setLines] = React.useState<string[]>(["PS D:\\app> go version", "go version go1.23 windows/amd64"])
  const [input, setInput] = React.useState("")
  const run = () => {
    if (!input.trim()) return
    setLines((l) => [...l, `PS D:\\app> ${input}`, `executado: ${input}`])
    setInput("")
  }
  return (
    <div className="h-svh w-full min-w-0">
      <DesktopShell
        platform="windows"
        title="Meu app - Editor"
        icon={<TerminalIcon />}
        ribbon={
          <Ribbon groups={[
            { id: "file", label: "Arquivo", children: <Button variant="ghost" size="sm"><SaveIcon />Salvar</Button> },
            { id: "run", label: "Executar", children: <Button variant="ghost" size="sm"><PlayIcon />Executar</Button> },
          ]} />
        }
        status={
          <>
            <StatusBarItem tone="brand"><GitBranchIcon />main</StatusBarItem>
            <StatusBarItem><StatusDot />Sincronizado</StatusBarItem>
            <StatusBarSpacer />
            <StatusBarItem>Ln 6, Col 2</StatusBarItem>
            <StatusBarItem>UTF-8</StatusBarItem>
            <StatusBarItem tone="success"><WifiIcon />18 ms</StatusBarItem>
          </>
        }
      >
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize="24%" minSize="16%">
            <Scrollable label="Arquivos" variant="thin" className="h-full bg-sidebar p-1.5">
              <FileTree aria-label="Arquivos" nodes={files} expanded={expanded} onExpandedChange={setExpanded} selectedPath={selected} onSelect={(n) => !n.isDir && setSelected(n.path)} />
            </Scrollable>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="76%">
            <ResizablePanelGroup orientation="vertical">
              <ResizablePanel defaultSize="60%">
                <Scrollable label="Editor" axis="both" variant="desktop" className="h-full">
                  <pre className="min-w-max p-3 font-mono text-[13px] leading-relaxed tabular"><code>{sources[selected] ?? ""}</code></pre>
                </Scrollable>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize="40%">
                <div className="flex h-full min-h-0 flex-col">
                  <TerminalTabs
                    tabs={tabs}
                    activeId={active}
                    onSelect={setActive}
                    onNew={() => { const id = `t${tabs.length + 1}`; setTabs([...tabs, { id, title: "pwsh" }]); setActive(id) }}
                    onClose={(id) => { const next = tabs.filter((t) => t.id !== id); setTabs(next); if (active === id && next[0]) setActive(next[0].id) }}
                    onRename={(id, title) => setTabs(tabs.map((t) => (t.id === id ? { ...t, title } : t)))}
                    onReorder={setTabs}
                  />
                  <Scrollable label="Saída do terminal" variant="desktop" className="flex-1 bg-background p-2 font-mono text-xs">
                    {lines.map((l, i) => <div key={i} className="whitespace-pre-wrap">{l}</div>)}
                    <form onSubmit={(e) => { e.preventDefault(); run() }} className="flex gap-2">
                      <span className="text-brand">PS D:\app&gt;</span>
                      <input aria-label="Comando" value={input} onChange={(e) => setInput(e.target.value)} className="min-w-0 flex-1 bg-transparent outline-none" />
                    </form>
                  </Scrollable>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </DesktopShell>
    </div>
  )
}
