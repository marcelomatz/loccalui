import { createMachine, type Attrs } from "../machine.ts"
import type { Locale } from "../i18n.ts"

export interface CommandItem {
  id: string
  label: string
  group?: string
  /** Texto a direita (atalho, contagem, tempo). */
  meta?: string
  /** Rotulo em fonte monoespacada (comandos, caminhos). */
  mono?: boolean
  keywords?: string[]
  disabled?: boolean
}
export interface CommandState {
  items: CommandItem[]
  query: string
  /** Id do item ativo (aria-activedescendant). */
  active: string | null
  /** false = a lista ja vem filtrada pelo chamador (busca no backend). */
  filter: boolean
}
export type CommandEvent =
  | { type: "SET_QUERY"; query: string }
  | { type: "SET_ITEMS"; items: CommandItem[] }
  | { type: "MOVE"; to: "next" | "prev" | "first" | "last" }
  | { type: "SET_ACTIVE"; id: string }

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()

/** Filtra e ordena: prefixo do rotulo, depois ocorrencia no rotulo, depois palavras-chave e grupo. */
export function filterCommandItems(items: CommandItem[], query: string): CommandItem[] {
  const q = fold(query.trim())
  if (!q) return items
  const scored: [number, number, CommandItem][] = []
  items.forEach((it, i) => {
    const label = fold(it.label)
    const rest = fold([...(it.keywords ?? []), it.group ?? ""].join(" "))
    const at = label.indexOf(q)
    const score = at === 0 ? 0 : at > 0 ? 1 : rest.includes(q) ? 2 : -1
    if (score >= 0) scored.push([score, i, it])
  })
  return scored.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((s) => s[2])
}

export const visibleCommandItems = (s: CommandState) => (s.filter ? filterCommandItems(s.items, s.query) : s.items)
const enabled = (s: CommandState) => visibleCommandItems(s).filter((i) => !i.disabled)

function fix(s: CommandState): CommandState {
  const list = enabled(s)
  return list.some((i) => i.id === s.active) ? s : { ...s, active: list[0]?.id ?? null }
}

export function reduceCommand(s: CommandState, e: CommandEvent): CommandState {
  switch (e.type) {
    case "SET_QUERY":
      return fix({ ...s, query: e.query, active: null })
    case "SET_ITEMS":
      return fix({ ...s, items: e.items })
    case "SET_ACTIVE":
      return s.active === e.id ? s : { ...s, active: e.id }
    case "MOVE": {
      const list = enabled(s)
      if (!list.length) return s
      const i = list.findIndex((x) => x.id === s.active)
      const next = e.to === "first" ? 0 : e.to === "last" ? list.length - 1 : e.to === "next" ? (i + 1) % list.length : (i <= 0 ? list.length : i) - 1
      return { ...s, active: list[next]!.id }
    }
  }
}

export function createCommand(initial: Partial<CommandState> = {}, cb: { onSelect?: (item: CommandItem, o: { run: boolean }) => void; onQueryChange?: (q: string) => void } = {}) {
  const m = createMachine<CommandState, CommandEvent>({
    initial: fix({ items: [], query: "", active: null, filter: true, ...initial }),
    reduce: reduceCommand,
    onEvent(e, prev, next) {
      if (e.type === "SET_QUERY" && prev.query !== next.query) cb.onQueryChange?.(next.query)
    },
  })
  return {
    ...m,
    get state() {
      return m.state
    },
    /** Seleciona o item ativo (Enter); `run` = Ctrl/Cmd+Enter. */
    select(run = false, id?: string) {
      const item = visibleCommandItems(m.state).find((i) => i.id === (id ?? m.state.active) && !i.disabled)
      if (item) cb.onSelect?.(item, { run })
    },
  }
}
export type CommandMachine = ReturnType<typeof createCommand>

export const COMMAND_LABELS = {
  "pt-BR": { placeholder: "Buscar…", empty: "Nenhum resultado.", label: "Comandos" },
  "en-US": { placeholder: "Search…", empty: "No results.", label: "Commands" },
  "es-ES": { placeholder: "Buscar…", empty: "Sin resultados.", label: "Comandos" },
} as const
export type CommandLabels = { placeholder: string; empty: string; label: string }

export const HISTORY_PALETTE_LABELS = {
  "pt-BR": { title: "Histórico de comandos", description: "Busque comandos executados anteriormente.", placeholder: "Buscar no histórico…", empty: "Nenhum comando encontrado.", insert: "inserir", run: "executar" },
  "en-US": { title: "Command history", description: "Search previously executed commands.", placeholder: "Search history…", empty: "No commands found.", insert: "insert", run: "run" },
  "es-ES": { title: "Historial de comandos", description: "Busca comandos ejecutados antes.", placeholder: "Buscar en el historial…", empty: "Ningún comando encontrado.", insert: "insertar", run: "ejecutar" },
} as const
export type HistoryPaletteLabels = { title: string; description: string; placeholder: string; empty: string; insert: string; run: string }

export interface HistoryItem {
  id: string
  command: string
  execCount?: number
  /** Ultima execucao, ms desde a epoca. */
  executedMs?: number
}
/** Tempo relativo curto ("ha 5 min") no idioma pedido, via Intl. */
export function relativeTimeShort(ms: number, now: number, locale: Locale): string {
  const diff = (ms - now) / 1000
  const units: [Intl.RelativeTimeFormatUnit, number][] = [["day", 86400], ["hour", 3600], ["minute", 60], ["second", 1]]
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto", style: "short" })
  for (const [u, n] of units) if (Math.abs(diff) >= n || u === "second") return rtf.format(Math.round(diff / n), u)
  return ""
}
/** Item de comando a partir de uma entrada de historico. */
export function historyToCommandItem(h: HistoryItem, now: number, locale: Locale): CommandItem {
  const meta = [h.execCount && h.execCount > 1 ? `${h.execCount}×` : "", h.executedMs ? relativeTimeShort(h.executedMs, now, locale) : ""].filter(Boolean).join(" ")
  return { id: h.id, label: h.command, mono: true, meta: meta || undefined }
}

export function getCommandProps(s: CommandState, part: "root" | "input" | "list" | "option" | "group" | "empty", base: string, o: { item?: CommandItem; label?: string; placeholder?: string; group?: string } = {}): Attrs {
  switch (part) {
    case "root":
      return { "data-slot": "command" }
    case "input":
      return { "data-part": "input", type: "text", role: "combobox", "aria-expanded": "true", "aria-controls": `${base}-list`, "aria-autocomplete": "list", "aria-activedescendant": s.active ? `${base}-opt-${s.active}` : undefined, "aria-label": o.label, placeholder: o.placeholder, autocomplete: "off", spellcheck: "false" }
    case "list":
      return { "data-part": "list", id: `${base}-list`, role: "listbox", "aria-label": o.label }
    case "group":
      return { "data-part": "group", role: "group", "aria-label": o.group }
    case "empty":
      return { "data-part": "empty", role: "presentation" }
    case "option":
      return { "data-part": "option", id: `${base}-opt-${o.item!.id}`, role: "option", "data-id": o.item!.id, "aria-selected": String(s.active === o.item!.id), "aria-disabled": o.item!.disabled ? "true" : undefined, "data-active": s.active === o.item!.id ? "true" : undefined }
  }
}

/** Teclado no input (setas, Home/End, Enter, Ctrl+Enter), digitacao e ponteiro nas opcoes. */
export function bindCommand(root: HTMLElement, machine: CommandMachine): () => void {
  const input = () => root.querySelector<HTMLInputElement>("[data-part=input]")!
  const onKey = (e: KeyboardEvent) => {
    if (e.target !== input()) return
    const go = (to: "next" | "prev" | "first" | "last") => (e.preventDefault(), machine.send({ type: "MOVE", to }))
    switch (e.key) {
      case "ArrowDown": return go("next")
      case "ArrowUp": return go("prev")
      case "Home": return e.ctrlKey ? go("first") : undefined
      case "End": return e.ctrlKey ? go("last") : undefined
      case "Enter":
        e.preventDefault()
        return machine.select(e.ctrlKey || e.metaKey)
    }
  }
  const onInput = (e: Event) => {
    if (e.target === input()) machine.send({ type: "SET_QUERY", query: input().value })
  }
  const optionOf = (t: EventTarget | null) => (t as Element | null)?.closest?.<HTMLElement>("[data-part=option]") ?? null
  const onMove = (e: PointerEvent) => {
    const o = optionOf(e.target)
    if (o && o.getAttribute("aria-disabled") !== "true") machine.send({ type: "SET_ACTIVE", id: o.getAttribute("data-id")! })
  }
  const onClick = (e: MouseEvent) => {
    const o = optionOf(e.target)
    if (o && root.contains(o)) machine.select(e.ctrlKey || e.metaKey, o.getAttribute("data-id")!)
  }
  root.addEventListener("keydown", onKey)
  root.addEventListener("input", onInput)
  root.addEventListener("pointermove", onMove)
  root.addEventListener("click", onClick)
  return () => {
    root.removeEventListener("keydown", onKey)
    root.removeEventListener("input", onInput)
    root.removeEventListener("pointermove", onMove)
    root.removeEventListener("click", onClick)
  }
}
