"use client"

import { CreditCardIcon, LogOutIcon, SettingsIcon, UserIcon } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Minha conta</DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>ana@exemplo.dev</DropdownMenuLabel>
          <DropdownMenuItem><UserIcon />Perfil<DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut></DropdownMenuItem>
          <DropdownMenuItem><CreditCardIcon />Faturamento</DropdownMenuItem>
          <DropdownMenuItem><SettingsIcon />Preferências<DropdownMenuShortcut>⌘,</DropdownMenuShortcut></DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive"><LogOutIcon />Sair</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
