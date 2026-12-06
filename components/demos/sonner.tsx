"use client"

import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export default function SonnerDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toast("Projeto arquivado", {
            description: "Atelier Nord foi movido para Arquivados.",
            action: { label: "Desfazer", onClick: () => toast.success("Projeto restaurado") },
          })
        }
      >
        Com ação
      </Button>
      <Button variant="outline" onClick={() => toast.success("Alterações salvas")}>
        Sucesso
      </Button>
      <Button variant="outline" onClick={() => toast.error("Não foi possível publicar")}>
        Erro
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(new Promise((r) => setTimeout(r, 1800)), {
            loading: "Fazendo deploy...",
            success: "Deploy concluído em 18s",
            error: "Deploy falhou",
          })
        }
      >
        Promessa
      </Button>
    </div>
  )
}
