"use client"

import { BellIcon, SettingsIcon, UploadIcon } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const actions = [
  { label: "Publicar", icon: UploadIcon, kbd: "⌘P" },
  { label: "Notificações", icon: BellIcon, kbd: "⌘N" },
  { label: "Preferências", icon: SettingsIcon, kbd: "⌘," },
]

export default function TooltipDemo() {
  return (
    <div className="flex gap-2">
      {actions.map(({ label, icon: Icon, kbd }) => (
        <Tooltip key={label}>
          <TooltipTrigger render={<Button variant="outline" size="icon" aria-label={label} />}>
            <Icon />
          </TooltipTrigger>
          <TooltipContent>
            {label} <Kbd>{kbd}</Kbd>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
