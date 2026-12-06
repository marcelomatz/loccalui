"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Dimensões</PopoverTrigger>
      <PopoverContent className="w-72">
        <PopoverHeader>
          <PopoverTitle>Dimensões da janela</PopoverTitle>
          <PopoverDescription>Tamanho inicial ao abrir o app.</PopoverDescription>
        </PopoverHeader>
        <FieldGroup className="grid grid-cols-2 gap-3">
          <Field>
            <FieldLabel htmlFor="p-w">Largura</FieldLabel>
            <Input id="p-w" defaultValue="1280" className="tabular" />
          </Field>
          <Field>
            <FieldLabel htmlFor="p-h">Altura</FieldLabel>
            <Input id="p-h" defaultValue="800" className="tabular" />
          </Field>
        </FieldGroup>
      </PopoverContent>
    </Popover>
  )
}
