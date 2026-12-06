<script lang="ts">
  import { bindCalendar, CALENDAR_LABELS, createCalendar, DEFAULT_WEEK_START, getCalendarModel, getCalendarProps, resolveLabels, type CalendarValue } from "@loccal/core"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { CalendarProps } from "./types.ts"

  let { mode = "single", value = $bindable(), onValueChange, onMonthChange, min, max, disabledDates = [], weekStart, hideOutsideDays = false, today, "aria-label": ariaLabel, labels, locale }: CalendarProps = $props()
  const loc = useLocale(() => locale)
  const machine = createCalendar({ mode, value, ...(today ? { today } : {}) }, {
    onChange: (v) => {
      value = v
      onValueChange?.(v)
    },
    onMonthChange: (y, m) => onMonthChange?.(y, m),
  })
  $effect(() => {
    machine.patch({ mode, min, max, disabledDates, weekStart: weekStart ?? DEFAULT_WEEK_START[loc.current], showOutside: !hideOutsideDays, ...(today ? { today } : {}) })
  })
  $effect(() => {
    const v = JSON.stringify(value)
    if (value !== undefined && v !== JSON.stringify(machine.state.mode === "range" ? (machine.state.range.from ? machine.state.range : null) : machine.state.mode === "single" ? (machine.state.selected[0] ?? null) : machine.state.selected)) machine.send({ type: "SET_VALUE", value: value as CalendarValue })
  })
  const store = reactive(machine)
  const s = $derived(store.current)
  let root = $state<HTMLElement | null>(null)
  $effect(() => (root ? bindCalendar(root, machine) : undefined))
  const l = $derived(resolveLabels(CALENDAR_LABELS, loc.current, labels))
  const model = $derived(getCalendarModel(s, loc.current))
</script>

<div bind:this={root} {...toAttrs(getCalendarProps(s, "root", { label: ariaLabel ?? l.label }))}>
  <div {...toAttrs(getCalendarProps(s, "nav"))}>
    <button {...toAttrs(getCalendarProps(s, "prev", { label: l.prev }))}><span aria-hidden="true">‹</span></button>
    <div {...toAttrs(getCalendarProps(s, "title"))}>{model.title}</div>
    <button {...toAttrs(getCalendarProps(s, "next", { label: l.next }))}><span aria-hidden="true">›</span></button>
  </div>
  <table {...toAttrs(getCalendarProps(s, "grid", { title: model.title }))}>
    <thead>
      <tr>{#each model.weekdays as w (w.long)}<th {...toAttrs(getCalendarProps(s, "weekday", { label: w.long }))}>{w.short}</th>{/each}</tr>
    </thead>
    <tbody>
      {#each model.weeks as week (week[0].date)}
        <tr>
          {#each week as d (d.date)}
            <td {...toAttrs(getCalendarProps(s, "cell", { day: d }))}>
              {#if !(d.outside && !s.showOutside)}<button {...toAttrs(getCalendarProps(s, "day", { day: d }))}>{d.day}</button>{/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
