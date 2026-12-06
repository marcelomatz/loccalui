"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type SettingsNavItem = {
  id: string
  label: string
  icon?: React.ReactNode
}

type SettingsLayoutLabels = { save: string; reset: string; unsaved: string; nav: string }

const DEFAULT_LABELS: SettingsLayoutLabels = {
  save: "Salvar",
  reset: "Descartar",
  unsaved: "Alterações não salvas",
  nav: "Seções de configuração",
}

type SettingsLayoutProps = {
  sections: SettingsNavItem[]
  activeId: string
  onActiveChange: (id: string) => void
  /** Ha alteracoes pendentes: habilita Salvar/Descartar e mostra o aviso. */
  dirty?: boolean
  onSave?: () => void
  onReset?: () => void
  labels?: Partial<SettingsLayoutLabels>
  children: React.ReactNode
  className?: string
}

function SettingsLayout({
  sections,
  activeId,
  onActiveChange,
  dirty = false,
  onSave,
  onReset,
  labels,
  children,
  className,
}: SettingsLayoutProps) {
  const l = { ...DEFAULT_LABELS, ...labels }
  const navRef = React.useRef<HTMLElement>(null)

  const onNavKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next = -1
    if (e.key === "ArrowDown") next = (index + 1) % sections.length
    else if (e.key === "ArrowUp") next = (index - 1 + sections.length) % sections.length
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = sections.length - 1
    if (next === -1) return
    e.preventDefault()
    onActiveChange(sections[next].id)
    navRef.current?.querySelectorAll<HTMLElement>("button")[next]?.focus()
  }

  return (
    <div
      data-slot="settings-layout"
      onKeyDown={(e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
          e.preventDefault()
          if (dirty) onSave?.()
        }
      }}
      className={cn("flex size-full min-h-0 flex-col bg-background", className)}
    >
      <div className="flex min-h-0 flex-1">
        <nav
          ref={navRef}
          aria-label={l.nav}
          className="flex w-48 shrink-0 flex-col gap-0.5 overflow-y-auto border-r bg-sidebar p-2"
        >
          {sections.map((s, index) => {
            const active = s.id === activeId
            return (
              <button
                key={s.id}
                type="button"
                aria-current={active ? "page" : undefined}
                tabIndex={active ? 0 : -1}
                onClick={() => onActiveChange(s.id)}
                onKeyDown={(e) => onNavKeyDown(e, index)}
                className={cn(
                  "flex h-8 items-center gap-2 rounded-md px-2 text-left text-sm text-muted-foreground outline-none transition-colors",
                  "hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60",
                  "aria-[current=page]:bg-accent aria-[current=page]:text-foreground [&_svg]:size-4 [&_svg]:shrink-0"
                )}
              >
                {s.icon}
                <span className="truncate">{s.label}</span>
              </button>
            )
          })}
        </nav>
        <div data-slot="settings-content" className="min-w-0 flex-1 overflow-y-auto px-6 py-5">
          <div className="mx-auto flex max-w-2xl flex-col gap-8">{children}</div>
        </div>
      </div>
      <footer className="flex h-11 shrink-0 items-center justify-end gap-2 border-t bg-sidebar px-4">
        <span
          role="status"
          aria-live="polite"
          className={cn("mr-auto text-xs text-warning transition-opacity", dirty ? "opacity-100" : "opacity-0")}
        >
          {l.unsaved}
        </span>
        <Button type="button" size="sm" variant="ghost" disabled={!dirty} onClick={onReset}>
          {l.reset}
        </Button>
        <Button type="button" size="sm" disabled={!dirty} onClick={onSave}>
          {l.save}
        </Button>
      </footer>
    </div>
  )
}

function SettingsSection({
  title,
  description,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & { title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <section data-slot="settings-section" className={cn("flex flex-col gap-4", className)} {...props}>
      <header className="flex flex-col gap-1 border-b pb-2">
        <h2 className="text-base font-semibold">{title}</h2>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </header>
      {children}
    </section>
  )
}

export { SettingsLayout, SettingsSection }
export type { SettingsNavItem, SettingsLayoutProps }
