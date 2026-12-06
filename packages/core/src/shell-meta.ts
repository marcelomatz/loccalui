// Rotulos amigaveis para os executaveis de shell detectados pelo backend (mesma regra do lib/shell-meta do React).
import type { SelectOption } from "./machines/select.ts"

export type ShellKind = "powershell" | "pwsh" | "cmd" | "bash" | "wsl" | "zsh" | "fish" | "nu" | "other"

const baseName = (p: string) => (p.split(/[\\/]/).pop() || p).toLowerCase()

export function shellKind(shellPath: string): ShellKind {
  const base = baseName(shellPath)
  if (base === "pwsh.exe" || base === "pwsh") return "pwsh"
  if (base === "powershell.exe" || base === "powershell") return "powershell"
  if (base === "cmd.exe" || base === "cmd") return "cmd"
  if (base === "wsl.exe" || base === "wsl") return "wsl"
  if (base === "nu.exe" || base === "nu") return "nu"
  if (base === "zsh") return "zsh"
  if (base === "fish") return "fish"
  if (base === "bash" || base === "bash.exe") return "bash"
  return "other"
}

export function shellLabel(shellPath: string): string {
  const lower = shellPath.toLowerCase()
  const kind = shellKind(shellPath)
  if (kind === "bash") return lower.includes("git") ? "Git Bash" : lower.includes("msys") ? "MSYS2 Bash" : lower.includes("cygwin") ? "Cygwin Bash" : "Bash"
  switch (kind) {
    case "pwsh": return "PowerShell 7"
    case "powershell": return "Windows PowerShell"
    case "cmd": return "Command Prompt"
    case "wsl": return "WSL"
    case "nu": return "Nushell"
    case "zsh": return "Zsh"
    case "fish": return "Fish"
    default: return shellPath.split(/[\\/]/).pop() || shellPath
  }
}

/** Chave interna do item "automatico" (o select nao aceita string vazia como valor). */
export const AUTO_SHELL_KEY = "__auto__"
/** Valor entregue ao app quando o usuario escolhe a deteccao automatica. */
export const AUTO_SHELL = ""

/** Opcoes do select: [automatico?] + um item por caminho (rotulo amigavel e o caminho entre parenteses). */
export function shellOptions(shells: string[], autoLabel?: string): SelectOption[] {
  const list = shells.map((path) => ({ value: path, label: `${shellLabel(path)} (${path})` }))
  return autoLabel ? [{ value: AUTO_SHELL_KEY, label: autoLabel }, ...list] : list
}
export const shellToValue = (value: string | undefined, hasAuto: boolean) => (value === AUTO_SHELL && hasAuto ? AUTO_SHELL_KEY : (value ?? AUTO_SHELL))
export const shellFromValue = (value: string) => (value === AUTO_SHELL_KEY ? AUTO_SHELL : value)
