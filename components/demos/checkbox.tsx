"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"

const options = [
  { id: "deploys", label: "Deploys", description: "Quando uma versão for publicada em produção.", checked: true },
  { id: "mentions", label: "Menções", description: "Quando alguém mencionar você em um comentário.", checked: true },
  { id: "billing", label: "Faturamento", description: "Faturas, recibos e alterações de plano.", checked: false },
]

export default function CheckboxDemo() {
  return (
    <FieldGroup className="w-full max-w-sm">
      {options.map((o) => (
        <Field key={o.id} orientation="horizontal">
          <Checkbox id={o.id} defaultChecked={o.checked} />
          <FieldContent>
            <FieldLabel htmlFor={o.id}>{o.label}</FieldLabel>
            <FieldDescription>{o.description}</FieldDescription>
          </FieldContent>
        </Field>
      ))}
    </FieldGroup>
  )
}
