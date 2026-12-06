"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { FileTextIcon, MonitorIcon, MoonIcon, SearchIcon, SquareIcon } from "@/components/ui/icons"
import { useTheme } from "next-themes"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import { docsSections } from "@/lib/docs-structure"
import { groupedRegistry } from "@/lib/registry"

export function CommandSearch() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  function go(href: string) {
    setOpen(false)
    router.push(href)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-8 w-full items-center gap-2 rounded-md bg-muted/60 pr-1.5 pl-2.5 text-sm text-muted-foreground shadow-[inset_0_0_0_1px_var(--hairline)] transition-colors hover:bg-muted md:w-8 md:justify-center md:px-0 lg:w-56 lg:justify-start lg:pr-1.5 lg:pl-2.5"
      >
        <SearchIcon className="size-3.5" />
        <span className="flex-1 text-left md:hidden lg:inline">Buscar componentes</span>
        <Kbd className="md:hidden lg:inline-flex">⌘K</Kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Buscar" description="Busque componentes e páginas">
        <Command>
        <CommandInput placeholder="Buscar componentes, frameworks, páginas e ações..." />
        <CommandList>
          <CommandEmpty>Nada encontrado.</CommandEmpty>
          {docsSections
            .filter((section) => section.id !== "components")
            .map((section) => (
              <CommandGroup key={section.id} heading={section.title}>
                {section.groups.flatMap((g) => g.items).map((item) => (
                  <CommandItem key={item.href} value={`${item.title} ${section.title} ${item.description ?? ""}`} onSelect={() => go(item.href)}>
                    <FileTextIcon />
                    {item.title}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          {groupedRegistry().filter((g) => g.category !== "Blocos").map(({ category, items }) => (
            <CommandGroup key={category} heading={category}>
              {items.map((item) => (
                <CommandItem
                  key={item.slug}
                  value={`${item.name} ${item.description}`}
                  onSelect={() => go(`/docs/components/${item.slug}`)}
                >
                  {item.desktop ? <MonitorIcon /> : <SquareIcon />}
                  {item.name}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
          <CommandSeparator />
          <CommandGroup heading="Preferências">
            <CommandItem
              onSelect={() => {
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
                setOpen(false)
              }}
            >
              <MoonIcon />
              Alternar tema claro/escuro
            </CommandItem>
          </CommandGroup>
        </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
