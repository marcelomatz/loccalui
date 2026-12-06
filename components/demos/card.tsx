"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Plano Studio</CardTitle>
        <CardDescription>Para times que publicam com frequência.</CardDescription>
        <CardAction>
          <Badge variant="brand">Atual</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-semibold tracking-tight tabular">R$ 149</span>
          <span className="text-sm text-muted-foreground">/mês</span>
        </div>
        <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          <li>10 membros incluídos</li>
          <li>SSO e logs de auditoria</li>
          <li>Builds desktop ilimitados</li>
        </ul>
      </CardContent>
      <CardFooter className="gap-2">
        <Button className="flex-1">Gerenciar plano</Button>
        <Button variant="outline">Faturas</Button>
      </CardFooter>
    </Card>
  )
}
