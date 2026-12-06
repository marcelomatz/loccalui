"use client"

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

export default function ResizableDemo() {
  return (
    <div className="h-64 w-full max-w-xl overflow-hidden rounded-xl bg-card shadow-surface">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="28%" minSize="18%">
          <div className="flex h-full items-center justify-center bg-sidebar text-xs text-muted-foreground">Navegação</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="72%">
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="65%">
              <div className="flex h-full items-center justify-center text-xs text-muted-foreground">Editor</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="35%">
              <div className="flex h-full items-center justify-center font-mono text-xs text-muted-foreground">Terminal</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
