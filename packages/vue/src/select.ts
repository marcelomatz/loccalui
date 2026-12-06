import { defineComponent, h, onBeforeUnmount, onMounted, ref, useId, watch, type PropType } from "vue"
import { bindSelect, createSelect, getSelectProps, resolveLabels, selectedLabel, SELECT_LABELS, type Locale, type SelectLabels, type SelectOption } from "@loccal/core"
import { icon, toVueProps, useLocale, useMachine } from "./shared.ts"

/** `<Select v-model="valor" :options>`. Emite `update:modelValue`, `value-change` e `open-change`. */
export const Select = defineComponent({
  name: "LoccalSelect",
  props: {
    options: { type: Array as PropType<SelectOption[]>, required: true },
    modelValue: String,
    defaultValue: String,
    placeholder: String,
    name: String,
    disabled: Boolean,
    labels: Object as PropType<Partial<SelectLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { "update:modelValue": (_v: string) => true, "value-change": (_v: string) => true, "open-change": (_v: boolean) => true },
  setup(props, { emit }) {
    const base = useId()
    const locale = useLocale(() => props.locale)
    const machine = createSelect(
      { options: props.options, value: props.modelValue ?? props.defaultValue, disabled: props.disabled },
      (v) => {
        emit("update:modelValue", v)
        emit("value-change", v)
        if (props.modelValue !== undefined) queueMicrotask(() => machine.patch({ value: props.modelValue }))
      },
      (o) => emit("open-change", o),
    )
    const state = useMachine(machine)
    const trigger = ref<HTMLElement | null>(null)
    const listbox = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindSelect({ trigger: trigger.value!, listbox: listbox.value! }, machine)))
    onBeforeUnmount(() => unbind?.())
    watch(() => props.options, (options) => {
      machine.send({ type: "SET_OPTIONS", options })
      if (props.modelValue !== undefined) machine.patch({ value: props.modelValue })
    }, { deep: true })
    watch(() => props.modelValue, (v) => v !== undefined && machine.patch({ value: v }))
    watch(() => props.disabled, (disabled) => machine.patch({ disabled }))

    return () => {
      const s = state.value
      const l = resolveLabels(SELECT_LABELS, locale.value, props.labels)
      const ids = { trigger: `${base}-trigger`, listbox: `${base}-listbox`, option: `${base}-opt` }
      return h("div", toVueProps(getSelectProps(s, "root", ids)), [
        h("button", { ref: trigger, ...toVueProps(getSelectProps(s, "trigger", ids)) }, [h("span", { "data-part": "value" }, selectedLabel(s) ?? props.placeholder ?? l.placeholder), icon("chevron-down")]),
        h("div", { ref: listbox, ...toVueProps(getSelectProps(s, "listbox", ids)) }, [
          ...s.options.map((o, i) => h("div", { key: o.value, ...toVueProps(getSelectProps(s, "option", ids, { index: i })) }, [h("span", { "data-part": "option-label" }, o.label), icon("check", 14)])),
          s.options.length === 0 ? h("div", { "data-part": "empty" }, l.empty) : null,
        ]),
        h("input", { ...toVueProps(getSelectProps(s, "input", ids, { name: props.name })), readonly: true }),
      ])
    }
  },
})
