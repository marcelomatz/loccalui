"use client"

import { FileIcon, MoonIcon, PlusIcon, RocketIcon, SettingsIcon } from "@/components/ui/icons"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"

export default function CommandDemo() {
  return (
    <Command className="w-full max-w-md rounded-xl shadow-floating">
      <CommandInput placeholder="Digite um comando ou busque..." />
      <CommandList>
        <CommandEmpty>Nenhum resultado.</CommandEmpty>
        <CommandGroup heading="Ações">
          <CommandItem><PlusIcon />Novo projeto<CommandShortcut>⌘N</CommandShortcut></CommandItem>
          <CommandItem><RocketIcon />Fazer deploy<CommandShortcut>⌘D</CommandShortcut></CommandItem>
          <CommandItem><MoonIcon />Alternar tema</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Recentes">
          <CommandItem><FileIcon />dashboard.tsx</CommandItem>
          <CommandItem><SettingsIcon />wails.json</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
