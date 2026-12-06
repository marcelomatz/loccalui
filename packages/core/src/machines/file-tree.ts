import { bindTree, createTree } from "./tree.ts"
import type { Attrs } from "../machine.ts"

export type GitStatus = "modified" | "added" | "deleted" | "untracked" | "renamed" | "conflict"
export type FileKind = "folder" | "code" | "config" | "doc" | "image" | "archive" | "data" | "script" | "lock" | "binary" | "file"

export interface FileNode {
  /** Caminho completo; serve de id. */
  path: string
  name: string
  isDir: boolean
  sizeLabel?: string
  gitStatus?: GitStatus
  /** Pastas: `undefined` = ainda nao carregada (abrir dispara `onExpand`); `[]` = carregada e vazia. */
  children?: FileNode[]
}

const BY_EXT: Record<string, FileKind> = {
  ts: "code", tsx: "code", js: "code", jsx: "code", mjs: "code", cjs: "code", go: "code", rs: "code", py: "code", java: "code", kt: "code", c: "code", h: "code", cpp: "code", cs: "code", rb: "code", php: "code", svelte: "code", vue: "code", css: "code", scss: "code", html: "code", sql: "code",
  json: "config", yaml: "config", yml: "config", toml: "config", ini: "config", env: "config", mod: "config", sum: "config",
  md: "doc", mdx: "doc", txt: "doc", pdf: "doc", rst: "doc",
  png: "image", jpg: "image", jpeg: "image", gif: "image", svg: "image", webp: "image", ico: "image",
  zip: "archive", tar: "archive", gz: "archive", "7z": "archive", rar: "archive",
  csv: "data", tsv: "data", parquet: "data", db: "data", sqlite: "data",
  sh: "script", bash: "script", zsh: "script", ps1: "script", bat: "script", cmd: "script",
  lock: "lock",
  exe: "binary", dll: "binary", so: "binary", bin: "binary",
}
const BY_NAME: Record<string, FileKind> = { dockerfile: "config", makefile: "script", "package-lock.json": "lock", "pnpm-lock.yaml": "lock", "go.sum": "lock", ".gitignore": "config", ".env": "config" }

/** Classificacao por nome/extensao para escolher o icone. */
export function fileKind(name: string, isDir = false): FileKind {
  if (isDir) return "folder"
  const lower = name.toLowerCase()
  const byName = BY_NAME[lower]
  if (byName) return byName
  const dot = lower.lastIndexOf(".")
  if (dot <= 0 && !lower.startsWith(".")) return "file"
  return BY_EXT[lower.slice(dot + 1)] ?? "file"
}
/** Glifo de texto por tipo (formas geometricas e ASCII; sem emoji). */
export const FILE_KIND_GLYPH: Record<FileKind, string> = { folder: "▰", code: "<>", config: "{}", doc: "≡", image: "▣", archive: "▤", data: "▦", script: ">_", lock: "∗", binary: "01", file: "▫" }
export const GIT_STATUS_LETTER: Record<GitStatus, string> = { modified: "M", added: "A", deleted: "D", untracked: "U", renamed: "R", conflict: "!" }

export const FILE_TREE_LABELS = {
  "pt-BR": { loading: "Carregando…", empty: "Pasta vazia", modified: "Modificado", added: "Adicionado", deleted: "Removido", untracked: "Não rastreado", renamed: "Renomeado", conflict: "Conflito" },
  "en-US": { loading: "Loading…", empty: "Empty folder", modified: "Modified", added: "Added", deleted: "Deleted", untracked: "Untracked", renamed: "Renamed", conflict: "Conflict" },
  "es-ES": { loading: "Cargando…", empty: "Carpeta vacía", modified: "Modificado", added: "Añadido", deleted: "Eliminado", untracked: "Sin seguimiento", renamed: "Renombrado", conflict: "Conflicto" },
} as const
export type FileTreeLabels = { loading: string; empty: string } & Record<GitStatus, string>

export function findFileNode(nodes: readonly FileNode[], path: string): FileNode | undefined {
  for (const n of nodes) {
    if (n.path === path) return n
    const hit = n.children && findFileNode(n.children, path)
    if (hit) return hit
  }
}

export interface FileTreeCallbacks {
  onSelect?: (node: FileNode) => void
  onExpandedChange?: (expanded: string[]) => void
  /** Pasta aberta sem `children`: o chamador carrega o conteudo. */
  onExpand?: (node: FileNode) => void
  /** Duplo clique ou Enter em arquivo. */
  onOpen?: (node: FileNode) => void
}

/** Maquina de arvore (tree) com nos de arquivo: selecao, abertura de pasta (com carga sob demanda) e abrir arquivo. */
export function createFileTree(initial: { nodes?: FileNode[]; expanded?: string[]; selected?: string | null } = {}, cb: FileTreeCallbacks = {}) {
  let nodes = initial.nodes ?? []
  const tree = createTree({ expanded: initial.expanded ?? [], selected: initial.selected ?? null }, {
    onSelect: (id) => {
      const n = findFileNode(nodes, id)
      if (n) cb.onSelect?.(n)
    },
    onExpandedChange: (ids) => {
      const before = known
      known = new Set(ids)
      cb.onExpandedChange?.(ids)
      for (const id of ids) {
        if (before.has(id)) continue
        const n = findFileNode(nodes, id)
        if (n?.isDir && n.children === undefined) cb.onExpand?.(n)
      }
    },
  })
  let known = new Set(tree.state.expanded)
  return {
    tree,
    get nodes() {
      return nodes
    },
    setNodes(next: FileNode[]) {
      nodes = next
    },
    /** Sincroniza `expanded` controlado sem disparar callbacks. */
    syncExpanded(ids: string[]) {
      known = new Set(ids)
      tree.patch({ expanded: ids })
    },
    open(node: FileNode) {
      cb.onOpen?.(node)
    },
    find: (path: string) => findFileNode(nodes, path),
  }
}
export type FileTreeMachine = ReturnType<typeof createFileTree>

export const getFileTreeProps = (label?: string): Attrs => ({ "data-slot": "file-tree", role: "tree", "aria-label": label })
export function getFileTreeRowProps(node: FileNode, depth: number): Attrs {
  return { "data-part": "row", "data-kind": fileKind(node.name, node.isDir), "data-git": node.gitStatus, style: `padding-left:calc(${depth} * 0.875rem + 0.375rem)` }
}

/** Teclado e clique da arvore (via bindTree) mais abrir arquivo por duplo clique/Enter. */
export function bindFileTree(root: HTMLElement, ft: FileTreeMachine): () => void {
  const unTree = bindTree(root, ft.tree)
  const nodeOf = (t: EventTarget | null) => {
    const li = (t as Element | null)?.closest?.<HTMLElement>("[role=treeitem]")
    const n = li && ft.find(li.getAttribute("data-id")!)
    return n && !n.isDir ? n : null
  }
  const onDbl = (e: MouseEvent) => {
    const n = nodeOf(e.target)
    if (n) ft.open(n)
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "Enter") return
    const li = (e.target as Element).closest?.("[role=treeitem]")
    if ((e.target as Element) !== li) return
    const n = nodeOf(e.target)
    if (n) ft.open(n)
  }
  root.addEventListener("dblclick", onDbl)
  root.addEventListener("keydown", onKey)
  return () => {
    unTree()
    root.removeEventListener("dblclick", onDbl)
    root.removeEventListener("keydown", onKey)
  }
}
