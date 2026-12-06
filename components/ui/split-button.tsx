"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDownIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

type SplitButtonLabels = { more: string }
const DEFAULT_LABELS: SplitButtonLabels = { more: "Mais opções" }

type SplitButtonProps = {
  /** Conteudo da acao principal. */
  children: React.ReactNode
  /** Acao principal (clique na parte esquerda). */
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  /** Itens do menu: use DropdownMenuItem & cia. */
  menu: React.ReactNode
  variant?: "default" | "outline" | "secondary" | "ghost"
  size?: "xs" | "sm" | "default"
  disabled?: boolean
  labels?: Partial<SplitButtonLabels>
  className?: string
}

const triggerSize = { xs: "icon-xs", sm: "icon-sm", default: "icon" } as const

/** Acao primaria com menu de alternativas, como "Executar" / "Executar como administrador". */
function SplitButton({ children, onClick, menu, variant = "default", size = "default", disabled, labels, className }: SplitButtonProps) {
  const l = { ...DEFAULT_LABELS, ...labels }
  return (
    <div data-slot="split-button" role="group" className={cn("inline-flex items-stretch", className)}>
      <Button type="button" variant={variant} size={size} disabled={disabled} onClick={onClick} className="rounded-r-none border-r-0">
        {children}
      </Button>
      <span aria-hidden className={cn("w-px self-stretch", variant === "default" ? "bg-primary-foreground/25" : "bg-border")} />
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button type="button" variant={variant} size={triggerSize[size]} disabled={disabled} aria-label={l.more} className="rounded-l-none border-l-0" />}
        >
          <ChevronDownIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-auto min-w-44">
          {menu}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { SplitButton }
export type { SplitButtonProps }
