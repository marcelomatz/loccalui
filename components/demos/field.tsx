"use client"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldDemo() {
  return (
    <form className="w-full max-w-sm" onSubmit={(e) => e.preventDefault()}>
      <FieldSet>
        <FieldLegend>Novo workspace</FieldLegend>
        <FieldDescription>Workspaces isolam projetos, membros e faturamento.</FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="ws-name">Nome</FieldLabel>
            <Input id="ws-name" placeholder="Atelier Loccal" />
          </Field>
          <Field data-invalid>
            <FieldLabel htmlFor="ws-slug">Endereço</FieldLabel>
            <Input id="ws-slug" defaultValue="loccal" aria-invalid />
            <FieldError>Este endereço já está em uso.</FieldError>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="ws-private" defaultChecked />
            <FieldLabel htmlFor="ws-private" className="font-normal">
              Workspace privado
            </FieldLabel>
          </Field>
          <Button type="submit" className="w-full">Criar workspace</Button>
        </FieldGroup>
      </FieldSet>
    </form>
  )
}
