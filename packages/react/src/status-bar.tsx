import { formatItemValue, getStatusBarProps, normalizeItems, resolveLabels, STATUS_BAR_LABELS, DEFAULT_LOCALE, type Locale, type StatusBarLabels, type StatusItem } from "@loccal/core"
import { toReactProps } from "./props.ts"

export interface StatusBarProps {
  items: StatusItem[]
  labels?: Partial<StatusBarLabels>
  locale?: Locale
  onItemClick?: (id: string) => void
  className?: string
}

/** Sem hooks: server component. `onItemClick` so funciona quando usado a partir de um client component. */
export function StatusBar({ items, labels, locale = DEFAULT_LOCALE, onItemClick, className }: StatusBarProps) {
  const l = resolveLabels(STATUS_BAR_LABELS, locale, labels)
  const model = normalizeItems(items)
  const group = (align: "start" | "end", list: StatusItem[]) => (
    <div {...toReactProps(getStatusBarProps("group", { align }))}>
      {list.map((it) => (
        <span
          key={it.id}
          {...toReactProps(getStatusBarProps("item", { item: it }))}
          onClick={it.interactive && onItemClick ? () => onItemClick(it.id) : undefined}
          onKeyDown={it.interactive && onItemClick ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onItemClick(it.id)) : undefined}
        >
          {it.label && <span data-part="item-label">{it.label}</span>}
          <span data-part="item-value">{formatItemValue(it.value, locale)}</span>
        </span>
      ))}
    </div>
  )
  return (
    <div {...toReactProps(getStatusBarProps("root", { labels: l }))} className={className}>
      {group("start", model.start)}
      {group("end", model.end)}
    </div>
  )
}
