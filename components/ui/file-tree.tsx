"use client"

import * as React from "react"
import { ArchiveIcon, BracesIcon, ChevronRightIcon, DatabaseIcon, FileCogIcon, FileIcon, FileTextIcon, FolderIcon, FolderOpenIcon, ImageIcon, LockIcon, TerminalSquareIcon as SquareTerminalIcon, BinaryIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"
import { FileTypeIcon } from "@/components/ui/file-type-icon"
import { fileKind, type FileKind, type GitStatus } from "@/lib/file-kind"
import { fileIconFor } from "@/lib/file-icons"

type FileNode = {
  /** Caminho completo; serve de id. */
  path: string
  name: string
  isDir: boolean
  sizeLabel?: string
  gitStatus?: GitStatus
  /**
   * Para pastas: `undefined` = ainda nao carregada (a pasta chama `onExpand`);
   * `[]` = carregada e vazia.
   */
  children?: FileNode[]
}

type FileTreeLabels = { loading: string; empty: string; status: Record<GitStatus, string> }

const DEFAULT_LABELS: FileTreeLabels = {
  loading: "Carregando…",
  empty: "Pasta vazia",
  status: {
    modified: "Modificado",
    added: "Adicionado",
    deleted: "Removido",
    untracked: "Não rastreado",
    renamed: "Renomeado",
    conflict: "Conflito",
  },
}

const statusLetter: Record<GitStatus, string> = {
  modified: "M",
  added: "A",
  deleted: "D",
  untracked: "U",
  renamed: "R",
  conflict: "!",
}

const statusTone: Record<GitStatus, string> = {
  modified: "text-warning",
  added: "text-success",
  deleted: "text-destructive",
  untracked: "text-success",
  renamed: "text-brand",
  conflict: "text-destructive",
}

const kindIcon: Record<FileKind, React.ComponentType<{ className?: string }>> = {
  folder: FolderIcon,
  code: BracesIcon,
  config: FileCogIcon,
  doc: FileTextIcon,
  image: ImageIcon,
  archive: ArchiveIcon,
  data: DatabaseIcon,
  script: SquareTerminalIcon,
  lock: LockIcon,
  binary: BinaryIcon,
  file: FileIcon,
}

type FileTreeProps = {
  nodes: FileNode[]
  /** Pastas abertas (controlado). */
  expanded: string[]
  onExpandedChange: (expanded: string[]) => void
  /** Chamado ao abrir uma pasta sem `children` para o chamador carregar o conteudo. */
  onExpand?: (node: FileNode) => void
  selectedPath?: string
  onSelect?: (node: FileNode) => void
  /** Duplo clique ou Enter em arquivo. */
  onOpen?: (node: FileNode) => void
  /** Acao extra por pasta (por exemplo, "cd" no terminal ativo). */
  renderActions?: (node: FileNode) => React.ReactNode
  labels?: Partial<Omit<FileTreeLabels, "status">> & { status?: Partial<Record<GitStatus, string>> }
  className?: string
  "aria-label"?: string
}

function FileTree({
  nodes,
  expanded,
  onExpandedChange,
  onExpand,
  selectedPath,
  onSelect,
  onOpen,
  renderActions,
  labels,
  className,
  ...props
}: FileTreeProps) {
  const l: FileTreeLabels = { ...DEFAULT_LABELS, ...labels, status: { ...DEFAULT_LABELS.status, ...labels?.status } }
  const open = React.useMemo(() => new Set(expanded), [expanded])

  const toggle = (node: FileNode) => {
    const isOpen = open.has(node.path)
    onExpandedChange(isOpen ? expanded.filter((p) => p !== node.path) : [...expanded, node.path])
    if (!isOpen && node.children === undefined) onExpand?.(node)
  }

  return (
    <ul
      role="tree"
      aria-label={props["aria-label"]}
      data-slot="file-tree"
      className={cn("flex flex-col text-sm", className)}
    >
      {nodes.map((node) => (
        <FileTreeRow
          key={node.path}
          node={node}
          depth={0}
          open={open}
          selectedPath={selectedPath}
          onToggle={toggle}
          onSelect={onSelect}
          onOpen={onOpen}
          renderActions={renderActions}
          labels={l}
        />
      ))}
    </ul>
  )
}

function FileTreeRow({
  node,
  depth,
  open,
  selectedPath,
  onToggle,
  onSelect,
  onOpen,
  renderActions,
  labels,
}: {
  node: FileNode
  depth: number
  open: Set<string>
  selectedPath?: string
  onToggle: (node: FileNode) => void
  onSelect?: (node: FileNode) => void
  onOpen?: (node: FileNode) => void
  renderActions?: (node: FileNode) => React.ReactNode
  labels: FileTreeLabels
}) {
  const isOpen = node.isDir && open.has(node.path)
  const selected = selectedPath === node.path
  const Icon = node.isDir ? (isOpen ? FolderOpenIcon : FolderIcon) : kindIcon[fileKind(node.name)]
  const typed = !node.isDir && fileIconFor(node.name) !== undefined
  const actions = renderActions?.(node)

  return (
    <li role="treeitem" aria-expanded={node.isDir ? isOpen : undefined} aria-selected={selected}>
      <div
        data-selected={selected}
        className={cn(
          "group/row flex h-7 items-center rounded-md pr-1 text-muted-foreground transition-colors",
          "hover:bg-accent hover:text-foreground data-[selected=true]:bg-accent data-[selected=true]:text-foreground"
        )}
      >
        <button
          type="button"
          style={{ paddingLeft: `calc(${depth} * 0.875rem + 0.375rem)` }}
          onClick={() => {
            onSelect?.(node)
            if (node.isDir) onToggle(node)
          }}
          onDoubleClick={() => {
            if (!node.isDir) onOpen?.(node)
          }}
          onKeyDown={(e) => {
            if (node.isDir && e.key === "ArrowRight" && !isOpen) {
              e.preventDefault()
              onToggle(node)
            } else if (node.isDir && e.key === "ArrowLeft" && isOpen) {
              e.preventDefault()
              onToggle(node)
            } else if (!node.isDir && e.key === "Enter") {
              onOpen?.(node)
            }
          }}
          className="flex h-full min-w-0 flex-1 items-center gap-1.5 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          <ChevronRightIcon
            aria-hidden
            className={cn(
              "size-3.5 shrink-0 transition-transform duration-150",
              node.isDir ? "opacity-70" : "opacity-0",
              isOpen && "rotate-90"
            )}
          />
          {typed ? <FileTypeIcon name={node.name} className="size-4" /> : <Icon className={cn("size-4 shrink-0", node.isDir && "text-brand")} />}
          <span className={cn("truncate", node.gitStatus && statusTone[node.gitStatus])}>{node.name}</span>
        </button>
        {node.sizeLabel ? (
          <span className="ml-1 shrink-0 font-mono text-[10px] text-muted-foreground tabular">{node.sizeLabel}</span>
        ) : null}
        {node.gitStatus ? (
          <span
            title={labels.status[node.gitStatus]}
            aria-label={labels.status[node.gitStatus]}
            className={cn("ml-1 w-3 shrink-0 text-center font-mono text-[10px] font-semibold", statusTone[node.gitStatus])}
          >
            {statusLetter[node.gitStatus]}
          </span>
        ) : null}
        {actions ? <span className="ml-1 shrink-0 opacity-0 group-hover/row:opacity-100 focus-within:opacity-100">{actions}</span> : null}
      </div>
      {isOpen ? (
        node.children === undefined ? (
          <p style={{ paddingLeft: `calc(${depth + 1} * 0.875rem + 1.5rem)` }} className="py-1 text-xs text-muted-foreground">
            {labels.loading}
          </p>
        ) : node.children.length === 0 ? (
          <p style={{ paddingLeft: `calc(${depth + 1} * 0.875rem + 1.5rem)` }} className="py-1 text-xs text-muted-foreground">
            {labels.empty}
          </p>
        ) : (
          <ul role="group" className="flex flex-col">
            {node.children.map((child) => (
              <FileTreeRow
                key={child.path}
                node={child}
                depth={depth + 1}
                open={open}
                selectedPath={selectedPath}
                onToggle={onToggle}
                onSelect={onSelect}
                onOpen={onOpen}
                renderActions={renderActions}
                labels={labels}
              />
            ))}
          </ul>
        )
      ) : null}
    </li>
  )
}

export { FileTree }
export type { FileNode, FileTreeProps }
