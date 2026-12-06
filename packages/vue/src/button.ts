import { defineComponent, h, type PropType } from "vue"
import { BUTTON_LABELS, createButton, getButtonProps, resolveLabels, type ButtonLabels, type ButtonSize, type ButtonVariant, type Locale } from "@loccal/core"
import { toVueProps, useLocale } from "./shared.ts"

/** `<Button variant size loading pressed @click>`. `loading` e `disabled` bloqueiam o clique. */
export const Button = defineComponent({
  name: "LoccalButton",
  props: {
    variant: String as PropType<ButtonVariant>,
    size: String as PropType<ButtonSize>,
    type: String as PropType<"button" | "submit" | "reset">,
    loading: Boolean,
    disabled: Boolean,
    pressed: { type: Boolean, default: undefined },
    labels: Object as PropType<Partial<ButtonLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { click: (_e: MouseEvent) => true },
  setup(props, { emit, slots }) {
    const locale = useLocale(() => props.locale)
    return () => {
      const state = createButton({ loading: props.loading, disabled: props.disabled, pressed: props.pressed }).state
      const attrs = getButtonProps(state, { variant: props.variant, size: props.size, type: props.type }, resolveLabels(BUTTON_LABELS, locale.value, props.labels))
      return h("button", { ...toVueProps(attrs), onClick: (e: MouseEvent) => (props.loading ? e.preventDefault() : emit("click", e)) }, slots.default?.())
    }
  },
})
