"use client"

import { Cta } from "@/components/blocks/cta"
import { Button } from "@/components/ui/button"

export default function CtaDemo() {
  return (
    <Cta
      className="w-full"
      title="Pronto para começar?"
      description="Instale e monte sua primeira tela em minutos."
      actions={
        <>
          <Button>Começar</Button>
          <Button variant="outline">Falar com a equipe</Button>
        </>
      }
    />
  )
}
