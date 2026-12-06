"use client"

import { AlertTriangleIcon, InfoIcon } from "@/components/ui/icons"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Alert>
        <InfoIcon />
        <AlertTitle>Atualização disponível</AlertTitle>
        <AlertDescription>A versão 2.5 inclui o novo Tree View e melhorias de foco.</AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline">Atualizar</Button>
        </AlertAction>
      </Alert>
      <Alert variant="destructive">
        <AlertTriangleIcon />
        <AlertTitle>Falha ao sincronizar</AlertTitle>
        <AlertDescription>Não foi possível conectar ao servidor. Tentaremos novamente em 30s.</AlertDescription>
      </Alert>
    </div>
  )
}
