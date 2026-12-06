import { defineComponent, h, type PropType } from "vue"
import { type ToastLabels, type ToastPosition, type Locale, getToastProps, getToasterProps, resolveLabels, toaster, TOAST_LABELS } from "@loccal/core"
import { icon, toVueProps, useLocale, useMachine } from "./shared.ts"

export { toast } from "@loccal/core"

/** `<Toaster position="bottom-right" />`. Dispare com `toast("Salvo")` / `toast.success(...)`. */
export const Toaster = defineComponent({
  name: "LoccalToaster",
  props: { position: { type: String as PropType<ToastPosition>, default: "bottom-right" }, labels: Object as PropType<Partial<ToastLabels>>, locale: String as PropType<Locale> },
  setup(props) {
    const state = useMachine(toaster)
    const locale = useLocale(() => props.locale)
    return () => {
      const l = resolveLabels(TOAST_LABELS, locale.value, props.labels)
      return h("div", { ...toVueProps(getToasterProps(props.position, l.region)), onPointerenter: () => toaster.pause(), onPointerleave: () => toaster.resume(), onFocusin: () => toaster.pause(), onFocusout: () => toaster.resume() },
        state.value.toasts.map((t) =>
          h("div", { key: t.id, ...toVueProps(getToastProps(t)) }, [
            h("div", { "data-part": "title" }, t.message),
            t.description ? h("div", { "data-part": "description" }, t.description) : null,
            t.action ? h("button", { type: "button", "data-part": "action", onClick: () => (t.action!.onClick?.(), toaster.dismiss(t.id)) }, t.action.label) : null,
            h("button", { type: "button", "data-part": "close", "aria-label": l.dismiss, onClick: () => toaster.dismiss(t.id) }, [icon("x")]),
          ]),
        ),
      )
    }
  },
})
export const Sonner = Toaster
