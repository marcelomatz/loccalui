"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Spinner className="size-4" />
      <Spinner className="size-6 text-brand" />
      <Button disabled variant="outline">
        <Spinner data-icon="inline-start" />
        Processando
      </Button>
      <Badge variant="secondary">
        <Spinner data-icon="inline-start" />
        Sincronizando
      </Badge>
    </div>
  )
}
