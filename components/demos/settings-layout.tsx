"use client"

import * as React from "react"
import { BotIcon, PaletteIcon, TerminalIcon } from "@/components/ui/icons"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { SettingsLayout, SettingsSection } from "@/components/ui/settings-layout"

const sections = [
  { id: "terminal", label: "Terminal", icon: <TerminalIcon /> },
  { id: "appearance", label: "Aparência", icon: <PaletteIcon /> },
  { id: "ai", label: "IA local", icon: <BotIcon /> },
]

export default function SettingsLayoutDemo() {
  const [active, setActive] = React.useState("terminal")
  const [saved, setSaved] = React.useState({ scrollback: "1000", ai: false })
  const [draft, setDraft] = React.useState(saved)
  const dirty = draft.scrollback !== saved.scrollback || draft.ai !== saved.ai
  return (
    <div className="h-80 w-full overflow-hidden rounded-lg shadow-surface">
      <SettingsLayout sections={sections} activeId={active} onActiveChange={setActive} dirty={dirty} onSave={() => setSaved(draft)} onReset={() => setDraft(saved)}>
        {active === "terminal" ? (
          <SettingsSection title="Terminal" description="Comportamento das sessões.">
            <Field>
              <FieldLabel>Linhas de histórico</FieldLabel>
              <Input value={draft.scrollback} onChange={(e) => setDraft({ ...draft, scrollback: e.target.value })} className="w-32 font-mono" />
              <FieldDescription>Entre 500 e 10000.</FieldDescription>
            </Field>
          </SettingsSection>
        ) : active === "ai" ? (
          <SettingsSection title="IA local" description="Ollama roda na sua máquina.">
            <Field orientation="horizontal">
              <Switch checked={draft.ai} onCheckedChange={(v) => setDraft({ ...draft, ai: v })} />
              <FieldLabel>Ativar IA local</FieldLabel>
            </Field>
          </SettingsSection>
        ) : (
          <SettingsSection title="Aparência" description="Tema, fonte e cores." />
        )}
      </SettingsLayout>
    </div>
  )
}
