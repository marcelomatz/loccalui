"use client"

import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const plans = [
  { value: "indie", title: "Indie", description: "Projetos pessoais e open-source." },
  { value: "studio", title: "Studio", description: "Times de até 10 pessoas com SSO." },
  { value: "enterprise", title: "Enterprise", description: "SLA dedicado e auditoria." },
]

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="studio" className="w-full max-w-sm">
      {plans.map((p) => (
        <FieldLabel key={p.value} htmlFor={`plan-${p.value}`}>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>{p.title}</FieldTitle>
              <FieldDescription>{p.description}</FieldDescription>
            </FieldContent>
            <RadioGroupItem value={p.value} id={`plan-${p.value}`} />
          </Field>
        </FieldLabel>
      ))}
    </RadioGroup>
  )
}
