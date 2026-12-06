import { defineComponent, Fragment, h, onBeforeUnmount, onMounted, ref, useId, watch, type PropType } from "vue"
import { type DialogSide, type DialogVariant, bindDialog, createDialog, DIALOG_LABELS, getDialogProps, resolveLabels, type DialogLabels, type Locale } from "@loccal/core"
import { icon, toVueProps, useLocale, useMachine } from "./shared.ts"

/**
 * `<Dialog v-model:open title description>` com slots `trigger` (recebe `props` para espalhar no botao),
 * `default`, `footer`, `title` e `description`. Emite `update:open` e `open-change`.
 */
export const Dialog = defineComponent({
  name: "LoccalDialog",
  inheritAttrs: false,
  props: {
    open: { type: Boolean, default: undefined },
    defaultOpen: Boolean,
    title: String,
    description: String,
    variant: { type: String as PropType<DialogVariant>, default: "dialog" },
    side: String as PropType<DialogSide>,
    modal: { type: Boolean, default: true },
    closeOnEscape: { type: Boolean, default: true },
    closeOnOutside: { type: Boolean, default: undefined },
    labels: Object as PropType<Partial<DialogLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { "update:open": (_v: boolean) => true, "open-change": (_v: boolean) => true },
  setup(props, { emit, slots }) {
    const base = useId()
    const locale = useLocale(() => props.locale)
    const machine = createDialog({ open: props.open ?? props.defaultOpen, modal: props.modal, closeOnEscape: props.closeOnEscape, closeOnOutside: props.closeOnOutside ?? props.variant !== "alert" }, (open) => {
      emit("update:open", open)
      emit("open-change", open)
      if (props.open !== undefined) queueMicrotask(() => machine.patch({ open: props.open! }))
    })
    const state = useMachine(machine)
    const content = ref<HTMLElement | null>(null)
    const backdrop = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindDialog({ content: content.value!, backdrop: backdrop.value }, machine)))
    onBeforeUnmount(() => unbind?.())
    watch(() => props.open, (v) => v !== undefined && machine.patch({ open: v }))
    watch(() => [props.modal, props.closeOnEscape, props.closeOnOutside] as const, ([modal, closeOnEscape, closeOnOutside]) => machine.patch({ modal, closeOnEscape, closeOnOutside: closeOnOutside ?? props.variant !== "alert" }))

    return () => {
      const s = state.value
      const l = resolveLabels(DIALOG_LABELS, locale.value, props.labels)
      const ids = { content: `${base}-content`, title: `${base}-title`, description: `${base}-desc` }
      const hasDescription = !!(props.description || slots.description)
      return h(Fragment, [
        slots.trigger?.({ ...toVueProps(getDialogProps(s, "trigger", ids)), onClick: () => machine.send({ type: "TOGGLE" }) }),
        h("div", { ref: backdrop, ...toVueProps(getDialogProps(s, "backdrop", ids)) }),
        h("div", { ref: content, ...toVueProps(getDialogProps(s, "content", ids, l, { title: true, description: hasDescription, variant: props.variant, side: props.side })) }, [
          h("h2", toVueProps(getDialogProps(s, "title", ids)), slots.title?.() ?? props.title),
          hasDescription ? h("p", toVueProps(getDialogProps(s, "description", ids)), slots.description?.() ?? props.description) : null,
          slots.default?.(),
          slots.footer ? h("div", { "data-part": "footer" }, slots.footer()) : null,
          props.variant === "alert" ? null : h("button", toVueProps(getDialogProps(s, "close", ids, l)), [icon("x")]),
        ]),
      ])
    }
  },
})

/** Variantes do Dialog (painel lateral, gaveta, confirmacao): repassam atributos, eventos e slots. */
function variantOf(name: string, variant: DialogVariant, defaultSide?: DialogSide) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: { side: { type: String as PropType<DialogSide>, default: defaultSide } },
    setup(props, { attrs, slots }) {
      return () => h(Dialog, { ...attrs, variant, side: props.side }, slots)
    },
  })
}
export const Sheet = variantOf("LoccalSheet", "sheet", "right")
export const Drawer = variantOf("LoccalDrawer", "drawer", "bottom")
export const AlertDialog = variantOf("LoccalAlertDialog", "alert")
