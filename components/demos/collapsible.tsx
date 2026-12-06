"use client"

import { ChevronsUpDownIcon } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

const envs = ["DATABASE_URL", "REDIS_URL", "SENTRY_DSN"]

export default function CollapsibleDemo() {
  return (
    <Collapsible className="flex w-full max-w-sm flex-col gap-2">
      <div className="flex items-center justify-between gap-4 px-1">
        <span className="text-sm font-medium">4 variáveis de ambiente</span>
        <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Expandir" />}>
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-3 py-2 font-mono text-xs">NEXT_PUBLIC_APP_URL</div>
      <CollapsibleContent className="flex flex-col gap-2">
        {envs.map((e) => (
          <div key={e} className="rounded-md border px-3 py-2 font-mono text-xs">{e}</div>
        ))}
      </CollapsibleContent>
    </Collapsible>
  )
}
