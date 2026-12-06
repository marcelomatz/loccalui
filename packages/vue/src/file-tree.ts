import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type PropType, type VNode } from "vue"
import { bindFileTree, createFileTree, FILE_KIND_GLYPH, FILE_TREE_LABELS, fileKind, getFileTreeProps, getFileTreeRowProps, getTreeGroupProps, getTreeItemProps, GIT_STATUS_LETTER, resolveLabels, type FileNode, type FileTreeLabels, type Locale } from "@loccal/core"
import { toVueProps, useLocale, useMachine } from "./shared.ts"

/** `<FileTree :nodes v-model:expanded v-model:selected-path @expand @open @select />`; pasta sem `children` dispara `expand` para carga sob demanda. */
export const FileTree = defineComponent({
  name: "LoccalFileTree",
  props: {
    nodes: { type: Array as PropType<FileNode[]>, required: true },
    expanded: { type: Array as PropType<string[]>, default: undefined },
    selectedPath: String,
    ariaLabel: String,
    labels: Object as PropType<Partial<FileTreeLabels>>,
    locale: String as PropType<Locale>,
  },
  emits: { "update:expanded": (_e: string[]) => true, "update:selectedPath": (_p: string) => true, select: (_n: FileNode) => true, expand: (_n: FileNode) => true, open: (_n: FileNode) => true },
  setup(props, { emit }) {
    const locale = useLocale(() => props.locale)
    const ft = createFileTree({ nodes: props.nodes, expanded: props.expanded ?? [], selected: props.selectedPath ?? null }, {
      onSelect: (n) => (emit("select", n), emit("update:selectedPath", n.path)),
      onExpandedChange: (e) => emit("update:expanded", e),
      onExpand: (n) => emit("expand", n),
      onOpen: (n) => emit("open", n),
    })
    watch(() => props.nodes, (n) => ft.setNodes(n), { flush: "sync" })
    watch(() => props.expanded, (e) => e && ft.syncExpanded(e))
    watch(() => props.selectedPath, (p) => p !== undefined && ft.tree.patch({ selected: p }))
    const state = useMachine(ft.tree)
    const root = ref<HTMLElement | null>(null)
    let unbind: (() => void) | undefined
    onMounted(() => (unbind = bindFileTree(root.value!, ft)))
    onBeforeUnmount(() => unbind?.())
    return () => {
      const s = state.value
      const l = resolveLabels(FILE_TREE_LABELS, locale.value, props.labels) as FileTreeLabels
      const build = (list: FileNode[], level: number): VNode[] =>
        list.map((node, i) => {
          const open = node.isDir && s.expanded.includes(node.path)
          const kind = fileKind(node.name, node.isDir)
          return h("li", { key: node.path, ...toVueProps(getTreeItemProps(s, { id: node.path, branch: node.isDir, level, setsize: list.length, posinset: i + 1, first: s.focused === null && level === 1 && i === 0 })) }, [
            h("div", { ...toVueProps(getFileTreeRowProps(node, level - 1)), style: { paddingLeft: `calc(${level - 1} * 0.875rem + 0.375rem)` } }, [
              h("span", { "data-part": "chevron", "aria-hidden": "true" }, node.isDir ? "›" : ""),
              h("span", { "data-part": "icon", "data-kind": kind, "aria-hidden": "true" }, node.isDir && open ? "▱" : FILE_KIND_GLYPH[kind]),
              h("span", { "data-part": "name" }, node.name),
              node.sizeLabel ? h("span", { "data-part": "size" }, node.sizeLabel) : null,
              node.gitStatus ? h("span", { "data-part": "status", "data-git": node.gitStatus, title: l[node.gitStatus], "aria-label": l[node.gitStatus] }, GIT_STATUS_LETTER[node.gitStatus]) : null,
            ]),
            node.isDir
              ? h("ul", toVueProps(getTreeGroupProps(s, node.path)), open ? (node.children === undefined ? [h("li", { "data-part": "placeholder", role: "none" }, l.loading)] : !node.children.length ? [h("li", { "data-part": "placeholder", role: "none" }, l.empty)] : build(node.children, level + 1)) : [])
              : null,
          ])
        })
      return h("ul", { ref: root, ...toVueProps(getFileTreeProps(props.ariaLabel)) }, build(props.nodes, 1))
    }
  },
})
