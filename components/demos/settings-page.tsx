"use client"

import * as React from "react"
import { SettingsPage } from "@/components/blocks/settings-page"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

export default function SettingsPageDemo() {
  const [name, setName] = React.useState("Acme")
  const [saved, setSaved] = React.useState("Acme")
  const [alerts, setAlerts] = React.useState(true)
  return (
    <div className="max-h-96 w-full min-w-0 overflow-y-auto scrollbar-thin">
      <SettingsPage
        title="Configurações"
        description="Gerencie o espaço de trabalho."
        dirty={name !== saved}
        onSave={() => setSaved(name)}
        onReset={() => setName(saved)}
        sections={[
          { id: "perfil", label: "Perfil", description: "Dados públicos do espaço.", content: (
            <Field><FieldLabel htmlFor="sp-name">Nome</FieldLabel><Input id="sp-name" value={name} onChange={(e) => setName(e.target.value)} /></Field>
          ) },
          { id: "alertas", label: "Alertas", description: "Avisos por e-mail.", content: (
            <Field orientation="horizontal"><Switch checked={alerts} onCheckedChange={setAlerts} /><FieldLabel>Receber alertas</FieldLabel></Field>
          ) },
        ]}
      />
    </div>
  )
}
