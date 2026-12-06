"use client"

import * as React from "react"

import { DropdownMenuItem, DropdownMenuSeparator, DropdownMenuShortcut } from "@/components/ui/dropdown-menu"
import { GitBranchIcon, PlayIcon, SaveIcon } from "@/components/ui/icons"
import { SplitButton } from "@/components/ui/split-button"

export default function SplitButtonDemo() {
  const [last, setLast] = React.useState("nenhuma")
  const pick = (label: string) => () => setLast(label)
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <SplitButton
          onClick={pick("Executar")}
          menu={
            <>
              <DropdownMenuItem onClick={pick("Executar como administrador")}>Executar como administrador</DropdownMenuItem>
              <DropdownMenuItem onClick={pick("Executar em novo painel")}>
                Executar em novo painel <DropdownMenuShortcut>Ctrl+Enter</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={pick("Executar com depurador")}>Executar com depurador</DropdownMenuItem>
            </>
          }
        >
          <PlayIcon data-icon="inline-start" />
          Executar
        </SplitButton>
        <SplitButton
          variant="outline"
          size="sm"
          onClick={pick("Salvar")}
          menu={
            <>
              <DropdownMenuItem onClick={pick("Salvar como…")}>Salvar como…</DropdownMenuItem>
              <DropdownMenuItem onClick={pick("Salvar tudo")}>Salvar tudo</DropdownMenuItem>
            </>
          }
        >
          <SaveIcon data-icon="inline-start" />
          Salvar
        </SplitButton>
        <SplitButton
          variant="secondary"
          size="xs"
          onClick={pick("Commit")}
          menu={
            <>
              <DropdownMenuItem onClick={pick("Commit e push")}>Commit e push</DropdownMenuItem>
              <DropdownMenuItem onClick={pick("Amend")}>Amend do último commit</DropdownMenuItem>
            </>
          }
        >
          <GitBranchIcon data-icon="inline-start" />
          Commit
        </SplitButton>
      </div>
      <p className="font-mono text-xs text-muted-foreground">Última ação: {last}</p>
    </div>
  )
}
