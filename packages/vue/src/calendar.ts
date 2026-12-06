import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type PropType } from "vue"
import { bindCalendar, CALENDAR_LABELS, createCalendar, DEFAULT_WEEK_START, getCalendarModel, getCalendarProps, resolveLabels, type CalendarLabels, type CalendarMode, type CalendarValue, type Locale } from "@loccal/core"
import { toVueProps, useLocale, useMachine } from "./shared.ts"

/** `<Calendar mode="single|multiple|range" v-model="valor" :min :max :disabled-dates />`. */
export const Calendar = defineComponent({
  name: "LoccalCalendar",
  props: {
    mode: { type: String as PropType<CalendarMode>, default: "single" },
    modelValue: { type: [String, Array, Object] as PropType<CalendarValue>, default: undefined },
    min: String,
    max: String,
    disabledDates: { type: Array as PropType<string[]>, default: () => [] },
    weekStart: Number,
    hideOutsideDays: Boolean,
    today: String,
    ariaLabel: String,
    labels: Object as PropType<Partial<CalendarLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { "update:modelValue": (_v: CalendarValue) => true, monthChange: (_y: number, _m: number) => true },
  setup(props, { emit }) {
    const loc = useLocale(() => props.locale)
    const machine = createCalendar({ mode: props.mode, value: props.modelValue, ...(props.today ? { today: props.today } : {}) }, { onChange: (v) => emit("update:modelValue", v), onMonthChange: (y, m) => emit("monthChange", y, m) })
    const sync = () => machine.patch({ mode: props.mode, min: props.min, max: props.max, disabledDates: props.disabledDates, weekStart: props.weekStart ?? DEFAULT_WEEK_START[loc.value], showOutside: !props.hideOutsideDays, ...(props.today ? { today: props.today } : {}) })
    sync()
    watch(() => [props.mode, props.min, props.max, props.disabledDates, props.weekStart, props.hideOutsideDays, props.today, loc.value], sync)
    watch(() => JSON.stringify(props.modelValue), () => props.modelValue !== undefined && machine.send({ type: "SET_VALUE", value: props.modelValue }))
    const state = useMachine(machine)
    const root = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindCalendar(root.value!, machine)))
    onBeforeUnmount(() => unbind?.())
    return () => {
      const s = state.value
      const l = resolveLabels(CALENDAR_LABELS, loc.value, props.labels)
      const model = getCalendarModel(s, loc.value)
      return h("div", { ref: root, ...toVueProps(getCalendarProps(s, "root", { label: props.ariaLabel ?? l.label })) }, [
        h("div", toVueProps(getCalendarProps(s, "nav")), [
          h("button", toVueProps(getCalendarProps(s, "prev", { label: l.prev })), [h("span", { "aria-hidden": "true" }, "‹")]),
          h("div", toVueProps(getCalendarProps(s, "title")), model.title),
          h("button", toVueProps(getCalendarProps(s, "next", { label: l.next })), [h("span", { "aria-hidden": "true" }, "›")]),
        ]),
        h("table", toVueProps(getCalendarProps(s, "grid", { title: model.title })), [
          h("thead", [h("tr", model.weekdays.map((w) => h("th", { key: w.long, ...toVueProps(getCalendarProps(s, "weekday", { label: w.long })) }, w.short)))]),
          h("tbody", model.weeks.map((week) => h("tr", { key: week[0]!.date }, week.map((d) => h("td", { key: d.date, ...toVueProps(getCalendarProps(s, "cell", { day: d })) }, d.outside && !s.showOutside ? [] : [h("button", toVueProps(getCalendarProps(s, "day", { day: d })), String(d.day))]))))),
        ]),
      ])
    }
  },
})
