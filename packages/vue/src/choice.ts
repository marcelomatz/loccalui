import { defineComponent, h, inject, onBeforeUnmount, onMounted, onUpdated, provide, ref, type InjectionKey, type PropType } from "vue"
import { bindChoice, getChoiceItemProps, getChoiceRootProps, reduceChoice, syncChoiceRoving, type ChoiceKind, type ChoiceState } from "@loccal/core"
import { toVueProps } from "./shared.ts"

interface Ctx {
  state: () => ChoiceState
  select(value: string): void
}
const KEY: InjectionKey<Ctx> = Symbol("loccal-choice")

function root(kind: ChoiceKind, name: string) {
  return defineComponent({
    name,
    props: {
      modelValue: { type: [String, Array] as PropType<string | string[]>, default: undefined },
      defaultValue: { type: [String, Array] as PropType<string | string[]>, default: undefined },
      type: { type: String as PropType<"single" | "multiple">, default: "multiple" },
      disabled: Boolean,
      orientation: { type: String as PropType<"horizontal" | "vertical">, default: "horizontal" },
    },
    emits: { "update:modelValue": (_v: string | string[]) => true },
    setup(props, { emit, slots }) {
      const list = (v: string | string[] | undefined) => (v === undefined ? undefined : Array.isArray(v) ? v : v ? [v] : [])
      const inner = ref<string[]>(list(props.defaultValue) ?? [])
      const state = (): ChoiceState => ({ kind, value: list(props.modelValue) ?? inner.value, type: kind === "radio-group" ? "single" : props.type, disabled: props.disabled, orientation: props.orientation })
      provide(KEY, {
        state,
        select(value) {
          const s = state()
          const next = reduceChoice(s, { type: "SELECT", value })
          if (next === s) return
          if (props.modelValue === undefined) inner.value = next.value
          emit("update:modelValue", kind === "radio-group" ? (next.value[0] ?? "") : next.value)
        },
      })
      const el = ref<HTMLElement | null>(null)
      let off: (() => void) | undefined
      onMounted(() => {
        if (el.value) (off = bindChoice(el.value, kind), syncChoiceRoving(el.value, kind))
      })
      onUpdated(() => el.value && syncChoiceRoving(el.value, kind))
      onBeforeUnmount(() => off?.())
      return () => h("div", { ref: el, ...toVueProps(getChoiceRootProps(state())) }, slots.default?.())
    },
  })
}
function item(name: string) {
  return defineComponent({
    name,
    props: { value: { type: String, required: true }, disabled: Boolean },
    setup(props, { slots }) {
      const c = inject(KEY)!
      return () => h("button", { ...toVueProps(getChoiceItemProps(c.state(), props.value, { disabled: props.disabled })), onClick: () => c.select(props.value) }, slots.default?.())
    },
  })
}
/** `<RadioGroup v-model="valor">` com `RadioGroupItem value`. */
export const RadioGroup = root("radio-group", "LoccalRadioGroup")
export const RadioGroupItem = item("LoccalRadioGroupItem")
/** `<ToggleGroup type="single" v-model>` (controle segmentado). */
export const ToggleGroup = root("toggle-group", "LoccalToggleGroup")
export const ToggleGroupItem = item("LoccalToggleGroupItem")
