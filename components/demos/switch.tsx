"use client"

import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function SwitchDemo() {
  return (
    <FieldGroup className="w-full max-w-sm">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="launch">Iniciar com o sistema</FieldLabel>
          <FieldDescription>Abre o app em segundo plano ao fazer login.</FieldDescription>
        </FieldContent>
        <Switch id="launch" defaultChecked />
      </Field>
      <FieldSeparator />
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="tray">Mostrar na bandeja</FieldLabel>
          <FieldDescription>Mantém um ícone na barra de menus.</FieldDescription>
        </FieldContent>
        <Switch id="tray" />
      </Field>
    </FieldGroup>
  )
}
