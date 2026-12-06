"use client"

import { FileTypeIcon } from "@/components/ui/file-type-icon"

const files = ["index.html", "styles.css", "app.tsx", "main.go", "lib.rs", "main.c", "util.cpp", "script.py", "Dockerfile", "package.json", "README.md", "logo.svg"]

export default function FileTypeIconDemo() {
  return (
    <ul className="grid grid-cols-3 gap-x-6 gap-y-2.5 text-sm">
      {files.map((f) => (
        <li key={f} className="flex items-center gap-2"><FileTypeIcon name={f} className="size-4 shrink-0" /><span className="truncate font-mono text-xs">{f}</span></li>
      ))}
    </ul>
  )
}
