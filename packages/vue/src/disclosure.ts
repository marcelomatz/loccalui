import { defineComponent, h, inject, onBeforeUnmount, onMounted, provide, ref, type InjectionKey, type PropType } from "vue"
import { bindDisclosureKeys, getAccordionItemProps, getDisclosureContentProps, getDisclosureRootProps, getDisclosureTriggerProps, reduceDisclosure, uid, type DisclosureSlot, type DisclosureState, type DisclosureType } from "@loccal/core"
import { toVueProps } from "./shared.ts"

interface Ctx {
  slot: DisclosureSlot
  state: () => DisclosureState
  base: string
  toggle(value: string): void
}
const KEY: InjectionKey<Ctx> = Symbol("loccal-disclosure")
const ITEM: InjectionKey<string> = Symbol("loccal-disclosure-item")

function useRoot(slot: DisclosureSlot, props: { type?: DisclosureType; collapsible: boolean; disabled: boolean; modelValue?: string[]; defaultValue?: string[] }, emit: (v: string[]) => void) {
  const inner = ref<string[]>(props.defaultValue ?? [])
  const state = (): DisclosureState => ({ open: props.modelValue ?? inner.value, type: props.type ?? "multiple", collapsible: props.type === "single" ? props.collapsible : true, disabled: props.disabled })
  const base = uid("loccal")
  provide(KEY, {
    slot,
    state,
    base,
    toggle(value) {
      const s = state()
      const next = reduceDisclosure(s, { type: "TOGGLE", value })
      if (next === s) return
      if (props.modelValue === undefined) inner.value = next.open
      emit(next.open)
    },
  })
  return state
}
const rootProps = { type: String as PropType<DisclosureType>, collapsible: Boolean, disabled: Boolean, modelValue: Array as PropType<string[]>, defaultValue: Array as PropType<string[]> }

/** `<Accordion type="single" collapsible v-model="aberto">`. */
export const Accordion = defineComponent({
  name: "LoccalAccordion",
  props: rootProps,
  emits: { "update:modelValue": (_v: string[]) => true },
  setup(props, { emit, slots }) {
    const state = useRoot("accordion", props, (v) => emit("update:modelValue", v))
    const el = ref<HTMLElement | null>(null)
    let off: (() => void) | undefined
    onMounted(() => (off = el.value ? bindDisclosureKeys(el.value) : undefined))
    onBeforeUnmount(() => off?.())
    return () => h("div", { ref: el, ...toVueProps(getDisclosureRootProps("accordion", state())) }, slots.default?.())
  },
})
export const AccordionItem = defineComponent({
  name: "LoccalAccordionItem",
  props: { value: { type: String, required: true } },
  setup(props, { slots }) {
    const c = inject(KEY)!
    provide(ITEM, props.value)
    return () => h("div", toVueProps(getAccordionItemProps(c.state(), props.value)), slots.default?.())
  },
})
/** `<Collapsible v-model:open>`. */
export const Collapsible = defineComponent({
  name: "LoccalCollapsible",
  props: { open: { type: Boolean, default: undefined }, defaultOpen: Boolean, disabled: Boolean },
  emits: { "update:open": (_v: boolean) => true },
  setup(props, { emit, slots }) {
    const state = useRoot("collapsible", { collapsible: true, disabled: props.disabled, get modelValue() { return props.open === undefined ? undefined : props.open ? ["root"] : [] }, defaultValue: props.defaultOpen ? ["root"] : [] } as never, (v) => emit("update:open", v.length > 0))
    return () => h("div", toVueProps(getDisclosureRootProps("collapsible", { ...state(), disabled: props.disabled })), slots.default?.())
  },
})

function trigger(name: string) {
  return defineComponent({
    name,
    setup(_, { slots }) {
      const c = inject(KEY)!
      const value = inject(ITEM, "root")
      return () => h("button", { ...toVueProps(getDisclosureTriggerProps(c.slot, c.state(), value, c.base)), onClick: () => c.toggle(value) }, slots.default?.())
    },
  })
}
function content(name: string) {
  return defineComponent({
    name,
    setup(_, { slots }) {
      const c = inject(KEY)!
      const value = inject(ITEM, "root")
      return () => h("div", toVueProps(getDisclosureContentProps(c.slot, c.state(), value, c.base)), slots.default?.())
    },
  })
}
export const AccordionTrigger = trigger("LoccalAccordionTrigger")
export const AccordionContent = content("LoccalAccordionContent")
export const CollapsibleTrigger = trigger("LoccalCollapsibleTrigger")
export const CollapsibleContent = content("LoccalCollapsibleContent")
