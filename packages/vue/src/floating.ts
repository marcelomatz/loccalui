import { defineComponent, h, onBeforeUnmount, onMounted, ref, useId, watch, type PropType } from "vue"
import { type Align, type FloatingKind, type MenuItem, type Side, bindFloating, createFloating, getFloatingProps, getMenuItemProps } from "@loccal/core"
import { toVueProps, useMachine } from "./shared.ts"

/**
 * `<Popover v-model:open>` com slots `trigger` (recebe `props` para espalhar no gatilho, `v-bind="props"`) e `default` (conteudo).
 * Emite `update:open` e `open-change`. Tooltip e HoverCard abrem por hover/foco.
 */
function floatingOf(name: string, kind: FloatingKind) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: {
      open: { type: Boolean, default: undefined },
      defaultOpen: Boolean,
      side: String as PropType<Side>,
      align: String as PropType<Align>,
      offset: Number,
      disabled: Boolean,
      openDelay: Number,
      closeDelay: Number,
      closeOnEscape: { type: Boolean, default: true },
      closeOnOutside: { type: Boolean, default: true },
      items: Array as PropType<MenuItem[]>,
    },
    emits: { "update:open": (_v: boolean) => true, "open-change": (_v: boolean) => true, select: (_v: string) => true },
    setup(props, { emit, slots }) {
      const base = useId()
      const defaults = () => createFloating({ kind }).state
      const machine = createFloating({ kind, open: props.open ?? props.defaultOpen, ...(props.side && { side: props.side }), ...(props.align && { align: props.align }), ...(props.offset !== undefined && { offset: props.offset }), disabled: props.disabled, ...(props.openDelay !== undefined && { openDelay: props.openDelay }), ...(props.closeDelay !== undefined && { closeDelay: props.closeDelay }), closeOnEscape: props.closeOnEscape, closeOnOutside: props.closeOnOutside }, (open) => {
        emit("update:open", open)
        emit("open-change", open)
        if (props.open !== undefined) queueMicrotask(() => machine.patch({ open: props.open! }))
      })
      const state = useMachine(machine)
      const anchor = ref<HTMLElement | null>(null)
      const content = ref<HTMLElement | null>(null)
      let unbind: (() => void) | undefined
      onMounted(() => {
        const trigger = anchor.value?.firstElementChild as HTMLElement | null
        if (trigger && content.value) unbind = bindFloating({ trigger, content: content.value, onSelect: (item) => emit("select", item.getAttribute("data-value") ?? "") }, machine)
      })
      onBeforeUnmount(() => unbind?.())
      watch(() => props.open, (v) => v !== undefined && machine.patch({ open: v }))
      watch(() => [props.side, props.align, props.offset, props.disabled, props.openDelay, props.closeDelay, props.closeOnEscape, props.closeOnOutside] as const, ([side, align, offset, disabled, openDelay, closeDelay, closeOnEscape, closeOnOutside]) => {
        const d = defaults()
        machine.patch({ side: side ?? d.side, align: align ?? d.align, offset: offset ?? d.offset, disabled, openDelay: openDelay ?? d.openDelay, closeDelay: closeDelay ?? d.closeDelay, closeOnEscape, closeOnOutside })
      })
      return () => {
        const ids = { content: `${base}-content` }
        return [
          h("span", { ref: anchor, style: "display: contents" }, slots.trigger?.(toVueProps(getFloatingProps(state.value, "trigger", ids)))),
          h("div", { ref: content, ...toVueProps(getFloatingProps(state.value, "content", ids)) }, [props.items?.map((it, i) => (it.separator ? h("div", { key: i, ...toVueProps(getMenuItemProps(it)) }) : h("button", { key: i, type: "button", ...toVueProps(getMenuItemProps(it)) }, it.label))), slots.default?.()]),
        ]
      }
    },
  })
}
export const Popover = floatingOf("LoccalPopover", "popover")
export const Tooltip = floatingOf("LoccalTooltip", "tooltip")
export const DropdownMenu = floatingOf("LoccalDropdownMenu", "menu")
export const ContextMenu = floatingOf("LoccalContextMenu", "context-menu")
export const HoverCard = floatingOf("LoccalHoverCard", "hover-card")
