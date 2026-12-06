"use client"

import { ArrowRightIcon, PlusIcon, TrashIcon as Trash2Icon } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function ButtonDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button>Publicar versão</Button>
        <Button variant="secondary">Salvar rascunho</Button>
        <Button variant="outline">Pré-visualizar</Button>
        <Button variant="ghost">Cancelar</Button>
        <Button variant="destructive">
          <Trash2Icon data-icon="inline-start" />
          Excluir
        </Button>
        <Button variant="link">Ver changelog</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="xs">Extra pequeno</Button>
        <Button size="sm">Pequeno</Button>
        <Button>Padrão</Button>
        <Button size="lg">
          Continuar
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="icon" variant="outline" aria-label="Adicionar">
          <PlusIcon />
        </Button>
        <Button disabled>
          <Spinner data-icon="inline-start" />
          Enviando
        </Button>
      </div>
    </div>
  )
}
