"use client"
import { useEffect, useRef, useState } from "react"
import { bindCalendar, CALENDAR_LABELS, createCalendar, DEFAULT_WEEK_START, getCalendarModel, getCalendarProps, resolveLabels, type CalendarLabels, type CalendarMode, type CalendarValue, type Locale } from "@loccal/core"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export interface CalendarProps {
  mode?: CalendarMode
  /** single: "AAAA-MM-DD"; multiple: lista; range: { from, to }. */
  value?: CalendarValue
  defaultValue?: CalendarValue
  onValueChange?: (value: CalendarValue) => void
  onMonthChange?: (year: number, month: number) => void
  min?: string
  max?: string
  disabledDates?: string[]
  /** 0 = domingo; padrao conforme o idioma. */
  weekStart?: number
  hideOutsideDays?: boolean
  /** Fixa "hoje" (testes, demos). */
  today?: string
  "aria-label"?: string
  labels?: Partial<CalendarLabels>
  locale?: Locale
}

export function Calendar({ mode = "single", value, defaultValue, onValueChange, onMonthChange, min, max, disabledDates, weekStart, hideOutsideDays = false, today, "aria-label": ariaLabel, labels, locale: localeProp }: CalendarProps) {
  const loc = useLocale(localeProp)
  const l = resolveLabels(CALENDAR_LABELS, loc, labels)
  const latest = useRef({ onValueChange, onMonthChange })
  latest.current = { onValueChange, onMonthChange }
  const [machine] = useState(() => createCalendar({ mode, value: value ?? defaultValue, ...(today ? { today } : {}) }, { onChange: (v) => latest.current.onValueChange?.(v), onMonthChange: (y, m) => latest.current.onMonthChange?.(y, m) }))
  const ws = weekStart ?? DEFAULT_WEEK_START[loc]
  const dis = disabledDates ?? NONE
  useEffect(() => {
    machine.patch({ mode, min, max, disabledDates: dis, weekStart: ws, showOutside: !hideOutsideDays, ...(today ? { today } : {}) })
  }, [machine, mode, min, max, dis, ws, hideOutsideDays, today])
  const key = JSON.stringify(value)
  useEffect(() => {
    if (value !== undefined) machine.send({ type: "SET_VALUE", value })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, machine])
  const s = useMachine(machine)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => bindCalendar(root.current!, machine), [machine])
  const model = getCalendarModel(s, loc)
  return (
    <div ref={root} {...toReactProps(getCalendarProps(s, "root", { label: ariaLabel ?? l.label }))}>
      <div {...toReactProps(getCalendarProps(s, "nav"))}>
        <button {...toReactProps(getCalendarProps(s, "prev", { label: l.prev }))}><span aria-hidden="true">‹</span></button>
        <div {...toReactProps(getCalendarProps(s, "title"))}>{model.title}</div>
        <button {...toReactProps(getCalendarProps(s, "next", { label: l.next }))}><span aria-hidden="true">›</span></button>
      </div>
      <table {...toReactProps(getCalendarProps(s, "grid", { title: model.title }))}>
        <thead>
          <tr>{model.weekdays.map((w) => <th key={w.long} {...toReactProps(getCalendarProps(s, "weekday", { label: w.long }))}>{w.short}</th>)}</tr>
        </thead>
        <tbody>
          {model.weeks.map((week) => (
            <tr key={week[0]!.date}>
              {week.map((d) => (
                <td key={d.date} {...toReactProps(getCalendarProps(s, "cell", { day: d }))}>
                  {d.outside && !s.showOutside ? null : <button {...toReactProps(getCalendarProps(s, "day", { day: d }))}>{d.day}</button>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
const NONE: string[] = []
