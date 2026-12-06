"use client"
import { useEffect, useRef, useState } from "react"
import { bindFileTree, createFileTree, FILE_KIND_GLYPH, FILE_TREE_LABELS, fileKind, getFileTreeProps, getFileTreeRowProps, getTreeGroupProps, getTreeItemProps, GIT_STATUS_LETTER, resolveLabels, type FileNode, type FileTreeLabels, type Locale } from "@loccal/core"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export type { FileNode }
export interface FileTreeProps {
  nodes: FileNode[]
  /** Pastas abertas (controlado). */
  expanded?: string[]
  onExpandedChange?: (expanded: string[]) => void
  /** Pasta aberta sem `children`: carregue o conteudo e atualize `nodes`. */
  onExpand?: (node: FileNode) => void
  selectedPath?: string
  onSelect?: (node: FileNode) => void
  /** Duplo clique ou Enter em arquivo. */
  onOpen?: (node: FileNode) => void
  "aria-label"?: string
  labels?: Partial<FileTreeLabels>
  locale?: Locale
}

export function FileTree({ nodes, expanded, onExpandedChange, onExpand, selectedPath, onSelect, onOpen, "aria-label": ariaLabel, labels, locale: localeProp }: FileTreeProps) {
  const l = resolveLabels(FILE_TREE_LABELS, useLocale(localeProp), labels) as FileTreeLabels
  const latest = useRef({ onSelect, onExpandedChange, onExpand, onOpen })
  latest.current = { onSelect, onExpandedChange, onExpand, onOpen }
  const [ft] = useState(() => createFileTree({ nodes, expanded: expanded ?? [], selected: selectedPath ?? null }, {
    onSelect: (n) => latest.current.onSelect?.(n),
    onExpandedChange: (e) => latest.current.onExpandedChange?.(e),
    onExpand: (n) => latest.current.onExpand?.(n),
    onOpen: (n) => latest.current.onOpen?.(n),
  }))
  ft.setNodes(nodes)
  useEffect(() => {
    if (expanded) ft.syncExpanded(expanded)
  }, [expanded, ft])
  useEffect(() => {
    if (selectedPath !== undefined) ft.tree.patch({ selected: selectedPath })
  }, [selectedPath, ft])
  const s = useMachine(ft.tree)
  const root = useRef<HTMLUListElement>(null)
  useEffect(() => bindFileTree(root.current!, ft), [ft])
  const build = (list: FileNode[], level: number) =>
    list.map((node, i) => {
      const open = node.isDir && s.expanded.includes(node.path)
      const kind = fileKind(node.name, node.isDir)
      const first = s.focused === null && level === 1 && i === 0
      return (
        <li key={node.path} {...toReactProps(getTreeItemProps(s, { id: node.path, branch: node.isDir, level, setsize: list.length, posinset: i + 1, first }))}>
          <div {...toReactProps(getFileTreeRowProps(node, level - 1))} style={{ paddingLeft: `calc(${level - 1} * 0.875rem + 0.375rem)` }}>
            <span data-part="chevron" aria-hidden="true">{node.isDir ? "›" : ""}</span>
            <span data-part="icon" data-kind={kind} aria-hidden="true">{node.isDir && open ? "▱" : FILE_KIND_GLYPH[kind]}</span>
            <span data-part="name">{node.name}</span>
            {node.sizeLabel ? <span data-part="size">{node.sizeLabel}</span> : null}
            {node.gitStatus ? <span data-part="status" data-git={node.gitStatus} title={l[node.gitStatus]} aria-label={l[node.gitStatus]}>{GIT_STATUS_LETTER[node.gitStatus]}</span> : null}
          </div>
          {node.isDir ? (
            <ul {...toReactProps(getTreeGroupProps(s, node.path))}>
              {open ? (node.children === undefined ? <li data-part="placeholder" role="none">{l.loading}</li> : !node.children.length ? <li data-part="placeholder" role="none">{l.empty}</li> : build(node.children, level + 1)) : null}
            </ul>
          ) : null}
        </li>
      )
    })
  return <ul ref={root} {...toReactProps(getFileTreeProps(ariaLabel))}>{build(nodes, 1)}</ul>
}
