"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

type SettingsSectionDef = { id: string; label: string; description?: string; content: React.ReactNode }

type SettingsPageProps = {
  title: string
  description?: string
  sections: readonly SettingsSectionDef[]
  dirty?: boolean
  onSave?: () => void
  onReset?: () => void
  labels?: { save: string; reset: string; unsaved: string; nav: string }
  className?: string
}

/** Pagina de configuracoes web: indice de secoes a esquerda, formularios em cartoes e barra de salvar. */
function SettingsPage({ title, description, sections, dirty = false, onSave, onReset, labels = { save: "Salvar", reset: "Descartar", unsaved: "Alterações não salvas", nav: "Seções" }, className }: SettingsPageProps) {
  return (
    <div data-slot="settings-page" className={cn("flex min-w-0 flex-col gap-6", className)}>
      <header className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight md:text-2xl">{title}</h1>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </header>
      <div className="grid min-w-0 gap-8 lg:grid-cols-[12rem_minmax(0,1fr)]">
        <nav aria-label={labels.nav} className="no-scrollbar flex gap-1 overflow-x-auto lg:sticky lg:top-16 lg:flex-col lg:self-start">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-md px-2.5 py-1.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">{s.label}</a>
          ))}
        </nav>
        <div className="flex min-w-0 flex-col gap-6">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="flex min-w-0 scroll-mt-20 flex-col gap-4 rounded-xl bg-card p-5 shadow-surface">
              <div className="flex flex-col gap-1">
                <h2 className="text-sm font-medium">{s.label}</h2>
                {s.description ? <p className="text-sm text-muted-foreground">{s.description}</p> : null}
              </div>
              <Separator />
              {s.content}
            </section>
          ))}
          <div className="sticky bottom-2 flex items-center justify-between gap-3 rounded-xl bg-card px-4 py-2.5 shadow-floating">
            <span className={cn("text-xs text-muted-foreground", !dirty && "invisible")} role="status">{labels.unsaved}</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" disabled={!dirty} onClick={onReset}>{labels.reset}</Button>
              <Button size="sm" disabled={!dirty} onClick={onSave}>{labels.save}</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export { SettingsPage }
export type { SettingsSectionDef }
