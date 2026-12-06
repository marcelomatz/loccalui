"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"

export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Abrir inspetor</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Inspetor</SheetTitle>
          <SheetDescription>Propriedades do elemento selecionado.</SheetDescription>
        </SheetHeader>
        <FieldGroup className="px-4">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="s-visible">Visível</FieldLabel>
              <FieldDescription>Exibir na tela principal.</FieldDescription>
            </FieldContent>
            <Switch id="s-visible" defaultChecked />
          </Field>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="s-lock">Bloqueado</FieldLabel>
              <FieldDescription>Impede edição acidental.</FieldDescription>
            </FieldContent>
            <Switch id="s-lock" />
          </Field>
        </FieldGroup>
        <SheetFooter>
          <SheetClose render={<Button />}>Aplicar</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
