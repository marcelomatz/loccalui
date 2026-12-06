"use client"

import { FolderIcon, PlayIcon, SaveIcon, TerminalIcon, WifiIcon } from "@/components/ui/icons"
import { DesktopShell, Ribbon } from "@/components/blocks/desktop-shell"
import { Button } from "@/components/ui/button"
import { StatusBarItem, StatusBarSpacer } from "@/components/ui/status-bar"

export default function DesktopShellDemo() {
  return (
    <div className="h-72 w-full min-w-0 overflow-hidden rounded-lg shadow-surface">
      <DesktopShell
        platform="windows"
        title="Meu app"
        icon={<TerminalIcon />}
        ribbon={
          <Ribbon
            groups={[
              { id: "file", label: "Arquivo", children: <><Button variant="ghost" size="sm"><FolderIcon />Abrir</Button><Button variant="ghost" size="sm"><SaveIcon />Salvar</Button></> },
              { id: "run", label: "Executar", children: <Button variant="ghost" size="sm"><PlayIcon />Executar</Button> },
            ]}
          />
        }
        status={
          <>
            <StatusBarItem>Pronto</StatusBarItem>
            <StatusBarSpacer />
            <StatusBarItem tone="success"><WifiIcon />18 ms</StatusBarItem>
          </>
        }
      >
        <div className="flex min-w-0 flex-1 items-center justify-center text-sm text-muted-foreground">Área de trabalho</div>
      </DesktopShell>
    </div>
  )
}
