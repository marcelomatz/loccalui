import { defineComponent, h, onBeforeUnmount, onMounted, ref, useId, watch, type PropType, type VNode } from "vue"
import { bindNumberField, bindOtp, bindResizable, createNumberField, createOtp, createResizable, equalSizes, getNumberFieldProps, getOtpProps, getOtpSlots, getResizableGroupProps, getResizableHandleProps, getResizablePanelProps, getResizablePanelStyle, NUMBER_FIELD_LABELS, numberFieldText, resolveLabels, type Locale, type NumberFieldLabels, type OtpPattern } from "@loccal/core"
import { icon, toVueProps, useLocale, useMachine } from "./shared.ts"

/** `<NumberField v-model:value min max step unit aria-label>`. Emite `update:value` e `value-change`. */
export const NumberField = defineComponent({
  name: "LoccalNumberField",
  inheritAttrs: false,
  props: {
    value: { type: Number as PropType<number | null>, default: undefined },
    defaultValue: { type: Number as PropType<number | null>, default: null },
    min: Number,
    max: Number,
    step: { type: Number, default: 1 },
    fractionDigits: Number,
    unit: String,
    disabled: Boolean,
    invalid: Boolean,
    ariaLabel: String,
    labels: Object as PropType<Partial<NumberFieldLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { "update:value": (_v: number | null) => true, "value-change": (_v: number | null) => true },
  setup(props, { emit }) {
    const locale = useLocale(() => props.locale)
    const machine = createNumberField({ value: props.value === undefined ? props.defaultValue : props.value, min: props.min, max: props.max, step: props.step, fractionDigits: props.fractionDigits, disabled: props.disabled, invalid: props.invalid }, (v) => {
      emit("update:value", v)
      emit("value-change", v)
      if (props.value !== undefined) queueMicrotask(() => machine.patch({ value: props.value! }))
    })
    const state = useMachine(machine)
    const root = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindNumberField(root.value!, machine)))
    onBeforeUnmount(() => unbind?.())
    watch(() => props.value, (v) => v !== undefined && machine.patch({ value: v }))
    watch(() => [props.min, props.max, props.step, props.fractionDigits, props.disabled, props.invalid] as const, ([min, max, step, fractionDigits, disabled, invalid]) => machine.patch({ min, max, step, fractionDigits, disabled, invalid }))
    return () => {
      const s = state.value
      const l = resolveLabels(NUMBER_FIELD_LABELS, locale.value, props.labels)
      return h("div", { ref: root, ...toVueProps(getNumberFieldProps(s, "root")) }, [
        h("button", toVueProps(getNumberFieldProps(s, "decrease", l)), [icon("minus", 12)]),
        h("input", { "aria-label": props.ariaLabel, ...toVueProps(getNumberFieldProps(s, "input")), value: numberFieldText(s), onChange: () => {} }),
        props.unit ? h("span", { "data-part": "unit" }, props.unit) : null,
        h("button", toVueProps(getNumberFieldProps(s, "increase", l)), [icon("plus", 12)]),
      ])
    }
  },
})

/** `<InputOtp :length v-model:value pattern :groups>`. Emite `update:value`, `value-change` e `complete`. */
export const InputOtp = defineComponent({
  name: "LoccalInputOtp",
  inheritAttrs: false,
  props: {
    length: { type: Number, default: 6 },
    value: { type: String, default: undefined },
    defaultValue: { type: String, default: "" },
    pattern: { type: String as PropType<OtpPattern>, default: "digits" },
    groups: Array as PropType<number[]>,
    disabled: Boolean,
    invalid: Boolean,
    ariaLabel: String,
  },
  emits: { "update:value": (_v: string) => true, "value-change": (_v: string) => true, complete: (_v: string) => true },
  setup(props, { emit }) {
    const machine = createOtp({ length: props.length, pattern: props.pattern, disabled: props.disabled, invalid: props.invalid, value: props.value ?? props.defaultValue }, {
      onValueChange: (v) => {
        emit("update:value", v)
        emit("value-change", v)
        if (props.value !== undefined) queueMicrotask(() => machine.patch({ value: props.value! }))
      },
      onComplete: (v) => emit("complete", v),
    })
    const state = useMachine(machine)
    const input = ref<HTMLInputElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindOtp(input.value!, machine)))
    onBeforeUnmount(() => unbind?.())
    watch(() => props.value, (v) => v !== undefined && machine.patch({ value: v }))
    watch(() => [props.length, props.pattern, props.disabled, props.invalid] as const, ([length, pattern, disabled, invalid]) => machine.patch({ length, pattern, disabled, invalid }))
    return () => {
      const s = state.value
      const slots = getOtpSlots(s)
      const layout = props.groups && props.groups.reduce((a, b) => a + b, 0) === props.length ? props.groups : [props.length]
      let at = 0
      const out: VNode[] = []
      layout.forEach((n, gi) => {
        if (gi > 0) out.push(h("div", { key: `s${gi}`, "data-part": "separator", role: "separator" }))
        const start = at
        out.push(h("div", { key: `g${gi}`, "data-part": "group" }, slots.slice(start, start + n).map((slot, i) => h("div", { key: start + i, ...toVueProps(getOtpProps(s, "slot", slot)) }, [slot.char, slot.caret ? h("span", { "data-part": "caret" }) : null]))))
        at += n
      })
      return h("div", toVueProps(getOtpProps(s, "root")), [h("input", { ref: input, ...toVueProps(getOtpProps(s, "input", undefined, props.ariaLabel)), value: s.value, onChange: () => {} }), ...out])
    }
  },
})

/** `<Resizable :panels>` com um slot por painel: `<template #panel-0>`, `#panel-1`... Emite `update:sizes`. */
export const Resizable = defineComponent({
  name: "LoccalResizable",
  inheritAttrs: false,
  props: {
    orientation: { type: String as PropType<"horizontal" | "vertical">, default: "horizontal" },
    panels: { type: Number, required: true },
    sizes: Array as PropType<number[]>,
    defaultSizes: Array as PropType<number[]>,
    min: { type: Number, default: 10 },
    step: { type: Number, default: 5 },
  },
  emits: { "update:sizes": (_v: number[]) => true },
  setup(props, { emit, slots }) {
    const base = useId()
    const machine = createResizable({ sizes: props.sizes ?? props.defaultSizes ?? equalSizes(props.panels), orientation: props.orientation, min: props.min, step: props.step }, (next) => {
      emit("update:sizes", next)
      if (props.sizes !== undefined) queueMicrotask(() => machine.patch({ sizes: props.sizes! }))
    })
    const state = useMachine(machine)
    const group = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindResizable(group.value!, machine)))
    onBeforeUnmount(() => unbind?.())
    watch(() => props.sizes, (v) => v && machine.patch({ sizes: v }))
    watch(() => [props.orientation, props.min, props.step] as const, ([orientation, min, step]) => machine.patch({ orientation, min, step }))
    return () => {
      const s = state.value
      const out: VNode[] = []
      for (let i = 0; i < props.panels; i++) {
        out.push(h("div", { key: `p${i}`, ...toVueProps(getResizablePanelProps(s, i, `${base}-p${i}`)), style: getResizablePanelStyle(s, i) }, slots[`panel-${i}`]?.()))
        if (i < props.panels - 1) out.push(h("div", { key: `h${i}`, ...toVueProps(getResizableHandleProps(s, i, `${base}-p${i}`)) }))
      }
      return h("div", { ref: group, ...toVueProps(getResizableGroupProps(s)) }, out)
    }
  },
})
