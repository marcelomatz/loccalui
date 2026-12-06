import { createMachine, type Attrs } from "../machine.ts"

export interface FileLike {
  name: string
  size: number
  type?: string
}
export interface DropzoneState<F extends FileLike = FileLike> {
  files: F[]
  dragging: boolean
  multiple: boolean
  maxSizeMb: number
  /** Mesmo formato do atributo `accept` do input (".png,image/*"); vazio aceita tudo. */
  accept: string
  disabled: boolean
  /** Arquivos recusados na ultima adicao (tamanho ou tipo). */
  rejected: F[]
}
export type DropzoneEvent<F extends FileLike = FileLike> = { type: "ADD"; files: F[] } | { type: "REMOVE"; index: number } | { type: "DRAG"; on: boolean } | { type: "CLEAR" }

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/** Confere um arquivo contra `accept` (extensao, tipo exato ou `tipo/*`). */
export function matchesAccept(file: FileLike, accept: string): boolean {
  const rules = accept.split(",").map((r) => r.trim().toLowerCase()).filter(Boolean)
  if (!rules.length) return true
  const name = file.name.toLowerCase()
  const type = (file.type ?? "").toLowerCase()
  return rules.some((r) => (r.startsWith(".") ? name.endsWith(r) : r.endsWith("/*") ? type.startsWith(r.slice(0, -1)) : type === r))
}

export function reduceDropzone<F extends FileLike>(s: DropzoneState<F>, e: DropzoneEvent<F>): DropzoneState<F> {
  if (s.disabled) return s
  switch (e.type) {
    case "ADD": {
      const ok = e.files.filter((f) => f.size <= s.maxSizeMb * 1024 * 1024 && matchesAccept(f, s.accept))
      const rejected = e.files.filter((f) => !ok.includes(f))
      return { ...s, dragging: false, rejected, files: s.multiple ? [...s.files, ...ok] : ok.slice(0, 1).length ? ok.slice(0, 1) : s.files }
    }
    case "REMOVE":
      return { ...s, files: s.files.filter((_, i) => i !== e.index), rejected: [] }
    case "DRAG":
      return s.dragging === e.on ? s : { ...s, dragging: e.on }
    case "CLEAR":
      return s.files.length ? { ...s, files: [], rejected: [] } : s
  }
}

export function createDropzone<F extends FileLike = FileLike>(initial: Partial<DropzoneState<F>> = {}, onFilesChange?: (files: F[]) => void) {
  return createMachine<DropzoneState<F>, DropzoneEvent<F>>({
    initial: { files: [], dragging: false, multiple: true, maxSizeMb: 25, accept: "", disabled: false, rejected: [], ...initial },
    reduce: reduceDropzone,
    onEvent(_e, prev, next) {
      if (prev.files !== next.files) onFilesChange?.(next.files)
    },
  })
}

export const DROPZONE_LABELS = {
  "pt-BR": { prompt: "Arraste arquivos ou", browse: "procure no computador", hint: "Até {max} MB por arquivo", remove: "Remover {name}", rejected: "{count} arquivo(s) recusado(s)" },
  "en-US": { prompt: "Drag files or", browse: "browse your computer", hint: "Up to {max} MB per file", remove: "Remove {name}", rejected: "{count} file(s) rejected" },
  "es-ES": { prompt: "Arrastra archivos o", browse: "busca en tu equipo", hint: "Hasta {max} MB por archivo", remove: "Quitar {name}", rejected: "{count} archivo(s) rechazado(s)" },
} as const
export type DropzoneLabels = { prompt: string; browse: string; hint: string; remove: string; rejected: string }
export const fill = (text: string, vars: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""))

export function getDropzoneProps(s: DropzoneState, part: "root" | "zone" | "input" | "list" | "item" | "remove" | "status", name?: string, label?: string): Attrs {
  switch (part) {
    case "root":
      return { "data-slot": "dropzone", "data-disabled": s.disabled ? "" : undefined }
    case "zone":
      return { "data-part": "zone", "data-dragging": s.dragging ? "true" : "false" }
    case "input":
      return { "data-part": "input", type: "file", accept: s.accept || undefined, multiple: s.multiple || undefined, disabled: s.disabled || undefined }
    case "list":
      return { "data-part": "list" }
    case "item":
      return { "data-part": "item" }
    case "remove":
      return { "data-part": "remove", type: "button", "aria-label": label, "data-name": name }
    case "status":
      return { "data-part": "status", role: "status" }
  }
}

/** Arrastar/soltar no `zone` e selecao pelo input; remove por `[data-part=remove]`. */
export function bindDropzone(root: HTMLElement, machine: ReturnType<typeof createDropzone<File>>): () => void {
  const zone = () => root.querySelector<HTMLElement>("[data-part=zone]")!
  const input = () => root.querySelector<HTMLInputElement>("[data-part=input]")!
  const onOver = (e: DragEvent) => {
    e.preventDefault()
    machine.send({ type: "DRAG", on: true })
  }
  const onLeave = () => machine.send({ type: "DRAG", on: false })
  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    machine.send({ type: "ADD", files: Array.from(e.dataTransfer?.files ?? []) })
  }
  const onChange = (e: Event) => {
    if (e.target !== input()) return
    machine.send({ type: "ADD", files: Array.from(input().files ?? []) })
    input().value = ""
  }
  const onClick = (e: MouseEvent) => {
    const b = (e.target as Element).closest<HTMLElement>("[data-part=remove]")
    if (!b || !root.contains(b)) return
    const items = Array.from(root.querySelectorAll("[data-part=item]"))
    machine.send({ type: "REMOVE", index: items.indexOf(b.closest("[data-part=item]")!) })
  }
  const z = zone()
  z.addEventListener("dragover", onOver)
  z.addEventListener("dragleave", onLeave)
  z.addEventListener("drop", onDrop)
  root.addEventListener("change", onChange)
  root.addEventListener("click", onClick)
  return () => {
    z.removeEventListener("dragover", onOver)
    z.removeEventListener("dragleave", onLeave)
    z.removeEventListener("drop", onDrop)
    root.removeEventListener("change", onChange)
    root.removeEventListener("click", onClick)
  }
}
