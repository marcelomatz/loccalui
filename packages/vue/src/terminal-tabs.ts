import { defineComponent, h, onBeforeUnmount, onMounted, ref, useId, watch, type PropType } from "vue"
import { bindTabList, createTabList, getTabListProps, resolveLabels, TERMINAL_TABS_LABELS, type Locale, type TerminalTab, type TerminalTabsLabels } from "@loccal/core"
import { icon, toVueProps, useLocale, useMachine } from "./shared.ts"

/** Controlado: `tabs` e `activeId` do pai. Emite `select`, `close`, `new`, `rename` ({id,title}) e `reorder`. Slot `trailing`. */
export const TerminalTabs = defineComponent({
  name: "LoccalTerminalTabs",
  props: {
    tabs: { type: Array as PropType<TerminalTab[]>, required: true },
    activeId: String,
    labels: Object as PropType<Partial<TerminalTabsLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: {
    select: (_id: string) => true,
    close: (_id: string) => true,
    new: () => true,
    rename: (_v: { id: string; title: string }) => true,
    reorder: (_tabs: TerminalTab[]) => true,
  },
  setup(props, { emit, slots }) {
    const base = useId()
    const locale = useLocale(() => props.locale)
    const machine = createTabList(
      { tabs: props.tabs, activeId: props.activeId ?? props.tabs[0]?.id },
      {
        onSelect: (id) => emit("select", id),
        onClose: (id) => emit("close", id),
        onRename: (id, title) => emit("rename", { id, title }),
        onReorder: (tabs) => emit("reorder", tabs),
        controlled: () => ({ tabs: props.tabs, activeId: props.activeId }),
      },
    )
    const state = useMachine(machine)
    const list = ref<HTMLElement | null>(null)
    const newBtn = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindTabList({ list: list.value!, newButton: newBtn.value, onNew: () => emit("new") }, machine, getComputedStyle(list.value!).direction === "rtl")))
    onBeforeUnmount(() => unbind?.())
    watch(() => [props.tabs, props.activeId] as const, ([tabs, activeId]) => {
      machine.send({ type: "SET_TABS", tabs })
      if (activeId !== undefined) machine.patch({ activeId })
    })

    return () => {
      const s = state.value
      const l = resolveLabels(TERMINAL_TABS_LABELS, locale.value, props.labels)
      return h("div", toVueProps(getTabListProps(s, "root", base)), [
        h("div", { ref: list, ...toVueProps(getTabListProps(s, "list", base, undefined, l)) },
          s.tabs.map((t) =>
            h("div", { key: t.id, ...toVueProps(getTabListProps(s, "tab", base, t.id)) }, [
              h("span", { "data-part": "status", "data-status": t.status ?? "running" }),
              s.editingId === t.id ? h("input", { ...toVueProps(getTabListProps(s, "rename-input", base, t.id, l)), value: s.draft, key: "rename" }) : h("span", { "data-part": "title" }, t.title),
              h("button", toVueProps(getTabListProps(s, "close", base, t.id, l)), [icon("x", 12)]),
            ]),
          ),
        ),
        h("button", { ref: newBtn, ...toVueProps(getTabListProps(s, "new", base, undefined, l)) }, [icon("plus", 14)]),
        slots.trailing?.(),
      ])
    }
  },
})
