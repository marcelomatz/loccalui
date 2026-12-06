"use client"

import * as React from "react"
import { CodeEditor } from "@/components/ui/code-editor"

export default function CodeEditorDemo() {
  const [value, setValue] = React.useState(`export function soma(a: number, b: number) {
  // Edite aqui: Tab indenta e Enter mantém a indentação.
  return a + b
}
`)
  return (
    <div className="h-56 w-full overflow-hidden rounded-lg border">
      <CodeEditor value={value} onValueChange={setValue} fileName="soma.ts" autoFocus={false} aria-label="soma.ts" />
    </div>
  )
}
