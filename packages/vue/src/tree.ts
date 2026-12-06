import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type PropType, type VNode } from "vue"
import { bindTree, createTree, getTreeGroupProps, getTreeItemProps, getTreeProps } from "@loccal/core"
import { toVueProps, useMachine } from "./shared.ts"

export interface TreeItem {
  id: string
  label: string
  meta?: string
  children?: TreeItem[]
}
const find = (items: TreeItem[], id: string): TreeItem | undefined => {
  for (const it of items) {
    if (it.id === id) return it
    const hit = it.children && find(it.children, id)
    if (hit) return hit
  }
}

/** `<TreeView :items v-model:expanded v-model:selected-id aria-label>`. Emite `select` com o item. */
export const TreeView = defineComponent({
  name: "LoccalTreeView",
  inheritAttrs: false,
  props: {
    items: { type: Array as PropType<TreeItem[]>, required: true },
    defaultExpanded: { type: Array as PropType<string[]>, default: () => [] },
    expanded: Array as PropType<string[]>,
    selectedId: String,
    defaultSelectedId: String,
    ariaLabel: String,
  },
  emits: { select: (_i: TreeItem) => true, "update:expanded": (_v: string[]) => true, "update:selectedId": (_v: string) => true },
  setup(props, { emit }) {
    const machine = createTree({ expanded: props.expanded ?? props.defaultExpanded, selected: props.selectedId ?? props.defaultSelectedId ?? null }, {
      onSelect: (id) => {
        emit("update:selectedId", id)
        const it = find(props.items, id)
        if (it) emit("select", it)
        if (props.selectedId !== undefined) queueMicrotask(() => machine.patch({ selected: props.selectedId! }))
      },
      onExpandedChange: (ids) => {
        emit("update:expanded", ids)
        if (props.expanded !== undefined) queueMicrotask(() => machine.patch({ expanded: props.expanded! }))
      },
    })
    const state = useMachine(machine)
    const root = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindTree(root.value!, machine)))
    onBeforeUnmount(() => unbind?.())
    watch(() => props.expanded, (v) => v && machine.patch({ expanded: v }))
    watch(() => props.selectedId, (v) => v !== undefined && machine.patch({ selected: v }))
    return () => {
      const s = state.value
      const firstRef = { v: true }
      const nodes = (list: TreeItem[], level: number): VNode[] =>
        list.map((it, i) => {
          const branch = !!it.children?.length
          const first = firstRef.v
          firstRef.v = false
          return h("div", { key: it.id, ...toVueProps(getTreeItemProps(s, { id: it.id, branch, level, setsize: list.length, posinset: i + 1, first })) }, [
            h("div", { "data-part": "row" }, [h("span", { "data-part": "label" }, it.label), it.meta != null ? h("span", { "data-part": "meta" }, it.meta) : null]),
            branch ? h("div", toVueProps(getTreeGroupProps(s, it.id)), nodes(it.children!, level + 1)) : null,
          ])
        })
      return h("div", { ref: root, ...toVueProps(getTreeProps(props.ariaLabel)) }, nodes(props.items, 1))
    }
  },
})
