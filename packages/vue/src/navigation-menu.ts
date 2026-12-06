import { defineComponent, h, onBeforeUnmount, onMounted, ref, useId, watch, type PropType } from "vue"
import { bindNavigationMenu, createNavigationMenu, getNavigationMenuProps, hasPanel, NAVIGATION_MENU_LABELS, resolveLabels, type Locale, type NavigationMenuLabels, type NavMenuItem } from "@loccal/core"
import { toVueProps, useLocale, useMachine } from "./shared.ts"

/** `<NavigationMenu :items @open-change />`; itens com `links` abrem painel. */
export const NavigationMenu = defineComponent({
  name: "LoccalNavigationMenu",
  props: {
    items: { type: Array as PropType<NavMenuItem[]>, required: true },
    ariaLabel: String,
    labels: Object as PropType<Partial<NavigationMenuLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { openChange: (_open: string | null) => true },
  setup(props, { emit }) {
    const base = useId()
    const locale = useLocale(() => props.locale)
    const machine = createNavigationMenu({ items: props.items })
    const state = useMachine(machine)
    const root = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindNavigationMenu(root.value!, machine)))
    onBeforeUnmount(() => unbind?.())
    watch(() => props.items, (items) => machine.send({ type: "SET_ITEMS", items }))
    watch(() => state.value.open, (open) => emit("openChange", open))
    return () => {
      const s = state.value
      const l = resolveLabels(NAVIGATION_MENU_LABELS, locale.value, props.labels)
      return h("nav", { ref: root, ...toVueProps(getNavigationMenuProps(s, "root", base, { label: props.ariaLabel ?? l.label })) }, [
        h("ul", toVueProps(getNavigationMenuProps(s, "list", base)), s.items.map((item) =>
          h("li", { key: item.id, ...toVueProps(getNavigationMenuProps(s, "item", base, { item })) }, hasPanel(item)
            ? [
                h("button", toVueProps(getNavigationMenuProps(s, "trigger", base, { item })), [item.label, h("span", { "data-part": "chevron", "aria-hidden": "true" }, "▾")]),
                h("div", toVueProps(getNavigationMenuProps(s, "panel", base, { item })), [
                  item.title ? h("div", { "data-part": "panel-title" }, item.title) : null,
                  ...item.links!.map((link) => h("a", { key: link.href, ...toVueProps(getNavigationMenuProps(s, "panel-link", base, { link })) }, [h("span", { "data-part": "panel-link-label" }, link.label), link.description ? h("span", { "data-part": "panel-link-description" }, link.description) : null])),
                ]),
              ]
            : [h("a", toVueProps(getNavigationMenuProps(s, "link", base, { item })), item.label)])
        )),
      ])
    }
  },
})
