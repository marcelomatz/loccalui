"use client"

import * as React from "react"
import { FileIcon, UploadIcon, XIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

type DropzoneProps = {
  accept?: string
  multiple?: boolean
  maxSizeMb?: number
  onFilesChange?: (files: File[]) => void
  className?: string
  hint?: string
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function Dropzone({ accept, multiple = true, maxSizeMb = 25, onFilesChange, className, hint }: DropzoneProps) {
  const inputId = React.useId()
  const [dragging, setDragging] = React.useState(false)
  const [files, setFiles] = React.useState<File[]>([])

  const addFiles = (list: FileList | null) => {
    if (!list) return
    const incoming = Array.from(list).filter((f) => f.size <= maxSizeMb * 1024 * 1024)
    const next = multiple ? [...files, ...incoming] : incoming.slice(0, 1)
    setFiles(next)
    onFilesChange?.(next)
  }

  const remove = (index: number) => {
    const next = files.filter((_, i) => i !== index)
    setFiles(next)
    onFilesChange?.(next)
  }

  return (
    <div data-slot="dropzone" className={cn("flex flex-col gap-3", className)}>
      <label
        htmlFor={inputId}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          addFiles(e.dataTransfer.files)
        }}
        data-dragging={dragging}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-input bg-muted/40 px-6 py-10 text-center transition-colors",
          "hover:border-foreground/25 hover:bg-muted/70 has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
          "data-[dragging=true]:border-brand data-[dragging=true]:bg-brand/5"
        )}
      >
        <span className="flex size-10 items-center justify-center rounded-lg bg-card shadow-surface">
          <UploadIcon className="size-4 text-muted-foreground" />
        </span>
        <span className="flex flex-col gap-1">
          <span className="text-sm font-medium">
            Arraste arquivos ou <span className="text-brand underline-offset-4 hover:underline">procure no computador</span>
          </span>
          <span className="text-xs text-muted-foreground">{hint ?? `Até ${maxSizeMb} MB por arquivo`}</span>
        </span>
        <input
          id={inputId}
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => addFiles(e.target.files)}
        />
      </label>
      {files.length > 0 ? (
        <ul className="flex flex-col gap-1.5">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center gap-3 rounded-lg bg-card px-3 py-2 text-sm shadow-surface"
            >
              <FileIcon className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="font-mono text-[11px] text-muted-foreground tabular">{formatBytes(file.size)}</span>
              <button
                type="button"
                onClick={() => remove(index)}
                aria-label={`Remover ${file.name}`}
                className="rounded-sm p-0.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 outline-none"
              >
                <XIcon className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export { Dropzone }
