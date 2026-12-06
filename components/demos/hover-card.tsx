"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="link" />}>@marcelomatz</HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="flex gap-3">
          <Avatar><AvatarFallback>MM</AvatarFallback></Avatar>
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium">Ana Souza</span>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Construindo interfaces para web e desktop com Go, Wails e React.
            </p>
            <span className="text-xs text-muted-foreground">Desde março de 2019</span>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
