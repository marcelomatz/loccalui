"use client"

import { FolderOpenIcon, PlusIcon } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export default function EmptyDemo() {
  return (
    <Empty className="w-full max-w-md border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderOpenIcon />
        </EmptyMedia>
        <EmptyTitle>Nenhum projeto ainda</EmptyTitle>
        <EmptyDescription>Crie seu primeiro projeto ou importe um repositório existente.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button>
            <PlusIcon data-icon="inline-start" />
            Novo projeto
          </Button>
          <Button variant="outline">Importar</Button>
        </div>
      </EmptyContent>
    </Empty>
  )
}
