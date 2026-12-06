// StatusBar: modelo de segmentos (inicio/fim), atributos ARIA e formatacao. Altura de 24px vem dos tokens.
import type { Attrs } from "../machine.ts"
import type { StatusBarLabels } from "../labels.ts"

export type StatusTone = "default" | "success" | "warning" | "destructive" | "muted"

export interface StatusItem {
  id: string
  /** Rotulo curto opcional antes do valor (vem do chamador, ja traduzido). */
  label?: string
  value: string | number
  tone?: StatusTone
  align?: "start" | "end"
  title?: string
  /** Quando definido, o item vira botao. */
  interactive?: boolean
}

export interface StatusBarModel {
  start: StatusItem[]
  end: StatusItem[]
}

/** Divide por alinhamento mantendo a ordem. Ids duplicados sao descartados (o primeiro vence). */
export function normalizeItems(items: StatusItem[]): StatusBarModel {
  const seen = new Set<string>()
  const model: StatusBarModel = { start: [], end: [] }
  for (const it of items) {
    if (seen.has(it.id)) continue
    seen.add(it.id)
    model[it.align === "end" ? "end" : "start"].push(it)
  }
  return model
}

export function formatItemValue(v: string | number, locale?: string): string {
  return typeof v === "number" ? new Intl.NumberFormat(locale).format(v) : v
}

export function getStatusBarProps(part: "root" | "group" | "item", opts: { labels?: Partial<StatusBarLabels>; item?: StatusItem; align?: "start" | "end" } = {}): Attrs {
  switch (part) {
    case "root":
      return { "data-slot": "status-bar", role: "group", "aria-label": opts.labels?.statusBar }
    case "group":
      return { "data-part": "group", "data-align": opts.align }
    case "item":
      return {
        "data-part": "item",
        "data-id": opts.item?.id,
        "data-tone": opts.item?.tone && opts.item.tone !== "default" ? opts.item.tone : undefined,
        title: opts.item?.title,
        ...(opts.item?.interactive ? { role: "button", tabindex: 0 } : {}),
      }
  }
}
