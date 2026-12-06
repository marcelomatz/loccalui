import { defineComponent, h, inject, nextTick, onBeforeUnmount, onMounted, onUpdated, provide, ref, useId, watch, type InjectionKey, type PropType, type ShallowRef } from "vue"
import { bindTabs, createTabs, getTabsProps, resolveLabels, TABS_LABELS, type Locale, type TabsActivation, type TabsLabels, type TabsOrientation, type TabsState } from "@loccal/core"
import { toVueProps, useLocale, useMachine } from "./shared.ts"

type Machine = ReturnType<typeof createTabs>
interface Ctx {
  machine: Machine
  state: Readonly<ShallowRef<TabsState>>
  base: string
  labels: () => TabsLabels
}
const KEY: InjectionKey<Ctx> = Symbol("loccal-tabs")
const useCtx = () => {
  const c = inject(KEY)
  if (!c) throw new Error("Tabs: componente usado fora de <Tabs>")
  return c
}

/** `<Tabs v-model="aba"><TabsList><TabsTrigger value>...</TabsList><TabsContent value>...`. Para SSR informe `modelValue` ou `defaultValue`. */
export const Tabs = defineComponent({
  name: "LoccalTabs",
  props: {
    modelValue: String,
    defaultValue: String,
    orientation: { type: String as PropType<TabsOrientation>, default: "horizontal" },
    activation: { type: String as PropType<TabsActivation>, default: "automatic" },
    labels: Object as PropType<Partial<TabsLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { "update:modelValue": (_v: string) => true, "value-change": (_v: string) => true },
  setup(props, { emit, slots }) {
    const base = useId()
    const locale = useLocale(() => props.locale)
    const machine = createTabs({ value: props.modelValue ?? props.defaultValue, orientation: props.orientation, activation: props.activation }, (v) => {
      emit("update:modelValue", v)
      emit("value-change", v)
      if (props.modelValue !== undefined) queueMicrotask(() => machine.patch({ value: props.modelValue, focused: props.modelValue }))
    })
    const state = useMachine(machine)
    const root = ref<HTMLElement | null>(null)
    let seen = ""
    const scan = () => {
      const tabs = Array.from(root.value?.querySelectorAll<HTMLElement>("[data-part=tab]") ?? []).map((t) => ({ value: t.dataset.value ?? "", disabled: t.hasAttribute("disabled") }))
      const k = JSON.stringify(tabs)
      if (k === seen) return
      seen = k
      machine.send({ type: "SET_TABS", tabs })
      if (props.modelValue !== undefined) machine.patch({ value: props.modelValue, focused: props.modelValue })
    }
    onMounted(scan)
    onUpdated(() => nextTick(scan))
    watch(() => props.modelValue, (v) => v !== undefined && machine.patch({ value: v, focused: v }))
    watch(() => [props.orientation, props.activation] as const, ([orientation, activation]) => machine.patch({ orientation, activation }))
    provide(KEY, { machine, state, base, labels: () => resolveLabels(TABS_LABELS, locale.value, props.labels) })
    return () => h("div", { ref: root, ...toVueProps(getTabsProps(state.value, "root", base)) }, slots.default?.())
  },
})

export const TabsList = defineComponent({
  name: "LoccalTabsList",
  setup(_, { slots }) {
    const { machine, state, base, labels } = useCtx()
    const el = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindTabs(el.value!, machine, getComputedStyle(el.value!).direction === "rtl")))
    onBeforeUnmount(() => unbind?.())
    return () => h("div", { ref: el, ...toVueProps(getTabsProps(state.value, "list", base, undefined, labels().tabs)) }, slots.default?.())
  },
})

export const TabsTrigger = defineComponent({
  name: "LoccalTabsTrigger",
  props: { value: { type: String, required: true }, disabled: Boolean },
  setup(props, { slots }) {
    const { state, base } = useCtx()
    return () => h("button", { ...toVueProps(getTabsProps(state.value, "tab", base, props.value)), ...(props.disabled ? { disabled: true } : {}) }, slots.default?.())
  },
})

export const TabsContent = defineComponent({
  name: "LoccalTabsContent",
  props: { value: { type: String, required: true } },
  setup(props, { slots }) {
    const { state, base } = useCtx()
    return () => h("div", toVueProps(getTabsProps(state.value, "panel", base, props.value)), slots.default?.())
  },
})
