import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type PropType } from "vue"
import { bindDropzone, bindLocaleSwitch, bindMenubar, createDropzone, DROPZONE_LABELS, fill, formatBytes, getDropzoneProps, getLocaleOptionProps, getLocaleSwitchProps, LOCALES, LOCALE_SWITCH_LABELS, resolveLabels, shellFromValue, shellOptions, shellToValue, type DropzoneLabels, type Locale, type MenuItem } from "@loccal/core"
import { DropdownMenu } from "./floating.ts"
import { Select } from "./select.ts"
import { icon, toVueProps, useLocale, useMachine } from "./shared.ts"

/** `<LocaleSwitch />`: PT | EN | ES; troca o idioma global. */
export const LocaleSwitch = defineComponent({
  name: "LoccalLocaleSwitch",
  props: { label: String, locale: String as PropType<Locale> },
  setup(props) {
    const current = useLocale(() => undefined)
    const own = useLocale(() => props.locale)
    const root = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindLocaleSwitch(root.value!)))
    onBeforeUnmount(() => unbind?.())
    return () =>
      h("div", { ref: root, ...toVueProps(getLocaleSwitchProps(props.label ?? resolveLabels(LOCALE_SWITCH_LABELS, own.value, undefined).label)) }, LOCALES.map((item) => h("button", { key: item.id, ...toVueProps(getLocaleOptionProps(current.value, item)) }, item.short)))
  },
})

/** `<ShellPicker :shells v-model auto-label />`; valor vazio = deteccao automatica. */
export const ShellPicker = defineComponent({
  name: "LoccalShellPicker",
  props: { shells: { type: Array as PropType<string[]>, required: true }, modelValue: { type: String, default: "" }, autoLabel: String, placeholder: String, disabled: Boolean },
  emits: { "update:modelValue": (_v: string) => true, "value-change": (_v: string) => true },
  setup(props, { emit }) {
    return () =>
      h(Select, {
        options: shellOptions(props.shells, props.autoLabel),
        modelValue: shellToValue(props.modelValue, !!props.autoLabel),
        placeholder: props.placeholder,
        disabled: props.disabled,
        "onUpdate:modelValue": (v: string) => {
          emit("update:modelValue", shellFromValue(v))
          emit("value-change", shellFromValue(v))
        },
      })
  },
})

/** `<Menubar :menus="[{ label, items }]" @select="(menu, value) => ..." />`. */
export const Menubar = defineComponent({
  name: "LoccalMenubar",
  props: { menus: { type: Array as PropType<{ label: string; items: MenuItem[] }[]>, required: true } },
  emits: { select: (_menu: string, _value: string) => true },
  setup(props, { emit }) {
    const root = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindMenubar(root.value!)))
    onBeforeUnmount(() => unbind?.())
    return () =>
      h("div", { ref: root, role: "menubar" }, props.menus.map((m) => h(DropdownMenu, { key: m.label, items: m.items, onSelect: (v: string) => emit("select", m.label, v) }, { trigger: (p: Record<string, unknown>) => h("button", { type: "button", ...p }, m.label) })))
  },
})

/** `<Dropzone accept multiple :max-size-mb @files-change>`. */
export const Dropzone = defineComponent({
  name: "LoccalDropzone",
  props: { accept: { type: String, default: "" }, multiple: { type: Boolean, default: true }, maxSizeMb: { type: Number, default: 25 }, hint: String, disabled: Boolean, labels: Object as PropType<Partial<DropzoneLabels>>, locale: String as PropType<Locale> },
  emits: { "files-change": (_f: File[]) => true },
  setup(props, { emit }) {
    const locale = useLocale(() => props.locale)
    const machine = createDropzone<File>({ accept: props.accept, multiple: props.multiple, maxSizeMb: props.maxSizeMb, disabled: props.disabled }, (f) => emit("files-change", f))
    const state = useMachine(machine)
    const root = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindDropzone(root.value!, machine)))
    onBeforeUnmount(() => unbind?.())
    watch(() => [props.accept, props.multiple, props.maxSizeMb, props.disabled] as const, ([accept, multiple, maxSizeMb, disabled]) => machine.patch({ accept, multiple, maxSizeMb, disabled }))
    return () => {
      const s = state.value
      const l = resolveLabels(DROPZONE_LABELS, locale.value, props.labels)
      return h("div", { ref: root, ...toVueProps(getDropzoneProps(s, "root")) }, [
        h("label", toVueProps(getDropzoneProps(s, "zone")), [
          h("span", { "data-part": "media" }, [icon("plus")]),
          h("span", { "data-part": "text" }, [`${l.prompt} `, h("span", { "data-part": "browse" }, l.browse)]),
          h("span", { "data-part": "hint" }, props.hint ?? fill(l.hint, { max: props.maxSizeMb })),
          h("input", toVueProps(getDropzoneProps(s, "input"))),
        ]),
        h("ul", toVueProps(getDropzoneProps(s, "list")), s.files.map((f, i) => h("li", { key: `${f.name}-${i}`, ...toVueProps(getDropzoneProps(s, "item")) }, [h("span", { "data-part": "name" }, f.name), h("span", { "data-part": "size" }, formatBytes(f.size)), h("button", toVueProps(getDropzoneProps(s, "remove", f.name, fill(l.remove, { name: f.name }))), [icon("x", 14)])]))),
        h("div", toVueProps(getDropzoneProps(s, "status")), s.rejected.length ? fill(l.rejected, { count: s.rejected.length }) : ""),
      ])
    }
  },
})
