"use client"

import * as React from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { shellLabel } from "@/lib/shell-meta"

type ShellPickerProps = {
  /** Caminhos de executavel detectados pelo backend. */
  shells: string[]
  value?: string
  onValueChange?: (shell: string) => void
  /** Texto do item que usa a deteccao automatica; omita para nao oferecer a opcao. */
  autoLabel?: string
  placeholder?: string
  size?: "sm" | "default"
  disabled?: boolean
  className?: string
}

/** Valor reservado para "detectar automaticamente". O backend recebe string vazia. */
const AUTO_SHELL = ""
/** Chave interna do item automatico: o Select nao aceita string vazia como valor selecionado. */
const AUTO_KEY = "__auto__"

function ShellPicker({
  shells,
  value = AUTO_SHELL,
  onValueChange,
  autoLabel,
  placeholder = "Selecione um shell",
  size = "default",
  disabled,
  className,
}: ShellPickerProps) {
  const items = React.useMemo(() => {
    const list = shells.map((path) => ({ value: path, label: shellLabel(path), path }))
    return autoLabel ? [{ value: AUTO_KEY, label: autoLabel, path: "" }, ...list] : list
  }, [shells, autoLabel])

  return (
    <Select
      items={items}
      value={value === AUTO_SHELL && autoLabel ? AUTO_KEY : value}
      disabled={disabled}
      onValueChange={(next) => onValueChange?.(typeof next === "string" && next !== AUTO_KEY ? next : AUTO_SHELL)}
    >
      <SelectTrigger size={size} className={className} aria-label={placeholder}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            <span>{item.label}</span>
            {item.path ? (
              <span className="ml-2 max-w-56 truncate font-mono text-[11px] text-muted-foreground">{item.path}</span>
            ) : null}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export { ShellPicker, AUTO_SHELL }
export type { ShellPickerProps }
