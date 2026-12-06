import { applyAttrs, bindCalendar, CALENDAR_LABELS, createCalendar, DEFAULT_WEEK_START, getCalendarModel, getCalendarProps, resolveLabels, valueOf, type CalendarMode, type CalendarValue } from "@loccal/core"
import { define, el, LoccalElement } from "./base.ts"

const parseAttr = (mode: CalendarMode, v: string | null): CalendarValue => {
  if (!v) return null
  if (mode === "single") return v
  if (mode === "multiple") return v.split(",").map((x) => x.trim()).filter(Boolean)
  const [from, to] = v.split("/")
  return from ? { from, ...(to ? { to } : {}) } : null
}

/**
 * `<loccal-calendar mode="single|multiple|range" value min max week-start hide-outside-days>`; `value`: "AAAA-MM-DD", lista separada por virgula
 * (multiple) ou "de/ate" (range). Propriedades: `value` (string | string[] | { from, to }) e `disabledDates` (string[]).
 * Eventos: `loccal-change` { value }, `loccal-month-change` { year, month }. Datas e nomes via Intl no idioma do componente.
 */
export class LoccalCalendar extends LoccalElement {
  static observedAttributes = ["mode", "value", "min", "max", "week-start", "hide-outside-days", "today", "locale", "labels"]
  #machine = createCalendar({}, {
    onChange: (value) => this.emit("loccal-change", { value }),
    onMonthChange: (year, month) => this.emit("loccal-month-change", { year, month }),
  })
  #pendingValue: CalendarValue | undefined
  #pendingDisabled: string[] | undefined

  get value(): CalendarValue {
    return valueOf(this.#machine.state)
  }
  set value(v: CalendarValue) {
    if (this.ready) this.#machine.send({ type: "SET_VALUE", value: v })
    else this.#pendingValue = v
  }
  set disabledDates(v: string[]) {
    if (this.ready) this.#machine.patch({ disabledDates: v })
    else this.#pendingDisabled = v
  }

  protected setup(): void {
    this.own(bindCalendar(this, this.#machine))
    this.own(this.#machine.subscribe(() => this.#render()))
  }
  protected update(): void {
    const mode = (this.getAttribute("mode") as CalendarMode) || "single"
    const ws = this.getAttribute("week-start")
    const today = this.getAttribute("today") ?? undefined
    this.#machine.patch({
      mode,
      min: this.getAttribute("min") ?? undefined,
      max: this.getAttribute("max") ?? undefined,
      weekStart: ws !== null ? Number(ws) : DEFAULT_WEEK_START[this.locale],
      showOutside: !this.bool("hide-outside-days"),
      ...(today ? { today } : {}),
      ...(this.#pendingDisabled ? { disabledDates: this.#pendingDisabled } : {}),
    })
    this.#pendingDisabled = undefined
    const attr = this.getAttribute("value")
    const next = this.#pendingValue !== undefined ? this.#pendingValue : attr !== null ? parseAttr(mode, attr) : undefined
    this.#pendingValue = undefined
    if (next !== undefined) {
      this.#machine.send({ type: "SET_VALUE", value: next })
      const first = typeof next === "string" ? next : Array.isArray(next) ? next[0] : next?.from
      if (first) this.#machine.patch({ focus: first, year: Number(first.slice(0, 4)), month: Number(first.slice(5, 7)) - 1 })
    }
    this.#render()
  }

  #render(): void {
    const s = this.#machine.state
    const l = resolveLabels(CALENDAR_LABELS, this.locale, this.labels)
    const model = getCalendarModel(s, this.locale)
    applyAttrs(this, getCalendarProps(s, "root", { label: this.getAttribute("aria-label") ?? l.label }))
    const hadFocus = this.contains(document.activeElement) && (document.activeElement as HTMLElement).getAttribute("data-part") === "day"
    const prev = el("button", {}, el("span", { "aria-hidden": "true" }, "‹"))
    applyAttrs(prev, getCalendarProps(s, "prev", { label: l.prev }))
    const next = el("button", {}, el("span", { "aria-hidden": "true" }, "›"))
    applyAttrs(next, getCalendarProps(s, "next", { label: l.next }))
    const title = el("div", {}, model.title)
    applyAttrs(title, getCalendarProps(s, "title"))
    const nav = el("div", {}, prev, title, next)
    applyAttrs(nav, getCalendarProps(s, "nav"))
    const head = el("tr", {}, ...model.weekdays.map((w) => {
      const th = el("th", {}, w.short)
      applyAttrs(th, getCalendarProps(s, "weekday", { label: w.long }))
      return th
    }))
    const body = el("tbody", {}, ...model.weeks.map((week) => el("tr", {}, ...week.map((d) => {
      const td = el("td", {})
      applyAttrs(td, getCalendarProps(s, "cell", { day: d }))
      if (d.outside && !s.showOutside) return td
      const b = el("button", {}, String(d.day))
      applyAttrs(b, getCalendarProps(s, "day", { day: d }))
      td.append(b)
      return td
    }))))
    const grid = el("table", {}, el("thead", {}, head), body)
    applyAttrs(grid, getCalendarProps(s, "grid", { title: model.title }))
    this.replaceChildren(nav, grid)
    if (hadFocus) this.querySelector<HTMLElement>(`[data-part=day][data-date="${s.focus}"]`)?.focus()
  }
}
define("loccal-calendar", LoccalCalendar)
