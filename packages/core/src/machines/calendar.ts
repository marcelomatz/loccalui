import { createMachine, type Attrs } from "../machine.ts"
import type { Locale } from "../i18n.ts"

/** Datas sao strings ISO locais "AAAA-MM-DD": sem fuso, comparaveis como texto. */
export type ISODate = string
export type CalendarMode = "single" | "multiple" | "range"
export type CalendarValue = ISODate | ISODate[] | { from?: ISODate; to?: ISODate } | null

export interface CalendarState {
  mode: CalendarMode
  /** Mes exibido (ano e mes 0-11). */
  year: number
  month: number
  /** Dia que recebe o foco por Tab. */
  focus: ISODate
  selected: ISODate[]
  range: { from?: ISODate; to?: ISODate }
  min?: ISODate
  max?: ISODate
  disabledDates: ISODate[]
  /** 0 = domingo ... 6 = sabado. */
  weekStart: number
  showOutside: boolean
  today: ISODate
}
export type CalendarEvent =
  | { type: "NAV"; months: number }
  | { type: "SET_MONTH"; year: number; month: number }
  | { type: "MOVE"; days?: number; months?: number; years?: number }
  | { type: "EDGE"; to: "week-start" | "week-end" }
  | { type: "PICK"; date: ISODate }
  | { type: "SET_VALUE"; value: CalendarValue }

const pad = (n: number, w = 2) => String(n).padStart(w, "0")
export const toISO = (y: number, m: number, d: number): ISODate => `${pad(y, 4)}-${pad(m + 1)}-${pad(d)}`
export function parseISO(iso: ISODate): { y: number; m: number; d: number } {
  const [y, m, d] = iso.split("-").map(Number)
  return { y: y!, m: m! - 1, d: d! }
}
const utc = (iso: ISODate) => {
  const { y, m, d } = parseISO(iso)
  return new Date(Date.UTC(y, m, d))
}
const fromUtc = (dt: Date): ISODate => toISO(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate())
export const addDays = (iso: ISODate, n: number): ISODate => {
  const dt = utc(iso)
  dt.setUTCDate(dt.getUTCDate() + n)
  return fromUtc(dt)
}
const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate()
/** Soma meses mantendo o dia (limitado ao ultimo dia do mes de destino). */
export function addMonths(iso: ISODate, n: number): ISODate {
  const { y, m, d } = parseISO(iso)
  const t = y * 12 + m + n
  const ny = Math.floor(t / 12)
  const nm = ((t % 12) + 12) % 12
  return toISO(ny, nm, Math.min(d, daysIn(ny, nm)))
}
export const todayISO = (now = new Date()): ISODate => toISO(now.getFullYear(), now.getMonth(), now.getDate())
export const weekdayOf = (iso: ISODate) => utc(iso).getUTCDay()

export function isDisabled(s: CalendarState, iso: ISODate): boolean {
  return (s.min !== undefined && iso < s.min) || (s.max !== undefined && iso > s.max) || s.disabledDates.includes(iso)
}
const clampToLimits = (s: CalendarState, iso: ISODate) => (s.min && iso < s.min ? s.min : s.max && iso > s.max ? s.max : iso)

export function valueOf(s: CalendarState): CalendarValue {
  if (s.mode === "single") return s.selected[0] ?? null
  if (s.mode === "multiple") return [...s.selected]
  return s.range.from ? { ...s.range } : null
}
function withValue(s: CalendarState, value: CalendarValue): CalendarState {
  if (s.mode === "range") {
    const r = value && typeof value === "object" && !Array.isArray(value) ? value : {}
    return { ...s, range: { ...r } }
  }
  const list = value === null || value === undefined ? [] : Array.isArray(value) ? value : typeof value === "string" ? [value] : []
  return { ...s, selected: s.mode === "single" ? list.slice(0, 1) : [...list].sort() }
}

export function reduceCalendar(s: CalendarState, e: CalendarEvent): CalendarState {
  switch (e.type) {
    case "NAV": {
      const f = addMonths(s.focus, e.months)
      const { y, m } = parseISO(f)
      return { ...s, year: y, month: m, focus: clampToLimits(s, f) }
    }
    case "SET_MONTH":
      return { ...s, year: e.year, month: e.month, focus: toISO(e.year, e.month, Math.min(parseISO(s.focus).d, daysIn(e.year, e.month))) }
    case "MOVE": {
      let f = s.focus
      if (e.years) f = addMonths(f, e.years * 12)
      if (e.months) f = addMonths(f, e.months)
      if (e.days) f = addDays(f, e.days)
      f = clampToLimits(s, f)
      const { y, m } = parseISO(f)
      return { ...s, focus: f, year: y, month: m }
    }
    case "EDGE": {
      const off = (weekdayOf(s.focus) - s.weekStart + 7) % 7
      const f = clampToLimits(s, addDays(s.focus, e.to === "week-start" ? -off : 6 - off))
      const { y, m } = parseISO(f)
      return { ...s, focus: f, year: y, month: m }
    }
    case "SET_VALUE":
      return withValue(s, e.value)
    case "PICK": {
      if (isDisabled(s, e.date)) return s
      const { y, m } = parseISO(e.date)
      const base = { ...s, focus: e.date, year: y, month: m }
      if (s.mode === "single") return { ...base, selected: s.selected[0] === e.date ? [] : [e.date] }
      if (s.mode === "multiple") return { ...base, selected: s.selected.includes(e.date) ? s.selected.filter((x) => x !== e.date) : [...s.selected, e.date].sort() }
      const { from, to } = s.range
      if (!from || to) return { ...base, range: { from: e.date } }
      return { ...base, range: e.date < from ? { from: e.date, to: from } : { from, to: e.date } }
    }
  }
}

export function createCalendar(initial: Partial<CalendarState> & { value?: CalendarValue } = {}, cb: { onChange?: (value: CalendarValue) => void; onMonthChange?: (year: number, month: number) => void } = {}) {
  const { value, ...rest } = initial
  const today = rest.today ?? todayISO()
  let state: CalendarState = { mode: "single", year: 0, month: 0, focus: today, selected: [], range: {}, disabledDates: [], weekStart: 0, showOutside: true, today, ...rest }
  if (value !== undefined) state = withValue(state, value)
  const first = state.selected[0] ?? state.range.from
  if (!rest.focus && first) state = { ...state, focus: first }
  if (!rest.year && !rest.month) {
    const { y, m } = parseISO(state.focus)
    state = { ...state, year: y, month: m }
  }
  const m = createMachine<CalendarState, CalendarEvent>({
    initial: state,
    reduce: reduceCalendar,
    onEvent(e, prev, next) {
      if (valueOf(prev) !== valueOf(next) && JSON.stringify(valueOf(prev)) !== JSON.stringify(valueOf(next)) && e.type === "PICK") cb.onChange?.(valueOf(next))
      if ((prev.year !== next.year || prev.month !== next.month)) cb.onMonthChange?.(next.year, next.month)
    },
  })
  return {
    ...m,
    get state() {
      return m.state
    },
  }
}
export type CalendarMachine = ReturnType<typeof createCalendar>

export const CALENDAR_LABELS = {
  "pt-BR": { prev: "Mês anterior", next: "Próximo mês", label: "Calendário" },
  "en-US": { prev: "Previous month", next: "Next month", label: "Calendar" },
  "es-ES": { prev: "Mes anterior", next: "Mes siguiente", label: "Calendario" },
} as const
export type CalendarLabels = { prev: string; next: string; label: string }
export const DEFAULT_WEEK_START: Record<Locale, number> = { "pt-BR": 0, "en-US": 0, "es-ES": 1 }

export interface CalendarDay {
  date: ISODate
  day: number
  outside: boolean
  today: boolean
  disabled: boolean
  selected: boolean
  rangeStart: boolean
  rangeMiddle: boolean
  rangeEnd: boolean
  /** Rotulo completo e localizado (ex.: "sexta-feira, 5 de dezembro de 2026"). */
  label: string
  focus: boolean
}
export interface CalendarModel {
  title: string
  weekdays: { short: string; long: string }[]
  weeks: CalendarDay[][]
}
/** Estrutura pronta para desenhar: titulo do mes, dias da semana e semanas, tudo via Intl. */
export function getCalendarModel(s: CalendarState, locale: Locale): CalendarModel {
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { ...o, timeZone: "UTC" })
  const title = fmt({ month: "long", year: "numeric" }).format(new Date(Date.UTC(s.year, s.month, 1)))
  const short = fmt({ weekday: "short" })
  const long = fmt({ weekday: "long" })
  const weekdays = Array.from({ length: 7 }, (_, i) => {
    const dt = new Date(Date.UTC(2023, 0, 1 + ((s.weekStart + i) % 7))) // 1/1/2023 foi domingo
    return { short: short.format(dt), long: long.format(dt) }
  })
  const label = fmt({ dateStyle: "full" })
  const first = toISO(s.year, s.month, 1)
  const start = addDays(first, -((weekdayOf(first) - s.weekStart + 7) % 7))
  const lastDay = toISO(s.year, s.month, daysIn(s.year, s.month))
  const total = Math.ceil(((utc(lastDay).getTime() - utc(start).getTime()) / 86400000 + 1) / 7) * 7
  const { from, to } = s.range
  const weeks: CalendarDay[][] = []
  for (let i = 0; i < total; i++) {
    const date = addDays(start, i)
    const outside = parseISO(date).m !== s.month
    const inRange = s.mode === "range" && from !== undefined
    const rangeStart = inRange && date === from
    const rangeEnd = inRange && to !== undefined && date === to
    const rangeMiddle = inRange && to !== undefined && date > from! && date < to
    const cell: CalendarDay = {
      date,
      day: parseISO(date).d,
      outside,
      today: date === s.today,
      disabled: isDisabled(s, date),
      selected: s.mode === "range" ? rangeStart || rangeEnd || rangeMiddle : s.selected.includes(date),
      rangeStart,
      rangeMiddle,
      rangeEnd,
      label: label.format(utc(date)),
      focus: date === s.focus,
    }
    if (i % 7 === 0) weeks.push([])
    weeks[weeks.length - 1]!.push(cell)
  }
  return { title, weekdays, weeks }
}

export function getCalendarProps(s: CalendarState, part: "root" | "nav" | "prev" | "next" | "title" | "grid" | "weekday" | "cell" | "day", o: { label?: string; title?: string; day?: CalendarDay } = {}): Attrs {
  switch (part) {
    case "root":
      return { "data-slot": "calendar", "data-mode": s.mode, role: "group", "aria-label": o.label }
    case "nav":
      return { "data-part": "nav" }
    case "prev":
      return { "data-part": "prev", type: "button", "aria-label": o.label }
    case "next":
      return { "data-part": "next", type: "button", "aria-label": o.label }
    case "title":
      return { "data-part": "title", "aria-live": "polite" }
    case "grid":
      return { "data-part": "grid", role: "grid", "aria-label": o.title, "aria-multiselectable": s.mode === "single" ? undefined : "true" }
    case "weekday":
      return { "data-part": "weekday", scope: "col", abbr: o.label }
    case "cell": {
      const d = o.day!
      return { "data-part": "cell", role: "gridcell", "aria-selected": String(d.selected), "data-outside": d.outside ? "true" : undefined }
    }
    case "day": {
      const d = o.day!
      return {
        "data-part": "day",
        type: "button",
        "data-date": d.date,
        "aria-label": d.label,
        tabindex: d.focus && !d.outside ? "0" : "-1",
        disabled: d.disabled || undefined,
        "aria-current": d.today ? "date" : undefined,
        "data-today": d.today ? "true" : undefined,
        "data-selected": d.selected ? "true" : undefined,
        "data-range-start": d.rangeStart ? "true" : undefined,
        "data-range-middle": d.rangeMiddle ? "true" : undefined,
        "data-range-end": d.rangeEnd ? "true" : undefined,
        "data-outside": d.outside ? "true" : undefined,
      }
    }
  }
}

/** Navegacao (setas, Home/End, PageUp/PageDown, Shift+Page = ano), botoes de mes e escolha de dia por clique. */
export function bindCalendar(root: HTMLElement, machine: CalendarMachine): () => void {
  const focusDay = () => root.querySelector<HTMLElement>(`[data-part=day][data-date="${machine.state.focus}"]`)?.focus()
  const settle = () => {
    focusDay()
    setTimeout(focusDay, 0)
  }
  const onKey = (e: KeyboardEvent) => {
    const t = (e.target as Element).closest?.("[data-part=day]")
    if (!t) return
    const go = (ev: CalendarEvent) => (e.preventDefault(), machine.send(ev), settle())
    switch (e.key) {
      case "ArrowLeft": return go({ type: "MOVE", days: -1 })
      case "ArrowRight": return go({ type: "MOVE", days: 1 })
      case "ArrowUp": return go({ type: "MOVE", days: -7 })
      case "ArrowDown": return go({ type: "MOVE", days: 7 })
      case "PageUp": return go({ type: "MOVE", ...(e.shiftKey ? { years: -1 } : { months: -1 }) })
      case "PageDown": return go({ type: "MOVE", ...(e.shiftKey ? { years: 1 } : { months: 1 }) })
      case "Home": return go({ type: "EDGE", to: "week-start" })
      case "End": return go({ type: "EDGE", to: "week-end" })
    }
  }
  const onClick = (e: MouseEvent) => {
    const t = e.target as Element
    const day = t.closest?.<HTMLElement>("[data-part=day]")
    if (day && root.contains(day)) return void machine.send({ type: "PICK", date: day.getAttribute("data-date")! })
    if (t.closest?.("[data-part=prev]")) return void machine.send({ type: "NAV", months: -1 })
    if (t.closest?.("[data-part=next]")) return void machine.send({ type: "NAV", months: 1 })
  }
  root.addEventListener("keydown", onKey)
  root.addEventListener("click", onClick)
  return () => {
    root.removeEventListener("keydown", onKey)
    root.removeEventListener("click", onClick)
  }
}
