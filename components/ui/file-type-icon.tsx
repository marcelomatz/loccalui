"use client"

import * as React from "react"
import { FileIcon, FolderIcon, FolderOpenIcon } from "@/components/ui/icons"
import { fileIconFor } from "@/lib/file-icons"
import { cn } from "@/lib/utils"

type FileTypeIconProps = {
  /** Nome ou caminho do arquivo; a extensao (ou o nome completo, como Dockerfile) escolhe o icone. */
  name: string
  /** Desenha uma pasta em vez de um arquivo. */
  isDir?: boolean
  /** Pasta aberta (so vale com isDir). */
  open?: boolean
  /** Tamanho em px; sem valor, o icone herda o tamanho do CSS (por exemplo size-4). */
  size?: number
  className?: string
}

/** Icone de arquivo por linguagem e formato (HTML, CSS, JS, TS, Go, Rust, C, C++ e dezenas de outros). */
function FileTypeIcon({ name, isDir = false, open = false, size, className }: FileTypeIconProps) {
  if (isDir) {
    const Folder = open ? FolderOpenIcon : FolderIcon
    return <Folder aria-hidden className={cn("shrink-0 text-brand", className)} {...(size ? { width: size, height: size } : {})} />
  }
  const spec = fileIconFor(name)
  if (!spec) return <FileIcon aria-hidden className={cn("shrink-0", className)} {...(size ? { width: size, height: size } : {})} />
  const n = [...spec.label].length
  const fs = n === 1 ? 9.5 : n === 2 ? 7 : 5.5
  return (
    <svg
      aria-hidden
      focusable="false"
      data-slot="file-type-icon"
      data-file-type={spec.id}
      viewBox="0 0 16 16"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
    >
      <rect x="0.75" y="0.75" width="14.5" height="14.5" rx="3.25" fill={spec.color} />
      <text
        x="8"
        y={8 + fs * 0.36}
        textAnchor="middle"
        fontFamily="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace"
        fontSize={fs}
        fontWeight={700}
        fill={spec.ink}
      >
        {spec.label}
      </text>
    </svg>
  )
}

export { FileTypeIcon }
export type { FileTypeIconProps }
