"use client"

import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"

const team = ["MM", "AL", "RC", "JF"]

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <div className="flex items-center gap-3">
        <Avatar size="sm"><AvatarFallback>MM</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>MM</AvatarFallback></Avatar>
        <Avatar size="lg">
          <AvatarFallback>MM</AvatarFallback>
          <AvatarBadge className="bg-success" />
        </Avatar>
      </div>
      <AvatarGroup>
        {team.map((initials) => (
          <Avatar key={initials}><AvatarFallback>{initials}</AvatarFallback></Avatar>
        ))}
        <AvatarGroupCount>+8</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}
