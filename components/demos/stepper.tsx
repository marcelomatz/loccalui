"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Stepper } from "@/components/ui/stepper"

const steps = [
  { title: "Conta", description: "Dados básicos" },
  { title: "Workspace", description: "Nome e região" },
  { title: "Equipe", description: "Convide membros" },
  { title: "Pronto", description: "Revise e conclua" },
]

export default function StepperDemo() {
  const [current, setCurrent] = useState(1)
  return (
    <div className="flex w-full max-w-xl flex-col gap-6">
      <Stepper steps={steps} current={current} />
      <div className="flex justify-end gap-2">
        <Button variant="outline" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
          Voltar
        </Button>
        <Button disabled={current === steps.length} onClick={() => setCurrent((c) => c + 1)}>
          {current >= steps.length - 1 ? "Concluir" : "Próximo"}
        </Button>
      </div>
    </div>
  )
}
