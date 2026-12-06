import { defineComponent, h, type PropType } from "vue"
import { formatItemValue, getStatusBarProps, normalizeItems, resolveLabels, STATUS_BAR_LABELS, type Locale, type StatusBarLabels, type StatusItem } from "@loccal/core"
import { toVueProps, useLocale } from "./shared.ts"

/** `<StatusBar :items>`. Emite `item-click` (id) nos itens interativos. */
export const StatusBar = defineComponent({
  name: "LoccalStatusBar",
  props: {
    items: { type: Array as PropType<StatusItem[]>, required: true },
    labels: Object as PropType<Partial<StatusBarLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { "item-click": (_id: string) => true },
  setup(props, { emit }) {
    const locale = useLocale(() => props.locale)
    return () => {
      const l = resolveLabels(STATUS_BAR_LABELS, locale.value, props.labels)
      const model = normalizeItems(props.items)
      const group = (align: "start" | "end", list: StatusItem[]) =>
        h("div", toVueProps(getStatusBarProps("group", { align })), list.map((it) =>
          h("span", {
            key: it.id,
            ...toVueProps(getStatusBarProps("item", { item: it })),
            onClick: it.interactive ? () => emit("item-click", it.id) : undefined,
            onKeydown: it.interactive ? (e: KeyboardEvent) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), emit("item-click", it.id)) : undefined,
          }, [it.label ? h("span", { "data-part": "item-label" }, it.label) : null, h("span", { "data-part": "item-value" }, formatItemValue(it.value, locale.value))]),
        ))
      return h("div", toVueProps(getStatusBarProps("root", { labels: l })), [group("start", model.start), group("end", model.end)])
    }
  },
})
