"use client"

import { useEffect, useState } from "react"
import { CheckIcon, MoonIcon, SunIcon } from "@/components/ui/icons"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export const brands = [
  { id: "brass", name: "Latão", swatch: "oklch(0.72 0.11 75)" },
  { id: "cobalt", name: "Cobalto", swatch: "oklch(0.62 0.13 254)" },
  { id: "sage", name: "Sálvia", swatch: "oklch(0.66 0.075 160)" },
  { id: "oxblood", name: "Bordô", swatch: "oklch(0.58 0.13 21)" },
  { id: "graphite", name: "Grafite", swatch: "oklch(0.62 0.008 260)" },
] as const

type BrandId = (typeof brands)[number]["id"]
const STORAGE_KEY = "loccal-ui-brand"

export function useBrand() {
  const [brand, setBrandState] = useState<BrandId>("brass")

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as BrandId | null
    if (saved) setBrandState(saved)
  }, [])

  function setBrand(next: BrandId) {
    setBrandState(next)
    localStorage.setItem(STORAGE_KEY, next)
    if (next === "brass") document.documentElement.removeAttribute("data-brand")
    else document.documentElement.setAttribute("data-brand", next)
  }

  useEffect(() => {
    if (brand === "brass") document.documentElement.removeAttribute("data-brand")
    else document.documentElement.setAttribute("data-brand", brand)
  }, [brand])

  return { brand, setBrand }
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Alternar tema"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SunIcon className="hidden dark:block" />
      <MoonIcon className="dark:hidden" />
    </Button>
  )
}

export function BrandSwatches({ className }: { className?: string }) {
  const { brand, setBrand } = useBrand()
  return (
    <div role="radiogroup" aria-label="Cor de acento" className={cn("flex gap-2", className)}>
      {brands.map((b) => (
        <button
          key={b.id}
          type="button"
          role="radio"
          aria-checked={brand === b.id}
          aria-label={b.name}
          title={b.name}
          onClick={() => setBrand(b.id)}
          className="flex size-7 items-center justify-center rounded-full shadow-surface transition-transform hover:scale-105 focus-visible:outline-2"
          style={{ background: b.swatch }}
        >
          {brand === b.id && <CheckIcon className="size-3.5 text-background" strokeWidth={3} />}
        </button>
      ))}
    </div>
  )
}

export function BrandPicker() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Cor de acento" />}>
        <span className="size-3.5 rounded-full bg-brand ring-1 ring-foreground/10" />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64">
        <PopoverHeader>
          <PopoverTitle>Acento</PopoverTitle>
          <PopoverDescription>Toda a lib é tematizada por um único token.</PopoverDescription>
        </PopoverHeader>
        <BrandSwatches />
      </PopoverContent>
    </Popover>
  )
}
