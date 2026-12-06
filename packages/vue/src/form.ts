import { defineComponent, h, ref, type PropType } from "vue"
import { checkboxMarkSvg, createButton, getPartProps, getStaticProps, getToggleIndicatorProps, getToggleInputProps, getTogglePressedProps, getToggleProps, reduceToggle, type CheckedValue, type ToggleKind } from "@loccal/core"
import { toVueProps } from "./shared.ts"

const nativeProps = { invalid: Boolean, modelValue: { type: String, default: undefined } }

/** `<Input v-model>`: `<input data-slot=input>` nativo. Demais atributos passam por `attrs`. */
export const Input = defineComponent({
  name: "LoccalInput",
  inheritAttrs: false,
  props: nativeProps,
  emits: { "update:modelValue": (_v: string) => true },
  setup(props, { attrs, emit }) {
    return () => h("input", { ...attrs, ...toVueProps(getStaticProps("input", { invalid: props.invalid })), value: props.modelValue, onInput: (e: Event) => emit("update:modelValue", (e.target as HTMLInputElement).value) })
  },
})
export const Textarea = defineComponent({
  name: "LoccalTextarea",
  inheritAttrs: false,
  props: nativeProps,
  emits: { "update:modelValue": (_v: string) => true },
  setup(props, { attrs, emit }) {
    return () => h("textarea", { ...attrs, ...toVueProps(getStaticProps("textarea", { invalid: props.invalid })), value: props.modelValue, onInput: (e: Event) => emit("update:modelValue", (e.target as HTMLTextAreaElement).value) })
  },
})

function checkable(kind: ToggleKind, name: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: {
      modelValue: { type: [Boolean, String] as PropType<CheckedValue>, default: undefined },
      defaultChecked: Boolean,
      disabled: Boolean,
      required: Boolean,
      name: String,
      value: String,
      size: String,
    },
    emits: { "update:modelValue": (_v: boolean) => true },
    setup(props, { attrs, emit }) {
      const inner = ref<CheckedValue>(props.defaultChecked)
      return () => {
        const state = { checked: props.modelValue ?? inner.value, disabled: props.disabled, required: props.required }
        const input = getToggleInputProps(state, { name: props.name, value: props.value })
        const mark = h("span", { ...toVueProps(getToggleIndicatorProps(kind, state)), ...(kind === "checkbox" ? { innerHTML: checkboxMarkSvg(state.checked) } : {}) })
        const btn = h(
          "button",
          {
            ...attrs,
            ...toVueProps(getToggleProps(kind, state, { size: props.size })),
            onClick: (e: MouseEvent) => {
              if (state.disabled) return e.preventDefault()
              const next = reduceToggle(state, { type: "TOGGLE" }).checked
              if (props.modelValue === undefined) inner.value = next
              emit("update:modelValue", next === true)
            },
          },
          [mark],
        )
        return input ? [btn, h("input", { ...toVueProps(input), checked: state.checked === true, readonly: true })] : btn
      }
    },
  })
}
export const Switch = checkable("switch", "LoccalSwitch")
export const Checkbox = checkable("checkbox", "LoccalCheckbox")

/** `<Toggle v-model:pressed variant size>`. */
export const Toggle = defineComponent({
  name: "LoccalToggle",
  props: { pressed: { type: Boolean, default: undefined }, defaultPressed: Boolean, variant: String as PropType<"default" | "outline">, size: String as PropType<"default" | "sm" | "lg">, disabled: Boolean },
  emits: { "update:pressed": (_v: boolean) => true },
  setup(props, { emit, slots }) {
    const inner = ref(props.defaultPressed)
    return () => {
      const cur = props.pressed ?? inner.value
      return h(
        "button",
        {
          ...toVueProps(getTogglePressedProps(cur, { variant: props.variant, size: props.size, disabled: props.disabled })),
          onClick: () => {
            if (props.disabled) return
            const m = createButton({ pressed: cur })
            m.send({ type: "PRESS" })
            const next = m.state.pressed === true
            if (props.pressed === undefined) inner.value = next
            emit("update:pressed", next)
          },
        },
        slots.default?.(),
      )
    }
  },
})

/** Imagem do avatar: some quando falha ao carregar. */
export const AvatarImage = defineComponent({
  name: "LoccalAvatarImage",
  inheritAttrs: false,
  props: { src: String, alt: { type: String, default: "" } },
  setup(props, { attrs }) {
    const failed = ref(false)
    return () => h("img", { ...attrs, ...toVueProps(getPartProps("avatar", "image")), src: props.src, alt: props.alt, hidden: failed.value || !props.src, onError: () => (failed.value = true), onLoad: () => (failed.value = false) })
  },
})

/** `<Slider v-model="n" :min :max>`: `<input type=range>` nativo; o valor chega como numero. */
export const Slider = defineComponent({
  name: "LoccalSlider",
  inheritAttrs: false,
  props: { invalid: Boolean, modelValue: { type: Number, default: undefined } },
  emits: { "update:modelValue": (_v: number) => true },
  setup(props, { attrs, emit }) {
    return () => h("input", { ...attrs, ...toVueProps(getStaticProps("slider", { invalid: props.invalid })), value: props.modelValue, onInput: (e: Event) => emit("update:modelValue", Number((e.target as HTMLInputElement).value)) })
  },
})
