"use client"

import { useState } from "react"
import { SearchIcon } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { StatusBar, StatusBarItem, StatusBarSpacer, StatusDot } from "@/components/ui/status-bar"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { TitleBar, WindowBody, WindowFrame, type Platform } from "@/components/ui/window-frame"

export default function WindowFrameDemo() {
  const [platform, setPlatform] = useState<Platform>("mac")
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <ToggleGroup
        value={[platform]}
        onValueChange={(v) => v[0] && setPlatform(v[0] as Platform)}
        variant="outline"
        size="sm"
        aria-label="Plataforma"
      >
        <ToggleGroupItem value="mac">macOS</ToggleGroupItem>
        <ToggleGroupItem value="windows">Windows</ToggleGroupItem>
      </ToggleGroup>
      <WindowFrame platform={platform} className="h-72 w-full max-w-xl">
        <TitleBar title="Loccal Notes">
          <Button variant="ghost" size="icon-xs" aria-label="Buscar">
            <SearchIcon />
          </Button>
        </TitleBar>
        <WindowBody className="flex">
          <aside className="w-40 border-r bg-sidebar p-2 text-xs text-muted-foreground">
            <div className="rounded-md bg-sidebar-accent px-2 py-1.5 text-sidebar-accent-foreground">Todas as notas</div>
            <div className="px-2 py-1.5">Favoritas</div>
            <div className="px-2 py-1.5">Arquivadas</div>
          </aside>
          <div className="flex-1 p-4">
            <h3 className="text-sm font-medium">Roadmap Q2</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              A barra de título é arrastável no Wails. Os controles respeitam a plataforma.
            </p>
          </div>
        </WindowBody>
        <StatusBar>
          <StatusBarItem><StatusDot />Salvo</StatusBarItem>
          <StatusBarSpacer />
          <StatusBarItem>128 palavras</StatusBarItem>
        </StatusBar>
      </WindowFrame>
    </div>
  )
}
