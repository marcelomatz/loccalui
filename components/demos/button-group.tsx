"use client"

import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, ChevronDownIcon, BoldIcon, ItalicIcon, UnderlineIcon } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"

export default function ButtonGroupDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ButtonGroup aria-label="Formatação">
        <Button variant="outline" size="icon" aria-label="Negrito"><BoldIcon /></Button>
        <Button variant="outline" size="icon" aria-label="Itálico"><ItalicIcon /></Button>
        <Button variant="outline" size="icon" aria-label="Sublinhado"><UnderlineIcon /></Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Alinhamento">
        <Button variant="outline" size="icon" aria-label="Esquerda"><AlignLeftIcon /></Button>
        <Button variant="outline" size="icon" aria-label="Centro"><AlignCenterIcon /></Button>
        <Button variant="outline" size="icon" aria-label="Direita"><AlignRightIcon /></Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button>Fazer deploy</Button>
        <ButtonGroupSeparator />
        <Button size="icon" aria-label="Mais opções de deploy"><ChevronDownIcon /></Button>
      </ButtonGroup>
    </div>
  )
}
