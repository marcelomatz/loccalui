import { computed, defineComponent, h, onBeforeUnmount, onMounted, ref, useId, watch, type PropType, type VNode } from "vue"
import { bindCommand, COMMAND_LABELS, createCommand, getCommandProps, HISTORY_PALETTE_LABELS, historyToCommandItem, resolveLabels, visibleCommandItems, type CommandItem, type CommandLabels, type HistoryItem, type HistoryPaletteLabels, type Locale } from "@loccal/core"
import { Dialog } from "./dialog.ts"
import { toVueProps, useLocale, useMachine } from "./shared.ts"

/** `<Command :items v-model:query @select="(item, { run }) => ..." />`. */
export const Command = defineComponent({
  name: "LoccalCommand",
  inheritAttrs: false,
  props: {
    items: { type: Array as PropType<CommandItem[]>, required: true },
    query: { type: String, default: undefined },
    filter: { type: Boolean, default: true },
    placeholder: String,
    ariaLabel: String,
    labels: Object as PropType<Partial<CommandLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { select: (_i: CommandItem, _o: { run: boolean }) => true, "update:query": (_q: string) => true },
  setup(props, { emit }) {
    const base = useId()
    const locale = useLocale(() => props.locale)
    const machine = createCommand({ items: props.items, query: props.query ?? "", filter: props.filter }, { onSelect: (i, o) => emit("select", i, o), onQueryChange: (q) => emit("update:query", q) })
    const state = useMachine(machine)
    const root = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindCommand(root.value!, machine)))
    onBeforeUnmount(() => unbind?.())
    watch(() => props.items, (items) => machine.send({ type: "SET_ITEMS", items }))
    watch(() => props.filter, (filter) => machine.patch({ filter }))
    watch(() => props.query, (q) => q !== undefined && q !== machine.state.query && machine.send({ type: "SET_QUERY", query: q }))
    return () => {
      const s = state.value
      const l = resolveLabels(COMMAND_LABELS, locale.value, props.labels)
      const label = props.ariaLabel ?? l.label
      const visible = visibleCommandItems(s)
      const nodes: VNode[] = []
      let group: string | undefined
      let box: VNode[] | null = null
      const flush = () => {
        if (box) nodes.push(h("div", { key: `g-${group}`, ...toVueProps(getCommandProps(s, "group", base, { group })) }, [h("div", { "data-part": "group-label", "aria-hidden": "true" }, group), ...box]))
        box = null
      }
      for (const item of visible) {
        if (item.group !== group) {
          flush()
          group = item.group
          box = group ? [] : null
        }
        const opt = h("div", { key: item.id, ...toVueProps(getCommandProps(s, "option", base, { item })) }, [h("span", { "data-part": "label", ...(item.mono ? { "data-mono": "" } : {}) }, item.label), item.meta ? h("span", { "data-part": "meta" }, item.meta) : null])
        box ? (box as VNode[]).push(opt) : nodes.push(opt)
      }
      flush()
      return h("div", { ref: root, ...toVueProps(getCommandProps(s, "root", base)) }, [
        h("input", { ...toVueProps(getCommandProps(s, "input", base, { label, placeholder: props.placeholder ?? l.placeholder })), value: s.query, onChange: () => {} }),
        h("div", toVueProps(getCommandProps(s, "list", base, { label })), [!visible.length ? h("div", toVueProps(getCommandProps(s, "empty", base)), l.empty) : null, ...nodes]),
      ])
    }
  },
})

/** `<HistoryPalette v-model:open v-model:query :items @insert @run />`; a busca e do chamador. */
export const HistoryPalette = defineComponent({
  name: "LoccalHistoryPalette",
  props: {
    open: Boolean,
    query: { type: String, default: "" },
    items: { type: Array as PropType<HistoryItem[]>, required: true },
    now: Number,
    labels: Object as PropType<Partial<HistoryPaletteLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { "update:open": (_v: boolean) => true, "update:query": (_q: string) => true, insert: (_i: HistoryItem) => true, run: (_i: HistoryItem) => true },
  setup(props, { emit }) {
    const locale = useLocale(() => props.locale)
    const l = computed(() => resolveLabels(HISTORY_PALETTE_LABELS, locale.value, props.labels))
    const commandItems = computed(() => props.items.map((x) => historyToCommandItem(x, props.now ?? Date.now(), locale.value)))
    watch(() => props.open, (o) => !o && emit("update:query", ""))
    return () =>
      h(Dialog, { open: props.open, title: l.value.title, description: l.value.description, "onUpdate:open": (v: boolean) => emit("update:open", v) }, {
        default: () =>
          h(Command, {
            items: commandItems.value,
            filter: false,
            query: props.query,
            placeholder: l.value.placeholder,
            labels: { empty: l.value.empty, label: l.value.title },
            locale: locale.value,
            "onUpdate:query": (q: string) => emit("update:query", q),
            onSelect: (item: CommandItem, o: { run: boolean }) => {
              const x = props.items.find((i) => i.id === item.id)
              if (!x) return
              if (o.run) emit("run", x)
              else emit("insert", x)
              emit("update:open", false)
            },
          }),
        footer: () => `Enter ${l.value.insert}  Ctrl+Enter ${l.value.run}  Esc`,
      })
  },
})
