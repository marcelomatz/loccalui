"use client"

import * as React from "react"
import { ShellPicker } from "@/components/ui/shell-picker"

const shells = [
  "C:\\Program Files\\Git\\bin\\bash.exe",
  "C:\\Program Files\\PowerShell\\7\\pwsh.exe",
  "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe",
  "C:\\Windows\\System32\\cmd.exe",
  "C:\\Windows\\System32\\wsl.exe",
]

export default function ShellPickerDemo() {
  const [value, setValue] = React.useState("")
  return (
    <div className="w-full max-w-xs">
      <ShellPicker shells={shells} value={value} onValueChange={setValue} autoLabel="Detectar automaticamente" className="w-full" />
    </div>
  )
}
