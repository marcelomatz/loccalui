"use client"

import * as React from "react"

import { Input } from "@/components/ui/input"
import { LoccalIcon } from "@/components/ui/icon"
import { SearchIcon, CheckIcon } from "@/components/ui/icons"
import { iconCategories, iconEntries, type IconCategory } from "@/lib/icon-data"
import { iconComponentName, iconToSvg } from "@/lib/icon-shapes"
import { cn } from "@/lib/utils"

const entries = iconEntries()
const categoryLabels: Record<IconCategory, string> = {
  terminal: "Terminal",
  arquivos: "Arquivos",
  git: "Git",
  ia: "IA",
  janela: "Janela",
  setas: "Setas",
  status: "Status",
  editor: "Editor",
  rede: "Rede",
  seguranca: "Segurança",
  interface: "Interface",
  midia: "Mídia",
  dispositivos: "Dispositivos",
  dados: "Dados",
}

type CopyMode = "jsx" | "name" | "svg" | "component"

function copyText(mode: CopyMode, name: string, shapes: readonly string[]) {
  switch (mode) {
    case "name":
      return name
    case "component":
      return iconComponentName(name)
    case "svg":
      return iconToSvg(shapes)
    default:
      return `<LoccalIcon name="${name}" size={16} />`
  }
}

function normalize(s: string) {
  return s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()
}

export function IconGallery() {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState<IconCategory | "todos">("todos")
  const [mode, setMode] = React.useState<CopyMode>("jsx")
  const [size, setSize] = React.useState(24)
  const [copied, setCopied] = React.useState<string | null>(null)

  const filtered = React.useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean)
    return entries.filter((e) => {
      if (category !== "todos" && e.category !== category) return false
      if (!terms.length) return true
      const hay = normalize(`${e.name} ${e.tags}`)
      return terms.every((t) => hay.includes(t))
    })
  }, [query, category])

  async function copy(name: string, shapes: readonly string[]) {
    try {
      await navigator.clipboard.writeText(copyText(mode, name, shapes))
      setCopied(name)
      window.setTimeout(() => setCopied((c) => (c === name ? null : c)), 1200)
    } catch {
      /* clipboard indisponivel */
    }
  }

  const modes: { id: CopyMode; label: string }[] = [
    { id: "jsx", label: "<LoccalIcon />" },
    { id: "component", label: "Componente" },
    { id: "name", label: "Nome" },
    { id: "svg", label: "SVG" },
  ]

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-56 flex-1">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Buscar entre ${entries.length} ícones (nome, tag, português ou inglês)`}
            aria-label="Buscar ícones"
            className="pl-8"
          />
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          Tamanho
          <input type="range" min={12} max={48} step={2} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-28" />
          <span className="w-8 tabular-nums text-foreground">{size}px</span>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Categorias">
          {(["todos", ...iconCategories] as const).map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "h-7 rounded-md border px-2.5 text-xs font-medium transition-colors",
                category === c ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {c === "todos" ? "Todos" : categoryLabels[c]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          Copiar:
          {modes.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              aria-pressed={mode === m.id}
              className={cn("h-6 rounded px-2 font-mono text-[11px] transition-colors", mode === m.id ? "bg-muted text-foreground" : "hover:text-foreground")}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground" aria-live="polite">
        {filtered.length} de {entries.length} ícones
      </p>

      {filtered.length === 0 ? (
        <p className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">Nenhum ícone encontrado para “{query}”.</p>
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2">
          {filtered.map((e) => (
            <li key={e.name}>
              <button
                onClick={() => copy(e.name, e.shapes)}
                title={`${e.name} — clique para copiar`}
                className="group flex h-24 w-full flex-col items-center justify-center gap-2 rounded-lg border border-border bg-card px-1 text-foreground transition-colors outline-none hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {copied === e.name ? <CheckIcon size={size} className="text-brand" /> : <LoccalIcon name={e.name} size={size} />}
                <span className="w-full truncate text-[11px] text-muted-foreground group-hover:text-foreground">{copied === e.name ? "copiado" : e.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
